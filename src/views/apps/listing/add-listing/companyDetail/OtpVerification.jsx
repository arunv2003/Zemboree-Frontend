import React, { useState } from 'react'
import { Button, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2'
import CustomTextField from '@core/components/mui/TextField'
import EmailOtpService from "@/services/otp/EmailOtp"
import PhoneOtpService from '@/services/otp/SendOtp'
import { toast } from 'react-toastify'

const OtpVerification = ({ label, placeholder, value, onChange, type = '', error, helperText }) => {
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [verified, setVerified] = useState(false)
  const [errormsg, setErrormsg] = useState('')

  const handleSendOtp = async () => {
    if (type === 'mobile' && !/^\d{10}$/.test(value)) {
      setErrormsg('Enter a valid 10-digit mobile number')
      return
    }
    if (type === 'email' && !/\S+@\S+\.\S+/.test(value)) {
      setErrormsg('Enter a valid email address')
      return
    }

    try {
      let data;
      if (type === 'email') {
        data = await EmailOtpService.sendOtp({ email: value, name: 'User' });
      } else {
        data = await PhoneOtpService.sendOtp(value);
      }
      setOtpSent(true);
      toast.success(data.message || "Otp Sent sucessfully..")
      setErrormsg('');
    } catch (error) {
      console.log(error || "Error in Otp send at servive");
    }
  }

  const handleVerifyOtp = async () => {
    if (!otp) {
      setErrormsg('OTP is required');
      return;
    }

    try {
      let data;
      if (type === 'email') {
        data = await EmailOtpService.verifyOtp({ email: value, otp });
      } else {
        data = await PhoneOtpService.verifyOtp(value, otp);
      }
      setVerified(true);
      toast.success(data.message || "Otp verified sucessfully..")
      setErrormsg('');
    } catch (error) {
      // error toast is already handled
      setErrormsg('OTP verification failed');
    }
  };


  return (
    <Grid container spacing={4} alignItems='center'>
      <Grid size={{ xs: 12, sm: 4 }}>
        <CustomTextField
          fullWidth
          label={label}
          value={value}
          placeholder={placeholder}
          disabled={verified || otpSent}
          onChange={e => onChange({ target: { name: type === 'email' ? 'email' : (label.includes('1') ? 'phoneNo' : 'alternateNo'), value: e.target.value } })}
          error={error}
          helperText={helperText}
        />
      </Grid>

      {!otpSent && (
        <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
          <Button fullWidth variant='contained' onClick={handleSendOtp}>
            Send OTP
          </Button>
        </Grid>
      )}

      {otpSent && !verified && (
        <>
          <Grid size={{ xs: 12, sm: 3 }}>
            <CustomTextField fullWidth label='Enter OTP' value={otp}
              onChange={e => setOtp(e.target.value)}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 2 }} sx={{ my: 5 }}>
            <Button fullWidth variant='contained' onClick={handleVerifyOtp}>
              Verify
            </Button>
          </Grid>
        </>
      )}

      {verified && (
        <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
          <Typography color='success.main'>✅ Verified</Typography>
        </Grid>
      )}

      {errormsg && (
        <Grid item xs={12}>
          <Typography color='error'>{errormsg}</Typography>
        </Grid>
      )}
    </Grid>
  )
}

export default OtpVerification
