'use client'

// React Imports
import { useState, useEffect } from 'react'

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
import subCategoryService from '@/services/category/subCategory.service'

import { useUpdateListingFormContext } from '@/hooks/updateListingForm'

// Components Imports
import CustomTextField from '@core/components/mui/TextField'
import OtpVerification from './OtpVerification'

const FormLayoutsSeparator = () => {

  const [subCategories, setSubCategories] = useState([])
  const [isSubCategoriesLoading, setIsSubCategoriesLoading] = useState(false)

  const {
    companyFormData,
    contactFormData,
    companyErrors,
    contactErrors,
    handleCompanyChange,
    handleContactChange,
    validateCompany,
    businessNature,
    legalStatus,
    employeeNumber,
    category,
    handleReset
  } = useUpdateListingFormContext()

  const handleCategoryChange = async (e) => {
    const selectedCategoryId = e.target.value

    handleCompanyChange('businessCategory')({ target: { value: selectedCategoryId } })
    handleCompanyChange('businessSubCategory')({ target: { value: '' } })

    setIsSubCategoriesLoading(true)
    const res = await subCategoryService.getSubCategories(selectedCategoryId)
    setSubCategories(res.data || [])
    setIsSubCategoriesLoading(false)
  }


  useEffect(() => {
    const fetchSubCategories = async () => {
      if (!companyFormData.businessCategory) return

      setIsSubCategoriesLoading(true)
      const res = await subCategoryService.getByCategoryId(companyFormData.businessCategory)
      setSubCategories(res.data || [])
      setIsSubCategoriesLoading(false)
    }

    fetchSubCategories()
  }, [companyFormData.businessCategory])



  return (
    <Card>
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
                <MenuItem value='' disabled>Select Business Nature</MenuItem>
                {businessNature && businessNature.map((item) => (
                  <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Business Category'
                value={companyFormData.businessCategory}
                onChange={handleCategoryChange}
                error={!!companyErrors.businessCategory}
                helperText={companyErrors.businessCategory}
              >
                <MenuItem value='' disabled>Select Business Category</MenuItem>
                {category && category.map((item) => (
                  <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Business Sub Category'
                value={companyFormData.businessSubCategory}
                onChange={handleCompanyChange('businessSubCategory')}
                disabled={!companyFormData.businessCategory || isSubCategoriesLoading}
                error={!!companyErrors.businessSubCategory}
                helperText={companyErrors.businessSubCategory}
              >
                <MenuItem value='' disabled>
                  {isSubCategoriesLoading
                    ? 'Loading...'
                    : subCategories.length === 0
                      ? 'No subcategories available'
                      : 'Select Sub Category'}
                </MenuItem>
                {subCategories.length > 0 && subCategories.map((item) => (
                  <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                ))}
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
                <MenuItem value='' disabled>Select Employee Number</MenuItem>
                {employeeNumber && employeeNumber.map((item) => (
                  <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                ))}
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
                <MenuItem value='' disabled>Select Legal Status</MenuItem>
                {legalStatus && legalStatus.map((item) => (
                  <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                ))}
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
                value={contactFormData.homeLandline}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ''); // remove non-digits
                  if (value.length <= 10) {
                    handleContactChange('homeLandline')({ target: { value } });
                  }
                }}
                error={!!contactErrors.homeLandline}
                helperText={contactErrors.homeLandline}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Office Landline'
                placeholder='Enter Office Landline '
                value={contactFormData.officeLandline}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ''); // remove non-digits
                  if (value.length <= 10) {
                    handleContactChange('officeLandline')({ target: { value } });
                  }
                }}
                error={!!contactErrors.officeLandline}
                helperText={contactErrors.officeLandline}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <CustomTextField
                fullWidth
                label='Toll Free Number'
                placeholder='Enter Toll Free Number '
                value={contactFormData.tollFreeNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ''); // remove non-digits
                  if (value.length <= 10) {
                    handleContactChange('tollFreeNumber')({ target: { value } });
                  }
                }}
                error={!!contactErrors.tollFreeNumber}
                helperText={contactErrors.tollFreeNumber}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Email Verificationn'
                placeholder='Enter Email'
                type='email'
                name='email'
                value={contactFormData.email}
                onChange={handleContactChange('email')}
                error={!!contactErrors.email}
                helperText={contactErrors.email}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Mobile Number 1'
                placeholder='Enter Number 1'
                type='mobile'
                name='phoneNo'
                value={contactFormData.phoneNo}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ''); // remove non-digits
                  if (value.length <= 10) {
                    handleContactChange('phoneNo')({ target: { value } });
                  }
                }}

                error={!!contactErrors.phoneNo}
                helperText={contactErrors.phoneNo}
                disabled
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Mobile Number 2'
                placeholder='Enter Number 2'
                name='alternateNo'
                type='mobile'
                value={contactFormData.alternateNo}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, ''); // remove non-digits
                  if (value.length <= 10) {
                    handleContactChange('alternateNo')({ target: { value } });
                  }
                }}
                error={!!contactErrors.alternateNo}
                helperText={contactErrors.alternateNo}
                disabled
              />
            </Grid>
          </Grid>
        </CardContent>
        <Divider />
        <CardActions>
          <Button type='submit' variant='contained' className='mie-2'>
            Update
          </Button>
        </CardActions>
      </form>
    </Card>
  )
}

export default FormLayoutsSeparator
