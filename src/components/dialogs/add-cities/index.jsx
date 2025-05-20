'use client'

import { useState, useEffect, useRef } from 'react'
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

// Component Imports
import DialogCloseButton from '../DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'

// Import services
import countryService from '@/services/location/country.services'
import stateService from '@/services/location/state.services'
import CityService from '@/services/location/city.service'

const initialData = {
  country: '',
  state: '',
  name: '',
  status: 'INACTIVE',
  image: ''
}

const statusOptions = ['ACTIVE', 'INACTIVE']

const AddCityInfo = ({ open, setOpen, data, onSuccess }) => {
  const [userData, setUserData] = useState(initialData)
  const [stateList, setStateList] = useState([])
  const [countryList, setCountryList] = useState([])
  const [fileName, setFileName] = useState('')
  const [file, setFile] = useState(null)
  const [isEditMode, setIsEditMode] = useState(false)
  const [originalImage, setOriginalImage] = useState('')

  const fileInputRef = useRef(null)

  useEffect(() => {
    if (data && data._id) {
      setIsEditMode(true)
      setUserData({
        country: data.country?._id || data.country || '',
        state: data.state?._id || data.state || '',
        name: data.name || '',
        status: data.status || 'INACTIVE',
        image: data.image || ''
      })
      setOriginalImage(data.image || '')
      setFileName(data.image ? 'Current image' : '')
      // Load states for the selected country
      if (data.country?._id || data.country) {
        handleGetState(data.country?._id || data.country)
      }
    } else {
      setIsEditMode(false)
      setUserData(initialData)
      setFileName('')
      setFile(null)
      if (fileInputRef.current) fileInputRef.current.value = null
    }
  }, [data])

  const handleClose = () => {
    setOpen(false)
    setUserData(initialData)
    setFile(null)
    setFileName('')
    setIsEditMode(false)
    if (fileInputRef.current) fileInputRef.current.value = null
  }

  const handleFileUpload = event => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setFileName(selectedFile.name)
      setFile(selectedFile)
    }
  }

  const getCountry = async () => {
    const res = await countryService.getCountries()
    setCountryList(res.data)
  }

  const handleGetState = async id => {
    if (!id) return
    const res = await stateService.getStateById(id)
    setStateList(res.data)
  }

  useEffect(() => {
    getCountry()
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()

    if (!userData.country || !userData.name || !userData.status || !userData.state) {
      toast.error('Please fill all required fields.')
      return
    }

    const formData = new FormData()
    formData.append('country', userData.country)
    formData.append('state', userData.state)
    formData.append('name', userData.name)
    formData.append('status', userData.status)
    if (file) formData.append('image', file)
    // For edit mode, include the original image if no new file is selected
    if (isEditMode && !file && originalImage) {
      formData.append('originalImage', originalImage)
    }

    try {
      let response
      if (isEditMode) {
        response = await CityService.updateCity(data._id, formData)
        toast.success('City updated successfully!')
      } else {
        response = await CityService.addCity(formData)
        toast.success('City added successfully!')
      }

      if (onSuccess) onSuccess()
      handleClose()
    } catch (err) {
      console.error(err)
      toast.error(`Failed to ${isEditMode ? 'update' : 'add'} city.`)
    }
  }

  return (
    <Dialog
      fullWidth
      open={open}
      onClose={handleClose}
      maxWidth='md'
      scroll='body'
      closeAfterTransition={false}
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogCloseButton onClick={handleClose} disableRipple>
        <i className='tabler-x' />
      </DialogCloseButton>
      <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-6 sm:pbe-6 sm:pli-16'>
        {isEditMode ? 'Update City Information' : 'Add City Information'}
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Country'
                value={userData.country}
                onChange={e => {
                  setUserData({ ...userData, country: e.target.value, state: '' })
                  handleGetState(e.target.value)
                }}
                disabled={isEditMode} // Disable country selection in edit mode
              >
                <MenuItem value='' disabled>
                  Select Country
                </MenuItem>
                {countryList.map(item => (
                  <MenuItem key={item._id} value={item._id}>
                    {item.name}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='State'
                value={userData.state}
                onChange={e => setUserData({ ...userData, state: e.target.value })}
                disabled={isEditMode} // Disable state selection in edit mode
              >
                <MenuItem value='' disabled>
                  Select State
                </MenuItem>
                {stateList.map(item => (
                  <MenuItem key={item._id} value={item._id}>
                    {item.name}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='City Name'
                placeholder='Enter City Name'
                value={userData.name}
                onChange={e => setUserData({ ...userData, name: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Status'
                value={userData.status}
                onChange={e => setUserData({ ...userData, status: e.target.value })}
              >
                {statusOptions.map((status, index) => (
                  <MenuItem key={index} value={status}>
                    {status}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex items-end gap-4'>
                <CustomTextField
                  label='City Image'
                  placeholder='No file chosen'
                  value={fileName}
                  className='flex-auto'
                  slotProps={{
                    input: {
                      readOnly: true,
                      endAdornment: fileName ? (
                        <InputAdornment position='end'>
                          <IconButton size='small' edge='end' onClick={() => {
                            setFileName('')
                            setFile(null)
                            if (fileInputRef.current) fileInputRef.current.value = null
                          }}>
                            <i className='tabler-x' />
                          </IconButton>
                        </InputAdornment>
                      ) : null
                    }
                  }}
                />
                <Button component='label' variant='tonal'>
                  Choose
                  <input hidden type='file' onChange={handleFileUpload} ref={fileInputRef} />
                </Button>
              </div>
              {isEditMode && originalImage && !file && (
                <div className='mt-2 text-sm text-textSecondary'>
                  Current image will be retained if no new file is selected
                </div>
              )}
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
          <Button variant='contained' type='submit'>
            {isEditMode ? 'Update' : 'Submit'}
          </Button>
          <Button variant='tonal' color='secondary' type='reset' onClick={handleClose}>
            Cancel
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default AddCityInfo


// 'use client'

// import { useState, useEffect, useRef } from 'react'
// import Grid from '@mui/material/Grid2'
// import Dialog from '@mui/material/Dialog'
// import Button from '@mui/material/Button'
// import DialogTitle from '@mui/material/DialogTitle'
// import DialogContent from '@mui/material/DialogContent'
// import DialogActions from '@mui/material/DialogActions'
// import MenuItem from '@mui/material/MenuItem'
// import InputAdornment from '@mui/material/InputAdornment'
// import IconButton from '@mui/material/IconButton'
// import { toast } from 'react-toastify'

// // Component Imports
// import DialogCloseButton from '../DialogCloseButton'
// import CustomTextField from '@core/components/mui/TextField'

// // Import services
// import countryService from '@/services/location/country.services'
// import stateService from '@/services/location/state.services'
// import CityService from '@/services/location/city.service'

// const initialData = {
//   country: '',
//   state: '',
//   name: '',
//   status: 'INACTIVE',
//   image: ''
// }

// const statusOptions = ['ACTIVE', 'INACTIVE']

// const AddCityInfo = ({ open, setOpen, data, onSuccess }) => {
//   const [userData, setUserData] = useState(data || initialData)
//   const [stateList, setStateList] = useState([])
//   const [countryList, setCountryList] = useState([])
//   const [fileName, setFileName] = useState('')
//   const [file, setFile] = useState(null)

//   const fileInputRef = useRef(null)
//   console.log(data, "data data data");

//   const handleClose = () => {
//     setOpen(false)
//     setUserData(initialData)
//     setFile(null)
//     setFileName('')
//     if (fileInputRef.current) fileInputRef.current.value = null
//   }

//   const handleFileUpload = event => {
//     const selectedFile = event.target.files?.[0]
//     if (selectedFile) {
//       setFileName(selectedFile.name)
//       setFile(selectedFile)
//     }
//   }

//   const getCountry = async () => {
//     const res = await countryService.getCountries()
//     setCountryList(res.data)
//   }

//   const handleGetState = async id => {
//     if (!id) return
//     const res = await stateService.getStateById(id)
//     setStateList(res.data)
//   }

//   useEffect(() => {
//     getCountry()
//   }, [])

//   const handleSubmit = async e => {
//     e.preventDefault()

//     if (!userData.country || !userData.name || !userData.status || !userData.state) {
//       toast.error('Please fill all required fields.')
//       return
//     }

//     const formData = new FormData()
//     formData.append('country', userData.country)
//     formData.append('state', userData.state)
//     formData.append('name', userData.name)
//     formData.append('status', userData.status)
//     if (file) formData.append('image', file)

//     try {
//       const response = await CityService.addCity(formData)
//       toast.success('City added successfully!')
//       if (onSuccess) onSuccess()
//       handleClose()
//     } catch (err) {
//       console.error(err)
//       toast.error('Failed to add city.')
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
//       <DialogCloseButton onClick={handleClose} disableRipple>
//         <i className='tabler-x' />
//       </DialogCloseButton>
//       <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-6 sm:pbe-6 sm:pli-16'>
//         Add City Information
//       </DialogTitle>
//       <form onSubmit={handleSubmit}>
//         <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
//           <Grid container spacing={5}>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label='Country'
//                 value={userData.country}
//                 onChange={e => {
//                   setUserData({ ...userData, country: e.target.value, state: '' })
//                   handleGetState(e.target.value)
//                 }}
//               >
//                 <MenuItem value='' disabled>
//                   Select Country
//                 </MenuItem>
//                 {countryList.map(item => (
//                   <MenuItem key={item._id} value={item._id}>
//                     {item.name}
//                   </MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label='State'
//                 value={userData.state}
//                 onChange={e => setUserData({ ...userData, state: e.target.value })}
//               >
//                 <MenuItem value='' disabled>
//                   Select State
//                 </MenuItem>
//                 {stateList.map(item => (
//                   <MenuItem key={item._id} value={item._id}>
//                     {item.name}
//                   </MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 fullWidth
//                 label='City Name'
//                 max="10"
//                 placeholder='Enter City Name'
//                 value={userData.name}
//                 onChange={e => setUserData({ ...userData, name: e.target.value })}
//               />
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label='Status'
//                 value={userData.status}
//                 onChange={e => setUserData({ ...userData, status: e.target.value })}
//               >
//                 {statusOptions.map((status, index) => (
//                   <MenuItem key={index} value={status}>
//                     {status}
//                   </MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//             <Grid size={{ xs: 12, sm: 6 }}>
//               <div className='flex items-end gap-4'>
//                 <CustomTextField
//                   label='City Image'
//                   placeholder='No file chosen'
//                   value={fileName}
//                   className='flex-auto'
//                   slotProps={{
//                     input: {
//                       readOnly: true,
//                       endAdornment: fileName ? (
//                         <InputAdornment position='end'>
//                           <IconButton size='small' edge='end' onClick={handleClose}>
//                             <i className='tabler-x' />
//                           </IconButton>
//                         </InputAdornment>
//                       ) : null
//                     }
//                   }}
//                 />
//                 <Button component='label' variant='tonal'>
//                   Choose
//                   <input hidden type='file' onChange={handleFileUpload} ref={fileInputRef} />
//                 </Button>
//               </div>
//             </Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
//           <Button variant='contained' type='submit'>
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

// export default AddCityInfo
