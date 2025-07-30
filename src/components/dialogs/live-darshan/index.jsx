// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import DialogCloseButton from '../DialogCloseButton'
import { useEffect, useState } from 'react'
import { MenuItem } from '@mui/material'
import BuddhismService from '@/services/spritual/buddhaService'
import JainService from '@/services/spritual/jainService'
import ChristService from '@/services/spritual/christService'

const AddContent = ({ handleClose, handleAdd, title ,serviceName}) => {
  const [data, setData] = useState({ embeddedLink: '', temple: '', title: '', status: 'ACTIVE' })
  const [errors, setErrors] = useState({ embeddedLink: '', temple: '', title: '' })
  const [templeData, setTempleData] = useState()
  const [loading, setLoading] = useState(true)
  console.log('templeData', templeData);



  const handleChange = (name, value) => {
    setData({ ...data, [name]: value })
    setErrors(prev => ({ ...prev, [name]: '' })) // clear error
  }

  const validate = () => {
    const newErrors = {}
    if (!data.temple) newErrors.temple = `${title} temple is required'`
    if (!data.embeddedLink) newErrors.embeddedLink = `${title} embed link is required'`
    if (!data.title) newErrors.title = `${title} title is required'`
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    setLoading(true)
    if (validate()) {
      console.log('Submitting data:', data);

      handleAdd(data)
    }else {
      setLoading(false)
    }
  }
  useEffect(() => {
    const fetchTemples = async () => {
      setLoading(true)
      let templeData;
      switch (serviceName) {
        case 'Jainism':
          templeData = await JainService.getAllGurudwaraList();
          break;
        // Add cases for other services if needed
        case 'Buddhism':
          templeData = await BuddhismService.getAllList();
          break;
        case 'Sikhism':
          templeData = await SikhService.getAllTemple();
          break;
        case 'Christian':
          templeData = await ChristService.getAllList();
          break;
        default:
          templeData = [];
          break;  
      }
      //set only name and _id from templeData
      const formattedData = templeData.data.map(temple => ({
        label: temple.name,
        value: temple._id
      }))
      setTempleData(formattedData)
      setLoading(false)
    }
    fetchTemples()
  }, [])

  return (
    <>
      <DialogContent className='overflow-visible px-4 pt-0 sm:px-6'>
        {/* create a select */}
        <CustomTextField
          fullWidth
          select
          label='Temple'
          value={data.temple || ''}
          onChange={e => handleChange('temple', e.target.value)}
          className='mb-4'
          error={!!errors.temple}
          helperText={errors.temple}
          slotProps={{
            select: {
              displayEmpty: true,
              renderValue: selected => {
                if (selected === '') {
                  return <p>Select Temple</p>
                }
                const selectedItem = templeData.find(item => item.value === selected)
                return selectedItem ? selectedItem.label : ''
              }
            }
          }}
        >
          {loading ? (
            <MenuItem disabled>Loading temples...</MenuItem>
          ) : (
            templeData.map(temple => (
              <MenuItem key={temple.value} value={temple.value}>
                {temple.label}
              </MenuItem>
            ))
          )}
        </CustomTextField>

        <CustomTextField
          fullWidth
          label={`${title} embedded link`}
          variant='outlined'
          value={data.embeddedLink}
          onChange={e => handleChange('embeddedLink', e.target.value)}
          placeholder={`Enter ${title} embedded link`}
          className='mb-4'
          error={!!errors.embeddedLink}
          helperText={errors.embeddedLink}
        />
        <CustomTextField
          fullWidth
          label={`Enter Title`}
          variant='outlined'
          value={data.title}
          onChange={e => handleChange('title', e.target.value)}
          placeholder={`Enter ${title} title`}
          className='mb-4'
          error={!!errors.title}
          helperText={errors.title}
        />

        <CustomTextField
          fullWidth
          select
          label='Status'
          value={data.status}
          onChange={e => handleChange('status', e.target.value)}
          className='mb-4'
        >
          <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
          <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
        </CustomTextField>
      </DialogContent>
      <DialogActions className='flex flex-col sm:flex-row sm:justify-end gap-3 px-4 pb-4 sm:px-6 sm:pb-6'>
        <Button disabled={loading} type='submit' variant='contained' onClick={handleSubmit}>
          Create
        </Button>
        <Button onClick={handleClose} variant='outlined'>
          Cancel
        </Button>
      </DialogActions>
    </>
  )
}

const EditContent = ({ handleClose, data, handleUpdate, title, serviceName }) => {
  const [editData, setEditData] = useState({embeddedLink: data.embeddedLink, temple: data.temple._id, title: data.title, status: data.status}) 
  const [errors, setErrors] = useState({ embeddedLink: '', temple: '', title: '' })
  const [templeData, setTempleData] = useState()
  const [loading, setLoading] = useState(true)
  console.log('templeData', templeData);



  const handleChange = (name, value) => {
    setEditData(prev => ({ ...prev, [name]: value }))
    setErrors(prev => ({ ...prev, [name]: '' })) // clear error
  }

  const validate = () => {
    const newErrors = {}
    if (!editData.temple) newErrors.temple = `${title} temple is required'`
    if (!editData.embeddedLink) newErrors.embeddedLink = `${title} embed link is required'`
    if (!editData.title) newErrors.title = `${title} title is required'`
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  useEffect(() => {
    const fetchTemples = async () => {
      setLoading(true)
      let templeData;
      switch (serviceName) {
        case 'Jainism':
          templeData = await JainService.getAllGurudwaraList();
          break;
        // Add cases for other services if needed
        case 'Buddhism':
          templeData = await BuddhismService.getAllList();
          break;
        case 'Sikhism':
          templeData = await SikhService.getAllTemple();
          break;
        case 'Christian':
          templeData = await ChristService.getAllList();
          break;
        default:
          templeData = [];
          break;  
      }
      //set only name and _id from templeData
      const formattedData = templeData.data.map(temple => ({
        label: temple.name,
        value: temple._id
      }))
      setTempleData(formattedData)
      setLoading(false)
    }
    fetchTemples()
  }, [])

  const handleSubmit = () => {
    setLoading(true)
    if (validate()) {
      console.log('Updating data:', editData);
      handleUpdate(editData)
    }else {
      setLoading(false)
    }
  }

  return (
    <>
      <DialogContent className='overflow-visible px-4 pt-0 sm:px-6'>
        <CustomTextField
          fullWidth
          select
          label='Temple'
          value={editData.temple}
          onChange={e => handleChange('temple', e.target.value)}
          className='mb-4'
          error={!!errors.temple}
          helperText={errors.temple}
          
        >
          {loading ? (
            <MenuItem disabled>Loading temples...</MenuItem>
          ) : (
            templeData.map(temple => (
              <MenuItem key={temple.value} value={temple.value}>
                {temple.label}
              </MenuItem>
            ))
          )}
        </CustomTextField>

        <CustomTextField
          fullWidth
          label={`${title} embedded link`}
          variant='outlined'
          value={editData.embeddedLink}
          onChange={e => handleChange('embeddedLink', e.target.value)}
          placeholder={`Enter ${title} embedded link`}
          className='mb-4'
          error={!!errors.embeddedLink}
          helperText={errors.embeddedLink}
        />
        <CustomTextField
          fullWidth
          label={`Enter Title`}
          variant='outlined'
          value={editData.title}
          onChange={e => handleChange('title', e.target.value)}
          placeholder={`Enter ${title} title`}
          className='mb-4'
          error={!!errors.title}
          helperText={errors.title}
        />

        <CustomTextField
          fullWidth
          select
          label='Status'
          value={editData.status || 'ACTIVE'}
          onChange={e => handleChange('status', e.target.value)}
          className='mb-4'
        >
          <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
          <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
        </CustomTextField>
      </DialogContent>
      <DialogActions className='flex flex-col sm:flex-row sm:justify-end gap-3 px-4 pb-4 sm:px-6 sm:pb-6'>
        <Button disabled={loading} variant='contained' onClick={handleSubmit}>
          Update
        </Button>
        <Button variant='outlined' onClick={handleClose}>
          Cancel
        </Button>
      </DialogActions>
    </>
  )
}

const LiveDarshanModal = ({ open, data, handleUpdate, handleAdd, handleClose, title, serviceName }) => {


  return (
    <Dialog
      open={open}
      onClose={handleClose}
      closeAfterTransition={false}
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogCloseButton onClick={handleClose} disableRipple>
        <i className='tabler-x' />
      </DialogCloseButton>
      <DialogTitle variant='h4' className='text-left px-4 pt-6 sm:px-6'>
        {data ? `Edit ${title}` : `Add ${title}`}
      </DialogTitle>
      {data ? (
        <EditContent handleClose={handleClose} handleUpdate={handleUpdate} data={data} title={title} serviceName={serviceName} />
      ) : (
          <AddContent handleClose={handleClose} handleAdd={handleAdd} title={title} serviceName={serviceName} />
        )}
    </Dialog>
  )
}

export default LiveDarshanModal
