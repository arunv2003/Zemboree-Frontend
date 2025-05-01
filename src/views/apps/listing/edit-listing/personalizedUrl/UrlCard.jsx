'use client'

import { useState } from 'react'
import { Box, Button, Card, CardContent, FormHelperText, TextField, Typography, Alert } from '@mui/material'

const PersonalizedUrlForm = () => {
  const [urlInput, setUrlInput] = useState('')
  const [urlAvailable, setUrlAvailable] = useState(false)
  const [urlSaved, setUrlSaved] = useState(false)
  const [showWarning, setShowWarning] = useState(false)

  const handleCheckAvailability = () => {
    if (urlInput.trim() !== '') {
      // Mock check - replace with actual API call
      setUrlAvailable(true)
      setUrlSaved(false)
      setShowWarning(false)
    }
  }

  const handleSave = () => {
    if (urlAvailable) {
      setUrlSaved(true)
      setShowWarning(false)
    }
  }

  const handleNext = () => {
    if (!urlSaved) {
      setShowWarning(true)
    } else {
      console.log('Proceed to next step...')
    }
  }

  return (
    <Card>
      <CardContent>
        <Typography variant='h6' mb={2}>
          Personalized URL
        </Typography>

        <Typography variant='body2' mb={1}>
          Your Current FREE Catalog URL is: <strong>https://www.happiningads.com/company/6987354</strong>
        </Typography>

        <Box display='flex' gap={2} alignItems='center' mb={2}>
          <Typography>https://www.happiningads.com/</Typography>
          <TextField
            size='small'
            placeholder='xyzcompany'
            value={urlInput}
            onChange={e => setUrlInput(e.target.value)}
          />
          <Button variant='contained' color='primary' onClick={handleCheckAvailability}>
            Check Availability
          </Button>
        </Box>

        <FormHelperText sx={{ color: 'error.main', mb: 2 }}>
          Note: You will not be able to edit or transfer this personalized URL once you set it.
        </FormHelperText>

        {urlAvailable && (
          <Alert severity='success' sx={{ mb: 3 }}>
            🎉 Congratulations! <strong>https://www.happiningads.com/{urlInput}</strong> is available.
            <br />
            Click on <strong>"Save"</strong> to make this FREE Catalog URL.
          </Alert>
        )}

        {showWarning && (
          <Alert severity='warning' sx={{ mb: 3 }}>
            ⚠️ Please save the personalized URL before proceeding to the next step.
          </Alert>
        )}

        <Box display='flex' gap={2}>
          <Button variant='outlined' color='secondary'>
            Skip
          </Button>
          <Button variant='contained' color='primary' onClick={handleNext}>
            Save & Next
          </Button>
          {urlAvailable && !urlSaved && (
            <Button variant='contained' color='success' onClick={handleSave}>
              Save
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}

export default PersonalizedUrlForm

// 'use client'

// // React Imports
// import { useState } from 'react'

// // Next Imports
// import Link from 'next/link'

// // MUI Imports
// import Card from '@mui/material/Card'
// import Grid from '@mui/material/Grid2'
// import Button from '@mui/material/Button'
// import Typography from '@mui/material/Typography'
// import CardHeader from '@mui/material/CardHeader'
// import CardContent from '@mui/material/CardContent'
// import IconButton from '@mui/material/IconButton'
// import InputAdornment from '@mui/material/InputAdornment'

// // Components Imports
// import CustomTextField from '@core/components/mui/TextField'

// const FormLayoutsBasic = () => {
//   // States
//   const [isPasswordShown, setIsPasswordShown] = useState(false)
//   const [isConfirmPasswordShown, setIsConfirmPasswordShown] = useState(false)
//   const handleClickShowPassword = () => setIsPasswordShown(show => !show)
//   const handleClickShowConfirmPassword = () => setIsConfirmPasswordShown(show => !show)

//   return (
//     <Card>
//       <CardHeader title='Basic' />
//       <CardContent>
//         <form onSubmit={e => e.preventDefault()}>
//           <Grid container spacing={6}>
//             <Grid size={{ xs: 12 }}>
//               <CustomTextField fullWidth label='Name' placeholder='John Doe' />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <CustomTextField
//                 fullWidth
//                 type='email'
//                 label='Email'
//                 placeholder='johndoe@gmail.com'
//                 helperText='You can use letters, numbers & periods'
//               />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <CustomTextField
//                 fullWidth
//                 label='Password'
//                 placeholder='············'
//                 id='form-layout-basic-password'
//                 type={isPasswordShown ? 'text' : 'password'}
//                 helperText='Use 8 or more characters with a mix of letters, numbers & symbols'
//                 slotProps={{
//                   input: {
//                     endAdornment: (
//                       <InputAdornment position='end'>
//                         <IconButton
//                           edge='end'
//                           onClick={handleClickShowPassword}
//                           onMouseDown={e => e.preventDefault()}
//                           aria-label='toggle password visibility'
//                         >
//                           <i className={isPasswordShown ? 'tabler-eye-off' : 'tabler-eye'} />
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }
//                 }}
//               />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <CustomTextField
//                 fullWidth
//                 label='Confirm Password'
//                 placeholder='············'
//                 id='form-layout-basic-confirm-password'
//                 type={isConfirmPasswordShown ? 'text' : 'password'}
//                 helperText='Make sure to type the same password as above'
//                 slotProps={{
//                   input: {
//                     endAdornment: (
//                       <InputAdornment position='end'>
//                         <IconButton
//                           edge='end'
//                           onClick={handleClickShowConfirmPassword}
//                           onMouseDown={e => e.preventDefault()}
//                           aria-label='toggle confirm password visibility'
//                         >
//                           <i className={isConfirmPasswordShown ? 'tabler-eye-off' : 'tabler-eye'} />
//                         </IconButton>
//                       </InputAdornment>
//                     )
//                   }
//                 }}
//               />
//             </Grid>
//             <Grid size={{ xs: 12 }}>
//               <div className='flex items-center justify-between flex-wrap gap-5'>
//                 <Button variant='contained' type='submit'>
//                   Get Started!
//                 </Button>
//                 <div className='flex items-center justify-center gap-2'>
//                   <Typography>Already have an account?</Typography>
//                   <Link href='/' onClick={e => e.preventDefault()} className='text-primary'>
//                     Log In
//                   </Link>
//                 </div>
//               </div>
//             </Grid>
//           </Grid>
//         </form>
//       </CardContent>
//     </Card>
//   )
// }

// export default FormLayoutsBasic
