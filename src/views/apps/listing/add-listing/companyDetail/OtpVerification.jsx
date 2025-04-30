import React, { useState } from 'react'
import { Button, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2'
import CustomTextField from '@core/components/mui/TextField'

const OtpVerification = ({ label, placeholder, value, onChange, type = 'mobile' }) => {
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [verified, setVerified] = useState(false)
  const [error, setError] = useState('')

  const handleSendOtp = () => {
    if (type === 'mobile' && !/^\d{10}$/.test(value)) {
      setError('Enter a valid 10-digit mobile number')
      return
    }
    if (type === 'email' && !/\S+@\S+\.\S+/.test(value)) {
      setError('Enter a valid email address')
      return
    }

    setOtpSent(true)
    setError('')
    console.log(`Sending OTP to ${type}:`, value)
  }

  const handleVerifyOtp = () => {
    if (otp === '123456') {
      setVerified(true)
      setError('')
    } else {
      setError('Invalid OTP')
    }
  }

  return (
    <Grid container spacing={4} alignItems='center'>
      <Grid size={{ xs: 12, sm: 4 }}>
        <CustomTextField
          fullWidth
          label={label}
          value={value}
          placeholder={placeholder}
          disabled={verified || otpSent}
          onChange={e => onChange(e.target.value)}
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
            <CustomTextField fullWidth label='Enter OTP' value={otp} onChange={e => setOtp(e.target.value)} />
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

      {error && (
        <Grid item xs={12}>
          <Typography color='error'>{error}</Typography>
        </Grid>
      )}
    </Grid>
  )
}

export default OtpVerification
