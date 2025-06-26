import React, { useState } from 'react'
import { Button, Typography } from '@mui/material'
import Grid from '@mui/material/Grid2'
import CustomTextField from '@core/components/mui/TextField'
import EmailOtpService from "@/services/otp/EmailOtp"
import PhoneOtpService from '@/services/otp/SendOtp'
import { toast } from 'react-toastify'

const OtpVerification = ({
  label,
  placeholder,
  value,
  onChange,
  type = '',
  error,
  helperText,
  name,
  disabled = false,
  onVerified,
  verifyField
}) => {
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [errormsg, setErrormsg] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)

  // Determine field type if not explicitly provided
  const fieldType = type || (label.toLowerCase().includes('email') ? 'email' : 'mobile')

  const handleSendOtp = async () => {
    if (fieldType === 'mobile' && !/^\d{10}$/.test(value)) {
      setErrormsg('Enter a valid 10-digit mobile number')
      return
    }
    if (fieldType === 'email' && !/\S+@\S+\.\S+/.test(value)) {
      setErrormsg('Enter a valid email address')
      return
    }

    try {
      setErrormsg('')
      let data;
      if (fieldType === 'email') {
        data = await EmailOtpService.sendOtp({ email: value, name: 'User' })
      } else {
        data = await PhoneOtpService.sendOtp(value)
      }
      setOtpSent(true)
      toast.success(data.message || "OTP sent successfully")
    } catch (error) {
      console.error("Error sending OTP:", error)
      setErrormsg(error.response?.data?.message || "Failed to send OTP")
      toast.error(error.response?.data?.message || "Failed to send OTP")
    }
  }

  const handleVerifyOtp = async () => {
    if (!otp) {
      setErrormsg('OTP is required')
      return
    }

    try {
      setIsVerifying(true)
      setErrormsg('')
      let data;
      if (fieldType === 'email') {
        data = await EmailOtpService.verifyOtp({ email: value, otp })
      } else {
        data = await PhoneOtpService.verifyOtp(value, otp)
      }
      toast.success(data.message || "OTP verified successfully")
      if (onVerified && verifyField) {
        onVerified(verifyField, true)
      }
    } catch (error) {
      console.error("Error verifying OTP:", error)
      setErrormsg(error.response?.data?.message || 'OTP verification failed')
    } finally {
      setIsVerifying(false)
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
          disabled={disabled}
          onChange={onChange}
          error={error}
          helperText={helperText}
        />
      </Grid>

      {!otpSent && !disabled && (
        <Grid size={{ xs: 12, sm: 2 }}>
          <Button
            fullWidth
            variant='contained'
            onClick={handleSendOtp}
            disabled={!value}
          >
            Send OTP
          </Button>
        </Grid>
      )}

      {otpSent && !disabled && (
        <>
          <Grid size={{ xs: 12, sm: 3 }}>
            <CustomTextField
              fullWidth
              label='Enter OTP'
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              disabled={isVerifying}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 2 }} sx={{ mt: 5 }}>
            <Button
              fullWidth
              variant='contained'
              onClick={handleVerifyOtp}
              disabled={isVerifying || !otp}
            >
              {isVerifying ? 'Verifying...' : 'Verify'}
            </Button>
          </Grid>
        </>
      )}

      {disabled && (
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


// import React, { useState } from 'react'
// import { Button, Typography } from '@mui/material'
// import Grid from '@mui/material/Grid2'
// import CustomTextField from '@core/components/mui/TextField'
// import EmailOtpService from "@/services/otp/EmailOtp"
// import PhoneOtpService from '@/services/otp/SendOtp'
// import { toast } from 'react-toastify'

// const OtpVerification = ({ label, placeholder, value, onChange, type = '', error, helperText, verify, name, disabled = false }) => {
//   const [otpSent, setOtpSent] = useState(false)
//   const [otp, setOtp] = useState('')
//   const [verified, setVerified] = useState(false)
//   const [errormsg, setErrormsg] = useState('')


//   const handleSendOtp = async () => {
//     if (type === 'mobile' && !/^\d{10}$/.test(value)) {
//       setErrormsg('Enter a valid 10-digit mobile number')
//       return
//     }
//     if (type === 'email' && !/\S+@\S+\.\S+/.test(value)) {
//       setErrormsg('Enter a valid email address')
//       return
//     }

//     try {
//       let data;
//       if (type === 'email') {
//         data = await EmailOtpService.sendOtp({ email: value, name: 'User' });
//       } else {
//         data = await PhoneOtpService.sendOtp(value);
//       }
//       setOtpSent(true);
//       toast.success(data.message || "Otp Sent sucessfully..")
//       setErrormsg('');
//     } catch (error) {
//       console.log(error || "Error in Otp send at servive");
//     }
//   }

//   const handleVerifyOtp = async () => {
//     if (!otp) {
//       setErrormsg('OTP is required');
//       return;
//     }

//     try {
//       let data;
//       if (type === 'email') {
//         data = await EmailOtpService.verifyOtp({ email: value, otp });
//       } else {
//         data = await PhoneOtpService.verifyOtp(value, otp);
//       }
//       setVerified(true);
//       toast.success(data.message || "Otp verified sucessfully..")
//       setErrormsg('');
//     } catch (error) {
//       // error toast is already handled
//       setErrormsg('OTP verification failed');
//     }
//   };

//   const isFieldDisabled = verified || disabled

//   return (
//     <Grid container spacing={4} alignItems='center'>
//       <Grid size={{ xs: 12, sm: 4 }}>
//         <CustomTextField
//           fullWidth
//           label={label}
//           value={value}
//           placeholder={placeholder}
//           disabled={verified}
//           onChange={e => onChange({ target: { name: type === 'email' ? 'email' : (label.includes('1') ? 'phoneNo' : 'alternateNo'), value: e.target.value } })}
//           error={error}
//           helperText={helperText}
//         />
//       </Grid>

//       {!otpSent && (
//         <Grid size={{ xs: 12, sm: 2 }}>
//           <Button fullWidth variant='contained' onClick={handleSendOtp}>
//             Send OTP
//           </Button>
//         </Grid>
//       )}

//       {otpSent && !verified && (
//         <>
//           <Grid size={{ xs: 12, sm: 3 }}>
//             <CustomTextField fullWidth label='Enter OTP' value={otp}
//               onChange={e => setOtp(e.target.value)}
//             />
//           </Grid>
//           <Grid size={{ xs: 12, sm: 2 }} sx={{ mt: 5 }}>
//             <Button fullWidth variant='contained' onClick={handleVerifyOtp}>
//               Verify
//             </Button>
//           </Grid>
//         </>
//       )}

//       {verified && (
//         <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
//           <Typography color='success.main'>✅ Verified</Typography>
//         </Grid>
//       )}

//       {errormsg && (
//         <Grid item xs={12}>
//           <Typography color='error'>{errormsg}</Typography>
//         </Grid>
//       )}
//     </Grid>
//   )
// }

// export default OtpVerification
