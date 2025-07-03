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
    setContactVerified
  } = useAddListingFormContext()

  const handleSubmit = (e) => {
    e.preventDefault()

    const isValid = validateCompany()

    if (!isValid) return

    if (typeof nextHandle === 'function') {
      nextHandle()
    } else {
      console.warn('nextHandle not available:', nextHandle)
    }
  }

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
      setSubCategories(res.data)
    } catch (error) {
      console.error('Failed to fetch subcategories:', error)
      setSubCategories([])
    } finally {
      setIsSubCategoriesLoading(false)
    }
  }

  const handleCategoryChange = (e) => {
    handleCompanyChange('businessCategory')(e)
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

            {/* Company Information Fields */}
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={<>Company Name <span style={{ color: 'red' }}>*</span> </>}
                placeholder='Ex: haappening ads pvt ltd'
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
                type="text"
                name="establishYear"
                placeholder="Ex: 19XX"
                label={
                  <>
                    Year Of Establishment <span style={{ color: 'red' }}>*</span>
                  </>
                }
                value={companyFormData.establishYear}
                onChange={handleCompanyChange('establishYear')}
                error={!!companyErrors.establishYear}
                helperText={companyErrors.establishYear}
                inputProps={{
                  maxLength: 4,
                  inputMode: 'numeric',
                  pattern: '[0-9]*'
                }}
              />
            </Grid>


            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label={<>Company CEO Name <span style={{ color: 'red' }}>*</span> </>}
                placeholder='Ex: Peter parker '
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
                label={<>Nature Of Business <span style={{ color: 'red' }}>*</span> </>}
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
                label={<>Business Category <span style={{ color: 'red' }}>*</span> </>}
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
                label={<>Business Sub Category <span style={{ color: 'red' }}>*</span> </>}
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
                label={<>Number Of Employee <span style={{ color: 'red' }}>*</span> </>}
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
                label={<>Business Legal Status <span style={{ color: 'red' }}>*</span> </>}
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
                placeholder='Ex: http://www.website.com'
                value={companyFormData.companyWebsite}
                onChange={handleCompanyChange('companyWebsite')}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                rows={4}
                multiline
                label={<>About Us <span style={{ color: 'red' }}>*</span> </>}
                placeholder='Write Something about Business and Services'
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
                label='Office Landline'
                placeholder='Ex: 4455xxxxxx'
                value={contactFormData.officeLandline}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '')
                  if (value.length <= 10) {
                    handleContactChange('officeLandline')({ target: { value } })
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
                placeholder='Ex: 4455xxxxxx'
                value={contactFormData.tollFreeNumber}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '')
                  if (value.length <= 10) {
                    handleContactChange('tollFreeNumber')({ target: { value } })
                  }
                }}
                error={!!contactErrors.tollFreeNumber}
                helperText={contactErrors.tollFreeNumber}
              />
            </Grid>

            {/* Email Verification */}
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Email Verification *'
                placeholder='Ex: peter@gmail.com'
                name='email'
                type='email'
                value={contactFormData.email}
                onChange={handleContactChange('email')}
                error={!!companyErrors.email}
                helperText={companyErrors.email}
                onVerified={setContactVerified}
                verifyField='isEmailVerify'
                disabled={contactFormData.isEmailVerify}
              />
            </Grid>

            {/* Phone Verification */}
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Primary Number *'
                placeholder='Ex: 5566xxxxxx'
                name='phoneNo'
                type='mobile'
                value={contactFormData.phoneNo}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '')
                  if (value.length <= 10) {
                    handleContactChange('phoneNo')({ target: { value } })
                  }
                }}
                error={!!companyErrors.phoneNo}
                helperText={companyErrors.phoneNo}
                onVerified={setContactVerified}
                verifyField='isPhoneVerify'
                disabled={contactFormData.isPhoneVerify}
              />
            </Grid>

            {/* Alternate Number Verification */}
            <Grid size={{ xs: 12 }}>
              <OtpVerification
                label='Alternate Number'
                placeholder='Ex: 4455xxxxxx'
                name='alternateNo'
                type='mobile'
                value={contactFormData.alternateNo}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '')
                  if (value.length <= 10) {
                    handleContactChange('alternateNo')({ target: { value } })
                  }
                }}
                onVerified={setContactVerified}
                verifyField='isAlternateVerify'
                disabled={contactFormData.isAlternateVerify}
              />
            </Grid>
          </Grid>
        </CardContent>
        <Divider />
        {/* <CardActions>
          <Button type='submit' variant='contained' className='mie-2'>
            Next
          </Button>
        </CardActions> */}
      </form>
    </Card>
  )
}

export default FormLayoutsSeparator


// 'use client'

// import { useState, useEffect } from 'react'

// // MUI Imports
// import Card from '@mui/material/Card'
// import Grid from '@mui/material/Grid2'
// import Button from '@mui/material/Button'
// import Divider from '@mui/material/Divider'
// import MenuItem from '@mui/material/MenuItem'
// import Typography from '@mui/material/Typography'
// import CardContent from '@mui/material/CardContent'
// import CardActions from '@mui/material/CardActions'

// // Components Imports
// import CustomTextField from '@core/components/mui/TextField'
// import OtpVerification from './OtpVerification'
// import subCategoryService from '@/services/category/subCategory.service'

// import { useAddListingFormContext } from '@/hooks/useAddListingForm'

// const FormLayoutsSeparator = ({ nextHandle }) => {
//   const [subCategories, setSubCategories] = useState([])
//   const [isSubCategoriesLoading, setIsSubCategoriesLoading] = useState(false)
//   const [isPhoneVerified, setIsPhoneVerified] = useState(false)
//   const [isEmailVerified, setIsEmailVerified] = useState(false)


//   const {
//     companyFormData,
//     contactFormData,
//     companyErrors,
//     contactErrors,
//     handleCompanyChange,
//     handleContactChange,
//     validateCompany,
//     businessNature,
//     legalStatus,
//     employeeNumber,
//     category,
//     setContactVerified
//   } = useAddListingFormContext()

//   const handleSubmit = (e) => {
//     console.log(companyFormData, contactFormData, "account");
//     e.preventDefault()
//     const isValid = validateCompany()

//     if (!isValid) return

//     if (typeof nextHandle === 'function') {
//       nextHandle()
//     } else {
//       console.warn('nextHandle not available:', nextHandle)
//     }
//   }

//   // Load subcategories when businessCategory changes
//   useEffect(() => {
//     if (companyFormData.businessCategory) {
//       fetchSubCategories(companyFormData.businessCategory)
//     } else {
//       setSubCategories([])
//     }
//   }, [companyFormData.businessCategory])

//   const handleOtpVerified = (field) => {
//     if (field === 'email') {
//       setIsEmailVerified(true)
//     } else if (field === 'phoneNo') {
//       setIsPhoneVerified(true)
//     }
//   }


//   const fetchSubCategories = async (categoryId) => {
//     try {
//       setIsSubCategoriesLoading(true)
//       const res = await subCategoryService.getByCategoryId(categoryId)
//       console.log(res.data, "sub sub sub sub")
//       setSubCategories(res.data)
//     } catch (error) {
//       console.error('Failed to fetch subcategories:', error)
//       setSubCategories([]) // Fallback to empty array
//     } finally {
//       setIsSubCategoriesLoading(false)
//     }
//   }

//   const handleCategoryChange = (e) => {
//     // Update the form context first
//     handleCompanyChange('businessCategory')(e)
//     // Clear the subcategory when category changes
//     handleCompanyChange('businessSubCategory')({ target: { value: '' } })
//   }

//   return (
//     <Card>
//       <Divider />
//       <form onSubmit={handleSubmit}>
//         <CardContent>
//           <Grid container spacing={6}>
//             <Grid size={{ xs: 12 }}>
//               <Typography variant='body2' className='font-bold' sx={{ fontSize: '1rem' }}>
//                 1. COMPANY INFORMATION
//               </Typography>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 fullWidth
//                 label={<>Company Name <span style={{ color: 'red' }}>*</span> </>}
//                 placeholder='Ex: haappening ads pvt ltd'
//                 name='companyName'
//                 value={companyFormData.companyName}
//                 onChange={handleCompanyChange('companyName')}
//                 error={!!companyErrors.companyName}
//                 helperText={companyErrors.companyName}
//               />
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 fullWidth
//                 type='text'
//                 name='establishYear'
//                 placeholder='Ex: 19XX'
//                 label={<>Year Of Establishment <span style={{ color: 'red' }}>*</span> </>}
//                 value={companyFormData.establishYear}
//                 onChange={handleCompanyChange('establishYear')}
//                 error={!!companyErrors.establishYear}
//                 helperText={companyErrors.establishYear}
//               />
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 fullWidth
//                 label={<>Company CEO Name <span style={{ color: 'red' }}>*</span> </>}
//                 placeholder='Ex: Peter parker '
//                 name='companyCeo'
//                 value={companyFormData.companyCeo}
//                 onChange={handleCompanyChange('companyCeo')}
//                 error={!!companyErrors.companyCeo}
//                 helperText={companyErrors.companyCeo}
//               />
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label={<>Nature Of Business <span style={{ color: 'red' }}>*</span> </>}
//                 value={companyFormData.businessNature}
//                 onChange={handleCompanyChange('businessNature')}
//                 error={!!companyErrors.businessNature}
//                 helperText={companyErrors.businessNature}
//               >
//                 <MenuItem value='' disabled>Select Business Nature</MenuItem>
//                 {businessNature && businessNature.map((item) => (
//                   <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label={<>Business Category <span style={{ color: 'red' }}>*</span> </>}
//                 value={companyFormData.businessCategory}
//                 onChange={handleCategoryChange}
//                 error={!!companyErrors.businessCategory}
//                 helperText={companyErrors.businessCategory}
//               >
//                 <MenuItem value='' disabled>Select Business Category</MenuItem>
//                 {category && category.map((item) => (
//                   <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label={<>Business Sub Category <span style={{ color: 'red' }}>*</span> </>}
//                 value={companyFormData.businessSubCategory}
//                 onChange={handleCompanyChange('businessSubCategory')}
//                 disabled={!companyFormData.businessCategory || isSubCategoriesLoading}
//                 error={!!companyErrors.businessSubCategory}
//                 helperText={companyErrors.businessSubCategory}
//               >
//                 <MenuItem value='' disabled>
//                   {isSubCategoriesLoading
//                     ? 'Loading...'
//                     : subCategories.length === 0
//                       ? 'No subcategories available'
//                       : 'Select Sub Category'}
//                 </MenuItem>
//                 {subCategories.length > 0 && subCategories.map((item) => (
//                   <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label={<>Number Of Employee <span style={{ color: 'red' }}>*</span> </>}
//                 value={companyFormData.employeeNumber}
//                 onChange={handleCompanyChange('employeeNumber')}
//                 error={!!companyErrors.employeeNumber}
//                 helperText={companyErrors.employeeNumber}
//               >
//                 <MenuItem value='' disabled>Select Employee Number</MenuItem>
//                 {employeeNumber && employeeNumber.map((item) => (
//                   <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label={<>Business Legal Status <span style={{ color: 'red' }}>*</span> </>}
//                 value={companyFormData.businessLegal}
//                 onChange={handleCompanyChange('businessLegal')}
//                 error={!!companyErrors.businessLegal}
//                 helperText={companyErrors.businessLegal}
//               >
//                 <MenuItem value='' disabled>Select Legal Status</MenuItem>
//                 {legalStatus && legalStatus.map((item) => (
//                   <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 fullWidth
//                 label='Company Website'
//                 placeholder='Ex: http://www.website.com'
//                 value={companyFormData.companyWebsite}
//                 onChange={handleCompanyChange('companyWebsite')}
//               />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <CustomTextField
//                 fullWidth
//                 rows={4}
//                 multiline
//                 label='About Us'
//                 placeholder='Tell, Something About Yourself'
//                 value={companyFormData.aboutUs}
//                 onChange={handleCompanyChange('aboutUs')}
//                 error={!!companyErrors.aboutUs}
//                 helperText={companyErrors.aboutUs}
//               />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <Divider />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <Typography variant='body2' className='font-bold' sx={{ fontSize: '1rem' }}>
//                 2. CONTACT INFORMATION
//               </Typography>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 4 }}>
//               <CustomTextField
//                 fullWidth
//                 label='Office Landline'
//                 placeholder='Ex: 4455xxxxxx'
//                 value={contactFormData.officeLandline}
//                 onChange={(e) => {
//                   const value = e.target.value.replace(/\D/g, ''); // remove non-digits
//                   if (value.length <= 10) {
//                     handleContactChange('officeLandline')({ target: { value } });
//                   }
//                 }}
//                 error={!!contactErrors.officeLandline}
//                 helperText={contactErrors.officeLandline}
//               />
//             </Grid>
//             <Grid size={{ xs: 12, sm: 4 }}>
//               <CustomTextField
//                 fullWidth
//                 label='Toll Free Number'
//                 placeholder='Ex: 4455xxxxxx'
//                 value={contactFormData.tollFreeNumber}
//                 onChange={(e) => {
//                   const value = e.target.value.replace(/\D/g, ''); // remove non-digits
//                   if (value.length <= 10) {
//                     handleContactChange('tollFreeNumber')({ target: { value } });
//                   }
//                 }}
//                 error={!!contactErrors.tollFreeNumber}
//                 helperText={contactErrors.tollFreeNumber}
//               />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <OtpVerification
//                 label='Email Verification *'
//                 placeholder='Ex: peter@gmail.com'
//                 name='email'
//                 type='text'
//                 value={contactFormData.email}
//                 onChange={handleContactChange('email')}
//                 error={!!companyErrors.email}
//                 helperText={companyErrors.email}
//                 onVerified={(field) => setContactVerified('isEmailVerified', true)}
//                 disabled={contactFormData.isEmailVerified}
//               />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <OtpVerification
//                 label='Primary Number *'
//                 placeholder='Ex: 5566xxxxxx'
//                 name='phoneNo'
//                 type='text'
//                 value={contactFormData.phoneNo}
//                 onChange={(e) => {
//                   const value = e.target.value.replace(/\D/g, ''); // remove non-digits
//                   if (value.length <= 10) {
//                     handleContactChange('phoneNo')({ target: { value } });
//                   }
//                 }}

//                 error={!!companyErrors.phoneNo}
//                 helperText={companyErrors.phoneNo}
//                 // handleOtpVerified={(field) => setContactVerified(field, true)}
//                 onVerified={(field) => setContactVerified('isPhoneVerified', true)}
//                 disabled={contactFormData.isPhoneVerified}
//               />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <OtpVerification
//                 label='Alternate Number'
//                 placeholder='Ex: 4455xxxxxx'
//                 name='alternateNo'
//                 type='text'
//                 value={contactFormData.alternateNo}
//                 onChange={(e) => {
//                   const value = e.target.value.replace(/\D/g, ''); // remove non-digits
//                   if (value.length <= 10) {
//                     handleContactChange('alternateNo')({ target: { value } });
//                   }
//                 }}
//                 // handleOtpVerified={(field) => setContactVerified(field, true)}
//                 onVerified={(field) => setContactVerified('isAlternateVerify', true)}
//                 disabled={contactFormData.isAlternateVerify}
//               />
//             </Grid>
//           </Grid>
//         </CardContent>
//         <Divider />
//         <CardActions>
//           <Button type='submit' variant='contained' className='mie-2'>
//             Next
//           </Button>
//         </CardActions>
//       </form>
//     </Card>
//   )
// }

// export default FormLayoutsSeparator
