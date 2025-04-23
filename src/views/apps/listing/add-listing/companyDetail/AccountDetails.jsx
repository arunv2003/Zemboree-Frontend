'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'

// Components Imports
import CustomTextField from '@core/components/mui/TextField'
import OtpVerification from './OtpVerification'

// Styled Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import { TextField } from '@mui/material'

const FormLayoutsSeparator = () => {
  // States
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    isPasswordShown: false,
    confirmPassword: '',
    isConfirmPasswordShown: false,
    firstName: '',
    lastName: '',
    country: '',
    language: [],
    date: null,
    phoneNumber: ''
  })

  const [email, setEmail] = useState('')
  const [mobile1, setMobile1] = useState('')
  const [mobile2, setMobile2] = useState('')

  const handleSendOtp = () => {
    if (!email.includes('@')) {
      setError('Please enter a valid email.')
      return
    }

    // Replace with API call to send OTP
    console.log('Sending OTP to:', email)
    setOtpSent(true)
    setError('')
  }

  const handleVerifyOtp = () => {
    // Replace with API call to verify OTP
    if (otp === '123456') {
      setIsVerified(true)
      setError('')
    } else {
      setError('Invalid OTP. Please try again.')
    }
  }

  const handleClickShowPassword = () => setFormData(show => ({ ...show, isPasswordShown: !show.isPasswordShown }))

  const handleClickShowConfirmPassword = () =>
    setFormData(show => ({ ...show, isConfirmPasswordShown: !show.isConfirmPasswordShown }))

  const handleReset = () => {
    setFormData({
      username: '',
      email: '',
      password: '',
      isPasswordShown: false,
      confirmPassword: '',
      isConfirmPasswordShown: false,
      firstName: '',
      lastName: '',
      country: '',
      language: [],
      date: null,
      phoneNumber: ''
    })
  }

  return (
    <Card>
      {/* <CardHeader title='Multi Column with Form Separator' /> */}
      <Divider />
      <form onSubmit={e => e.preventDefault()}>
        <CardContent>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <Typography variant='body2' className='font-bold' sx={{ fontSize: '1rem' }}>
                1. COMPANY INFORMATION
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Company Name'
                placeholder='johnDoe '
                value={formData.username}
                onChange={e => setFormData({ ...formData, username: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type='text'
                label='Year Of Establishment'
                value={formData.email}
                placeholder='0000'
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Company CEO Name'
                placeholder='johnDoe '
                value={formData.username}
                onChange={e => setFormData({ ...formData, username: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Nature Of Business'
                value={formData.country}
                onChange={e => setFormData({ ...formData, country: e.target.value })}
              >
                <MenuItem value=''>Select Country</MenuItem>
                <MenuItem value='UK'>UK</MenuItem>
                <MenuItem value='USA'>USA</MenuItem>
                <MenuItem value='Australia'>Australia</MenuItem>
                <MenuItem value='Germany'>Germany</MenuItem>
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Business Category'
                value={formData.country}
                onChange={e => setFormData({ ...formData, country: e.target.value })}
              >
                <MenuItem value=''>Select Country</MenuItem>
                <MenuItem value='UK'>UK</MenuItem>
                <MenuItem value='USA'>USA</MenuItem>
                <MenuItem value='Australia'>Australia</MenuItem>
                <MenuItem value='Germany'>Germany</MenuItem>
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Business Sub Category'
                value={formData.country}
                onChange={e => setFormData({ ...formData, country: e.target.value })}
              >
                <MenuItem value=''>Select Country</MenuItem>
                <MenuItem value='UK'>UK</MenuItem>
                <MenuItem value='USA'>USA</MenuItem>
                <MenuItem value='Australia'>Australia</MenuItem>
                <MenuItem value='Germany'>Germany</MenuItem>
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Number Of Employee'
                value={formData.country}
                onChange={e => setFormData({ ...formData, country: e.target.value })}
              >
                <MenuItem value=''>Select Country</MenuItem>
                <MenuItem value='UK'>UK</MenuItem>
                <MenuItem value='USA'>USA</MenuItem>
                <MenuItem value='Australia'>Australia</MenuItem>
                <MenuItem value='Germany'>Germany</MenuItem>
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Business Legal Status'
                value={formData.country}
                onChange={e => setFormData({ ...formData, country: e.target.value })}
              >
                <MenuItem value=''>Select Country</MenuItem>
                <MenuItem value='UK'>UK</MenuItem>
                <MenuItem value='USA'>USA</MenuItem>
                <MenuItem value='Australia'>Australia</MenuItem>
                <MenuItem value='Germany'>Germany</MenuItem>
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Company Website'
                placeholder='johnDoe '
                value={formData.username}
                onChange={e => setFormData({ ...formData, username: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                rows={4}
                multiline
                label='About Us'
                placeholder='Tell, Something About Yourself'
                value={formData.username}
                onChange={e => setCardData({ ...formData, username: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Divider />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography variant='body2' className='font-bold' sx={{ fontSize: '1rem' }}>
                2. CONTACT INFORMATION
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Home Landline'
                placeholder='Enter Home Landline '
                value={formData.username}
                onChange={e => setFormData({ ...formData, username: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Office Landline'
                placeholder='Enter Office Landline '
                value={formData.username}
                onChange={e => setFormData({ ...formData, username: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Toll Free Number'
                placeholder='Enter Toll Free Number '
                value={formData.username}
                onChange={e => setFormData({ ...formData, username: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Email Verification'
                placeholder='Enter Email'
                type='email'
                value={email}
                onChange={setEmail}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Mobile Number 1'
                placeholder='Enter Number 1'
                type='mobile'
                value={mobile1}
                onChange={setMobile1}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Mobile Number 2'
                placeholder='Enter Number 2'
                type='mobile'
                value={mobile2}
                onChange={setMobile2}
              />
            </Grid>

            {/* Start Email Verification Input */}
            {/* <Grid size={{ xs: 12, sm: 3 }}>
              <CustomTextField
                fullWidth
                label='Email'
                value={email}
                disabled={isVerified || otpSent}
                onChange={e => setEmail(e.target.value)}
              />
            </Grid> */}

            {/* Send OTP Button */}
            {/* {!otpSent && (
              <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                <Button fullWidth variant='contained' onClick={handleSendOtp}>
                  Send OTP
                </Button>
              </Grid>
            )} */}

            {/* OTP Input and Submit */}
            {/* {otpSent && !isVerified && (
              <>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <CustomTextField fullWidth label='Enter OTP' value={otp} onChange={e => setOtp(e.target.value)} />
                </Grid>
                <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                  <Button fullWidth variant='contained' color='primary' onClick={handleVerifyOtp}>
                    Verify
                  </Button>
                </Grid>
              </>
            )} */}

            {/* Verified Message */}
            {/* {isVerified && (
              <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                <Typography color='success.main'>✅ Verified</Typography>
              </Grid>
            )} */}

            {/* Error Message */}
            {/* {error && (
              <Grid item xs={12} sx={{ my: 5 }}>
                <Typography color='error'>{error}</Typography>
              </Grid>
            )} */}

            {/* End Email Verification */}

            {/* Start Mobile 1 Verification */}
            {/* <Grid container spacing={4} alignItems='center' sx={{ mt: 4 }}> */}
            {/* <Grid size={{ xs: 12, sm: 3 }}>
              <CustomTextField
                fullWidth
                label='Mobile Number 1'
                value={mobile1}
                disabled={mobile1Verified || mobile1OtpSent}
                onChange={e => setMobile1(e.target.value)}
              />
            </Grid>

            {!mobile1OtpSent && (
              <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                <Button
                  fullWidth
                  variant='contained'
                  onClick={() => {
                    if (!mobile1.match(/^\d{10}$/)) {
                      setMobile1Error('Enter valid 10-digit number')
                      return
                    }
                    setMobile1OtpSent(true)
                    setMobile1Error('')
                    console.log('Sending OTP to Mobile 1:', mobile1)
                  }}
                >
                  Send OTP
                </Button>
              </Grid>
            )}

            {mobile1OtpSent && !mobile1Verified && (
              <>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <CustomTextField
                    fullWidth
                    label='Enter OTP'
                    value={mobile1Otp}
                    onChange={e => setMobile1Otp(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                  <Button
                    fullWidth
                    variant='contained'
                    color='primary'
                    onClick={() => {
                      if (mobile1Otp === '123456') {
                        setMobile1Verified(true)
                        setMobile1Error('')
                      } else {
                        setMobile1Error('Invalid OTP for Mobile 1')
                      }
                    }}
                  >
                    Verify
                  </Button>
                </Grid>
              </>
            )}

            {mobile1Verified && (
              <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                <Typography color='success.main'>✅ Verified</Typography>
              </Grid>
            )}

            {mobile1Error && (
              <Grid item xs={12} sx={{ my: 2 }}>
                <Typography color='error'>{mobile1Error}</Typography>
              </Grid>
            )} */}
            {/* </Grid> */}
            {/* End Mobile 1 Verification */}

            {/* Start Mobile 2 Verification */}
            {/* Mobile Number 2 */}
            {/* <Grid container spacing={4} alignItems='center' sx={{ mt: 4 }}> */}
            {/* <Grid size={{ xs: 12, sm: 3 }}>
              <CustomTextField
                fullWidth
                label='Mobile Number 2'
                value={mobile2}
                disabled={mobile2Verified || mobile2OtpSent}
                onChange={e => setMobile2(e.target.value)}
              />
            </Grid>

            {!mobile2OtpSent && (
              <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                <Button
                  fullWidth
                  variant='contained'
                  onClick={() => {
                    if (!mobile2.match(/^\d{10}$/)) {
                      setMobile2Error('Enter valid 10-digit number')
                      return
                    }
                    setMobile2OtpSent(true)
                    setMobile2Error('')
                    console.log('Sending OTP to Mobile 2:', mobile2)
                  }}
                >
                  Send OTP
                </Button>
              </Grid>
            )}

            {mobile2OtpSent && !mobile2Verified && (
              <>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <CustomTextField
                    fullWidth
                    label='Enter OTP'
                    value={mobile2Otp}
                    onChange={e => setMobile2Otp(e.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                  <Button
                    fullWidth
                    variant='contained'
                    color='primary'
                    onClick={() => {
                      if (mobile2Otp === '123456') {
                        setMobile2Verified(true)
                        setMobile2Error('')
                      } else {
                        setMobile2Error('Invalid OTP for Mobile 2')
                      }
                    }}
                  >
                    Verify
                  </Button>
                </Grid>
              </>
            )}

            {mobile2Verified && (
              <Grid size={{ xs: 12, sm: 3 }} sx={{ my: 5 }}>
                <Typography color='success.main'>✅ Verified</Typography>
              </Grid>
            )}

            {mobile2Error && (
              <Grid item xs={12} sx={{ my: 2 }}>
                <Typography color='error'>{mobile2Error}</Typography>
              </Grid>
            )} */}
            {/* </Grid> */}

            {/* End Mobile 2 Verification */}
          </Grid>
        </CardContent>
        <Divider />
        <CardActions>
          <Button type='submit' variant='contained' className='mie-2'>
            Submit
          </Button>
          <Button
            type='reset'
            variant='tonal'
            color='secondary'
            onClick={() => {
              handleReset()
            }}
          >
            Reset
          </Button>
        </CardActions>
      </form>
    </Card>
  )
}

export default FormLayoutsSeparator
