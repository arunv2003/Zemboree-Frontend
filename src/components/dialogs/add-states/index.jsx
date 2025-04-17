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
import Chip from '@mui/material/Chip'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'
import Switch from '@mui/material/Switch'
import { FormControlLabel } from '@mui/material'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import { toast } from 'react-toastify'

// Component Imports
import DialogCloseButton from '../DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'

// import services
import countryService from '@/services/location/country.services'
import stateService from '@/services/location/state.services'

const initialData = { name: '', country: 'Select Country', status: 'INACTIVE', image: '' }
const statusOptions = ['ACTIVE', 'INACTIVE']

const AddStatesInfo = ({ open, setOpen, data, onSuccess }) => {
  const [userData, setUserData] = useState(initialData)
  const [fileName, setFileName] = useState('')
  const [file, setFile] = useState(null)
  const fileInputRef = useRef(null)
  const [countryList, setCountryList] = useState([])

  const handleClose = () => {
    setOpen(false)
    setFileName('')
    setFile(null)
  }

  const handleFileUpload = e => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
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

  useEffect(() => {
    const getCountry = async () => {
      const res = await countryService.getCountries()
      setCountryList(res.data)
    }

    getCountry()
  }, [])

  const handleSubmit = async e => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('name', userData.name)
    formData.append('country', userData.country)
    formData.append('status', userData.status)
    if (file) {
      formData.append('image', file)
    }

    console.log([...formData.entries()]) // Debug

    try {
      const res = await stateService.addState(formData)
      console.log(res, 'res res')
      toast.success('State added successfully!')
      setUserData(initialData)
      if (onSuccess) onSuccess()
      handleClose()
    } catch (err) {
      console.error(err)
      toast.error('Failed to add State.')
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
      <DialogCloseButton onClick={() => setOpen(false)} disableRipple>
        <i className='tabler-x' />
      </DialogCloseButton>
      <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-6 sm:pbe-6 sm:pli-16'>
        Add States Information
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
                onChange={e => setUserData({ ...userData, country: e.target.value })}
              >
                <MenuItem value='' disabled>
                  Select Country
                </MenuItem>
                {countryList &&
                  countryList.map(item => (
                    <MenuItem key={item._id} value={item._id}>
                      {item.name}
                    </MenuItem>
                  ))}
              </CustomTextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='State Name'
                placeholder='Enter State Name'
                value={userData?.name}
                onChange={e => setUserData({ ...userData, name: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                select
                fullWidth
                label='Status*'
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
                  label='Country Image*'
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
        <DialogActions className='justify-center pbs-0 sm:pbe-16 sm:pli-16'>
          <Button variant='contained' onClick={handleClose} type='submit'>
            Submit
          </Button>
          <Button variant='tonal' color='secondary' type='reset' onClick={handleClose}>
            Cancel
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default AddStatesInfo
