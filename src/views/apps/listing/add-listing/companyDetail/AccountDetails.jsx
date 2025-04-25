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
                placeholder='johnDoe'
                name='companyName'
                value={formData.username}
                onChange={e => setFormData({ ...formData, companyName: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type='text'
                name='establishYear'
                label='Year Of Establishment'
                value={formData.email}
                placeholder='0000'
                onChange={e => setFormData({ ...formData, establishYear: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Company CEO Name'
                placeholder='johnDoe '
                name='companyCeo'
                value={formData.username}
                onChange={e => setFormData({ ...formData, companyCeo: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Nature Of Business'
                value={formData.businessNature}
                onChange={e => setFormData({ ...formData, businessNature: e.target.value })}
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
                value={formData.businessCategory}
                onChange={e => setFormData({ ...formData, businessCategory: e.target.value })}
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
                value={formData.businessSubCategory}
                onChange={e => setFormData({ ...formData, businessSubCategory: e.target.value })}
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
                value={formData.employeeNumber}
                onChange={e => setFormData({ ...formData, employeeNumber: e.target.value })}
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
                value={formData.businessLegal}
                onChange={e => setFormData({ ...formData, businessLegal: e.target.value })}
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
                value={formData.companyWebsite}
                onChange={e => setFormData({ ...formData, companyWebsite: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                rows={4}
                multiline
                label='About Us'
                placeholder='Tell, Something About Yourself'
                value={formData.aboutUs}
                onChange={e => setCardData({ ...formData, aboutUs: e.target.value })}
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
                value={formData.homeLandline}
                onChange={e => setFormData({ ...formData, homeLandline: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Office Landline'
                placeholder='Enter Office Landline '
                value={formData.officeLandline}
                onChange={e => setFormData({ ...formData, officeLandline: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Toll Free Number'
                placeholder='Enter Toll Free Number '
                value={formData.tollFreeNumber}
                onChange={e => setFormData({ ...formData, tollFreeNumber: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Email Verification'
                placeholder='Enter Email'
                type='email'
                value={formData.email}
                // onChange={setEmail}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Mobile Number 1'
                placeholder='Enter Number 1'
                type='mobile'
                value={formData.phoneNo}
                onChange={e => setFormData({ ...formData, phoneNo: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Mobile Number 2'
                placeholder='Enter Number 2'
                type='mobile'
                value={formData.alternateNo}
                onChange={e => setFormData({ ...formData, alternateNo: e.target.value })}
              />
            </Grid>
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
