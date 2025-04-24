'use client'

// React Imports
import { useState, useRef, useEffect } from 'react'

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

// Component Imports
import DialogCloseButton from '../DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'

// Services
import countryService from '@/services/location/country.services'
import stateService from '@/services/location/state.services'
import cityService from '@/services/location/city.service'
import areaService from '@/services/location/area.services'

// Toast (assumed)
import { toast } from 'react-toastify'

const initialData = {
  country: '',
  state: '',
  city: '',
  name: '',
  status: 'INACTIVE',
  image: ''
}

const statusOptions = ['ACTIVE', 'INACTIVE']

const AddAreaInfo = ({ open, setOpen, data, onSuccess }) => {
  const [userData, setUserData] = useState(data || initialData)
  const [countryList, setCountryList] = useState([])
  const [stateList, setStateList] = useState([])
  const [cityList, setCityList] = useState([])
  const [fileName, setFileName] = useState('')
  const [file, setFile] = useState(null)

  const fileInputRef = useRef(null)

  const handleClose = () => {
    setOpen(false)
    setUserData(initialData)
    setFile(null)
    setFileName('')
    if (fileInputRef.current) fileInputRef.current.value = null
  }

  const handleFileUpload = event => {
    const selectedFile = event.target.files?.[0]
    if (selectedFile) {
      setFileName(selectedFile.name)
      setFile(selectedFile)
    }
  }

  const getCountries = async () => {
    try {
      const res = await countryService.getCountries()
      setCountryList(res.data)
    } catch (err) {
      console.error(err)
      toast.error('Failed to fetch countries')
    }
  }

  const getStates = async countryId => {
    try {
      const res = await stateService.getStateById(countryId)
      setStateList(res.data)
    } catch (err) {
      console.error(err)
      toast.error('Failed to fetch states')
    }
  }

  const getCities = async stateId => {
    try {
      const res = await cityService.getCityById(stateId)
      setCityList(res.data)
    } catch (err) {
      console.error(err)
      toast.error('Failed to fetch cities')
    }
  }

  useEffect(() => {
    getCountries()
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()

    if (!userData.country || !userData.state || !userData.city || !userData.name || !userData.status) {
      toast.error('Please fill all required fields.')
      return
    }

    const formData = new FormData()
    formData.append('country', userData.country)
    formData.append('state', userData.state)
    formData.append('city', userData.city)
    formData.append('name', userData.name)
    formData.append('status', userData.status)
    if (file) formData.append('image', file)

    try {
      await areaService.addArea(formData)
      toast.success('Area added successfully!')
      if (onSuccess) onSuccess()
      handleClose()
    } catch (err) {
      console.error(err)
      toast.error('Failed to add area.')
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
      <DialogCloseButton onClick={handleClose}>
        <i className='tabler-x' />
      </DialogCloseButton>
      <DialogTitle variant='h4' className='flex flex-col gap-2 text-center sm:pbs-6 sm:pbe-6 sm:pli-16'>
        Add Area Information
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
                  const countryId = e.target.value
                  setUserData({ ...userData, country: countryId, state: '', city: '' })
                  getStates(countryId)
                  setCityList([])
                }}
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
                onChange={e => {
                  const stateId = e.target.value
                  setUserData({ ...userData, state: stateId, city: '' })
                  getCities(stateId)
                }}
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
                select
                fullWidth
                label='City'
                value={userData.city}
                onChange={e => setUserData({ ...userData, city: e.target.value })}
              >
                <MenuItem value='' disabled>
                  Select City
                </MenuItem>
                {cityList.map(item => (
                  <MenuItem key={item._id} value={item._id}>
                    {item.name}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Area Name'
                placeholder='Enter Area Name'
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
                {statusOptions.map(option => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <div className='flex items-end gap-4'>
                <CustomTextField
                  label='Area Logo'
                  placeholder='No file chosen'
                  value={fileName}
                  className='flex-auto'
                  slotProps={{
                    input: {
                      readOnly: true,
                      endAdornment: fileName && (
                        <InputAdornment position='end'>
                          <IconButton size='small' edge='end' onClick={() => setFileName('')}>
                            <i className='tabler-x' />
                          </IconButton>
                        </InputAdornment>
                      )
                    }
                  }}
                />
                <Button component='label' variant='tonal' className='min-is-fit'>
                  Choose
                  <input hidden type='file' onChange={handleFileUpload} ref={fileInputRef} />
                </Button>
              </div>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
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

export default AddAreaInfo
