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

import { useAddListingFormContext } from '@/hooks/useAddListingForm'

// Styled Component Imports
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import { TextField } from '@mui/material'

const FormLayoutsSeparator = ({ nextHandle }) => {

  const {
    companyFormData,
    companyErrors,
    handleCompanyChange,
    validateCompany,
    testData
  } = useAddListingFormContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const isVAlid = validateCompany()
    if (!isVAlid) return
    console.log('Security Data:', companyFormData)
    nextHandle()
  }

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

  return (
    <Card>
      {/* <CardHeader title='Multi Column with Form Separator' /> */}
      <Divider />
      <form onSubmit={handleSubmit}>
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
                value={companyFormData.companyName}
                onChange={handleCompanyChange('companyName')}
                error={!!companyErrors.companyName}
                helperText={companyErrors.companyName}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                type='text'
                name='establishYear'
                label='Year Of Establishment'
                value={companyFormData.establishYear}
                onChange={handleCompanyChange('establishYear')}
                error={!!companyErrors.establishYear}
                helperText={companyErrors.establishYear}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Company CEO Name'
                placeholder='johnDoe '
                name='companyCeo'
                value={companyFormData.companyCeo}
                onChange={handleCompanyChange('companyCeo')}
                error={!!companyErrors.companyCeo}
                helperText={companyErrors.companyCeo}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Nature Of Business'
                value={companyFormData.businessNature}
                onChange={handleCompanyChange('businessNature')}
                error={!!companyErrors.businessNature}
                helperText={companyErrors.businessNature}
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
                value={companyFormData.businessCategory}
                onChange={handleCompanyChange('businessCategory')}
                error={!!companyErrors.businessCategory}
                helperText={companyErrors.businessCategory}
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
                value={companyFormData.businessSubCategory}
                onChange={handleCompanyChange('businessSubCategory')}
                error={!!companyErrors.businessSubCategory}
                helperText={companyErrors.businessSubCategory}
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
                value={companyFormData.employeeNumber}
                onChange={handleCompanyChange('employeeNumber')}
                error={!!companyErrors.employeeNumber}
                helperText={companyErrors.employeeNumber}
              >
                <MenuItem value='' selected>Select Country</MenuItem>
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
                value={companyFormData.businessLegal}
                onChange={handleCompanyChange('businessLegal')}
                error={!!companyErrors.businessLegal}
                helperText={companyErrors.businessLegal}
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
                value={companyFormData.companyWebsite}
                onChange={handleCompanyChange('companyWebsite')}
                error={!!companyErrors.companyWebsite}
                helperText={companyErrors.companyWebsite}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                rows={4}
                multiline
                label='About Us'
                placeholder='Tell, Something About Yourself'
                value={companyFormData.aboutUs}
                onChange={handleCompanyChange('aboutUs')}
                error={!!companyErrors.aboutUs}
                helperText={companyErrors.aboutUs}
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
                value={companyFormData.homeLandline}
                onChange={handleCompanyChange('homeLandline')}
                error={!!companyErrors.homeLandline}
                helperText={companyErrors.homeLandline}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Office Landline'
                placeholder='Enter Office Landline '
                value={companyFormData.officeLandline}
                onChange={handleCompanyChange('officeLandline')}
                error={!!companyErrors.officeLandline}
                helperText={companyErrors.officeLandline}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Toll Free Number'
                placeholder='Enter Toll Free Number '
                value={companyFormData.tollFreeNumber}
                onChange={handleCompanyChange('tollFreeNumber')}
                error={!!companyErrors.tollFreeNumber}
                helperText={companyErrors.tollFreeNumber}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Email Verification'
                placeholder='Enter Email'
                name='email'
                type='email'
                value={companyFormData.email}
                onChange={handleCompanyChange('email')}
                error={!!companyErrors.email}
                helperText={companyErrors.email}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Mobile Number 1'
                placeholder='Enter Number 1'
                name='phoneNo'
                type='mobile'
                value={companyFormData.phoneNo}
                onChange={handleCompanyChange('phoneNo')}
                error={!!companyErrors.phoneNo}
                helperText={companyErrors.phoneNo}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Mobile Number 2'
                placeholder='Enter Number 2'
                name='alternateNo'
                type='mobile'
                value={companyFormData.alternateNo}
                onChange={handleCompanyChange('alternateNo')}
                error={!!companyErrors.alternateNo}
                helperText={companyErrors.alternateNo}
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
    </Card >
  )
}



export default FormLayoutsSeparator
