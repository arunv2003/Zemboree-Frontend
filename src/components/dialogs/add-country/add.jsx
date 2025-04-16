'use client'

import { useState, useRef } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import MenuItem from '@mui/material/MenuItem'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import { toast } from 'react-toastify'

// IMPORT APIS
import countryService from '@/services/location/country.services'

// Component Imports
import DialogCloseButton from '../DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'

const initialData = {
  countryCode: '',
  name: '',
  status: '',
  image: ''
}

const statusOptions = ['ACTIVE', 'INACTIVE']

const AddCountryInfo = ({ open, setOpen, data }) => {
  const [userData, setUserData] = useState(data || initialData)
  const [fileName, setFileName] = useState('')
  const [file, setFile] = useState(null)
  const fileInputRef = useRef(null)

  const handleClose = () => {
    setOpen(false)
    setUserData(initialData)
    setFileName('')
    setFile(null)
  }

  const handleFileUpload = e => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      console.log('Selected file:', selectedFile)
      setFile(selectedFile)
      setFileName(selectedFile.name)
    } else {
      setFile(null)
      setFileName('')
    }
  }

  const handleRemoveFile = () => {
    setFile(null)
    setFileName('')
    if (fileInputRef.current) fileInputRef.current.value = null
  }

  const handleSubmit = async e => {
    e.preventDefault()

    if (!userData.countryCode || !userData.name || !userData.status) {
      toast.error('Please fill all required fields.')
      return
    }

    const formData = new FormData()
    formData.append('countryCode', userData.countryCode)
    formData.append('name', userData.name)
    formData.append('status', userData.status.toUpperCase())
    if (file) {
      formData.append('image', file)
    }

    console.log(formData, 'formData formData')
    console.log(file, fileName, 'file fileName')

    try {
      const response = await countryService.addCountry(formData)
      console.log('API response:', response)
      toast.success('Country added successfully!')
      handleClose()
    } catch (err) {
      console.error(err)
      toast.error('Failed to add country.')
    }
  }

  return (
    <Dialog
      fullWidth
      open={open}
      onClose={handleClose}
      maxWidth='md'
      scroll='body'
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogCloseButton onClick={handleClose} disableRipple>
        <i className='tabler-x' />
      </DialogCloseButton>
      <DialogTitle variant='h4' className='text-center'>
        Add Country Information
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                required
                label='Country Code'
                placeholder='Enter Country Code'
                value={userData.countryCode}
                onChange={e => setUserData({ ...userData, countryCode: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                required
                label='Country Name'
                placeholder='Enter Country Name'
                value={userData.name}
                onChange={e => setUserData({ ...userData, name: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                required
                fullWidth
                label='Status'
                value={userData.status}
                onChange={e => setUserData({ ...userData, status: e.target.value })}
              >
                <MenuItem value='' disabled>
                  Select Status
                </MenuItem>
                {statusOptions.map(status => (
                  <MenuItem key={status} value={status}>
                    {status}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex items-end gap-4'>
                <CustomTextField
                  label='Country Image'
                  type={file}
                  placeholder='No file chosen'
                  value={fileName}
                  className='flex-auto'
                  slotProps={{
                    input: {
                      readOnly: true,
                      endAdornment: fileName && (
                        <InputAdornment position='end'>
                          <IconButton size='small' edge='end' onClick={handleRemoveFile}>
                            <i className='tabler-x' />
                          </IconButton>
                        </InputAdornment>
                      )
                    }
                  }}
                />
                <Button component='label' variant='tonal'>
                  Choose
                  <input hidden type='file' onChange={handleFileUpload} ref={fileInputRef} />
                </Button>
              </div>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions className='justify-center'>
          <Button variant='contained' type='submit'>
            Submit
          </Button>
          <Button variant='tonal' color='secondary' onClick={handleClose}>
            Cancel
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default AddCountryInfo

// 'use client'

// // React Imports
// import { useState, useRef } from 'react'

// // MUI Imports
// import Grid from '@mui/material/Grid2'
// import Dialog from '@mui/material/Dialog'
// import Button from '@mui/material/Button'
// import DialogTitle from '@mui/material/DialogTitle'
// import DialogContent from '@mui/material/DialogContent'
// import DialogActions from '@mui/material/DialogActions'
// import Chip from '@mui/material/Chip'
// import MenuItem from '@mui/material/MenuItem'
// import Typography from '@mui/material/Typography'
// import Switch from '@mui/material/Switch'
// import { FormControlLabel } from '@mui/material'
// import InputAdornment from '@mui/material/InputAdornment'
// import IconButton from '@mui/material/IconButton'
// import { toast } from 'react-toastify'

// // IMPORT APIS
// import countryService from '@/services/location/country.services'

// // Component Imports
// import DialogCloseButton from '../DialogCloseButton'
// import CustomTextField from '@core/components/mui/TextField'

// const initialData = {
//   countryCode: '',
//   name: '',
//   status: '',
//   image: ''
// }

// const statusOptions = ['ACTIVE', 'INACTIVE']

// const AddCountryInfo = ({ open, setOpen, data }) => {
//   const [userData, setUserData] = useState(data || initialData)
//   const [fileName, setFileName] = useState('')
//   const [file, setFile] = useState(null)
//   const fileInputRef = useRef(null)

//   const handleClose = () => {
//     setOpen(false)
//     setUserData(initialData)
//     setFileName('')
//     setFile(null)
//   }

//   const handleFileUpload = event => {
//     const selectedFile = event.target.files?.[0]
//     if (selectedFile) {
//       setFileName(selectedFile.name)
//       setFile(selectedFile)
//     }
//   }

//   const handleRemoveFile = () => {
//     setFile(null)
//     setFileName('')
//     if (fileInputRef.current) fileInputRef.current.value = null
//   }

//   const handleSubmit = async e => {
//     e.preventDefault()

//     const formData = new FormData()
//     formData.append('countryCode', userData.countryCode)
//     formData.append('name', userData.name)
//     formData.append('status', userData.status.toUpperCase())
//     if (file) formData.append('image', file)
//     // formData.append('createdBy', req.user._id) // Replace with dynamic ID if needed

//     try {
//       const data = await countryService.addCountry(formData)
//       console.log(data, 'response data')
//       toast.success('Country added successfully!')
//       handleClose()
//     } catch (err) {
//       toast.error('Failed to add country.')
//     }
//   }

//   return (
//     <Dialog
//       fullWidth
//       open={open}
//       onClose={handleClose}
//       maxWidth='md'
//       scroll='body'
//       closeAfterTransition={false}
//       sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
//     >
//       <DialogCloseButton onClick={() => setOpen(false)} disableRipple>
//         <i className='tabler-x' />
//       </DialogCloseButton>
//       <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-6 sm:pbe-6 sm:pli-16'>
//         Add Country Information
//       </DialogTitle>
//       <form onSubmit={handleSubmit}>
//         <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
//           <Grid container spacing={5}>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 fullWidth
//                 label='Country Code'
//                 placeholder='Enter Country Code'
//                 value={userData?.countryCode}
//                 onChange={e => setUserData({ ...userData, countryCode: e.target.value })}
//               />
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 fullWidth
//                 label='Country Name'
//                 placeholder='Enter Country Name'
//                 value={userData?.name}
//                 onChange={e => setUserData({ ...userData, name: e.target.value })}
//               />
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label='Status'
//                 value={userData?.status}
//                 onChange={e => setUserData({ ...userData, status: e.target.value })}
//               >
//                 {status.map((status, index) => (
//                   <MenuItem key={index} value={index === 0 ? '' : status.toLowerCase().replace(/\s+/g, '-')}>
//                     {status}
//                   </MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <div className='flex items-end gap-4'>
//               <CustomTextField
//                 label='Country Logo'
//                 placeholder='No file chosen'
//                 value={fileName}
//                 className='flex-auto'
//                 slotProps={{
//                   input: {
//                     readOnly: true,
//                     endAdornment: fileName ? (
//                       <InputAdornment position='end'>
//                         <IconButton size='small' edge='end' onClick={() => setFileName('')}>
//                           <i className='tabler-x' />
//                         </IconButton>
//                       </InputAdornment>
//                     ) : null
//                   }
//                 }}
//               />
//               <Button component='label' variant='tonal' htmlFor='contained-button-file' className='min-is-fit'>
//                 Choose
//                 <input hidden id='contained-button-file' type='file' onChange={handleFileUpload} ref={fileInputRef} />
//               </Button>
//             </div>
//           </Grid>
//         </DialogContent>
//         <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
//           <Button variant='contained' onClick={handleClose} type='submit'>
//             Submit
//           </Button>
//           <Button variant='tonal' color='secondary' type='reset' onClick={handleClose}>
//             Cancel
//           </Button>
//         </DialogActions>
//       </form>
//     </Dialog>
//   )
// }

// export default AddCountryInfo
