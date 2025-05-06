'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import CardActions from '@mui/material/CardActions'

// Components Imports
import CustomTextField from '@core/components/mui/TextField'
import OtpVerification from './OtpVerification'
import subCategoryService from '@/services/category/subCategory.service'

import { useAddListingFormContext } from '@/hooks/useAddListingForm'

const FormLayoutsSeparator = ({ nextHandle }) => {
  const [subCategories, setSubCategories] = useState([])
  const [isSubCategoriesLoading, setIsSubCategoriesLoading] = useState(false)

  const {
    companyFormData,
    companyErrors,
    handleCompanyChange,
    validateCompany,
    businessNature,
    legalStatus,
    employeeNumber,
    category,
    handleReset
  } = useAddListingFormContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const isValid = validateCompany()
    if (!isValid) return
    nextHandle()
  }

  // Load subcategories when businessCategory changes
  useEffect(() => {
    if (companyFormData.businessCategory) {
      fetchSubCategories(companyFormData.businessCategory)
    } else {
      setSubCategories([])
    }
  }, [companyFormData.businessCategory])

  const fetchSubCategories = async (categoryId) => {
    try {
      setIsSubCategoriesLoading(true)
      const res = await subCategoryService.getByCategoryId(categoryId)
      console.log(res.data, "sub sub sub sub")
      // Ensure we always get an array, even if response is empty/null/undefined
      // const subCategoriesData = Array.isArray(res.data)
      //   ? res.data
      //   : []

      setSubCategories(res.data)
    } catch (error) {
      console.error('Failed to fetch subcategories:', error)
      setSubCategories([]) // Fallback to empty array
    } finally {
      setIsSubCategoriesLoading(false)
    }
  }

  const handleCategoryChange = (e) => {
    // Update the form context first
    handleCompanyChange('businessCategory')(e)
    // Clear the subcategory when category changes
    handleCompanyChange('businessSubCategory')({ target: { value: '' } })
  }

  return (
    <Card>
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
            onClick={handleReset}
          >
            Reset
          </Button>
        </CardActions>
      </form>
    </Card>
  )
}

export default FormLayoutsSeparator
