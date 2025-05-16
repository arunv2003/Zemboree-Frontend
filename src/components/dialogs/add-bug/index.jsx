import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import { useEffect, useState } from 'react'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import DialogCloseButton from '../DialogCloseButton'
import BugService from '@/services/bugService'
import { CircularProgress, Typography } from '@mui/material'
import ImageService from '@/services/imageService'

const AddContent = ({ handleClose, handleAddBug, activeCategories }) => {
  const [bugData, setBugData] = useState({
    bugTitle: '',
    bugDescription: '',
    status: 'ACTIVE',
    bugCategory: '',
    screenShot: ''
  })
  console.log('bugData', bugData);


  const handleChange = (field, value) => {
    console.log('field', field, 'value', value);

    setBugData(prev => ({ ...prev, [field]: value }))
  }

  //image uplpoad loader
  const [imageLoader, setImageLoader] = useState(false)



  const handleScreenshotChange = async e => {
    setImageLoader(true)
    try {
      const file = e.target.files[0]
      if (file) {
        const formData = new FormData()
        formData.append('image', file)
        const uploadRes = await ImageService.uploadImage(formData)

        handleChange('screenShot', uploadRes.data.url)
      }
    } catch (error) {
      console.log('Error uploading image:', error);

    } finally {
      setImageLoader(false)
    }


  }

  const handleSubmit = () => {
    handleAddBug(bugData)
  }

  return (
    <>
      <DialogContent dividers className='overflow-auto flex flex-col gap-4'>
        <CustomTextField
          fullWidth
          label='Bug Title'
          value={bugData.bugTitle}
          onChange={e => handleChange('bugTitle', e.target.value)}
        />
        <CustomTextField
          fullWidth
          select
          label='Category'
          value={bugData.bugCategory || ''}
          onChange={e => handleChange('bugCategory', e.target.value)}
        >
          {activeCategories.map((category, index) => (
            <MenuItem key={index} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </CustomTextField>
        <CustomTextField
          fullWidth
          label='Bug Description'
          value={bugData.bugDescription}
          onChange={e => handleChange('bugDescription', e.target.value)}
          multiline
          rows={4}
        />

        <div>
          <label className='block font-medium mb-1'>Screenshot</label>
          <input type='file' accept='image/*' onChange={handleScreenshotChange} />
          {bugData.screenShot && (
            <img src={bugData.screenShot} alt='Screenshot Preview' className='mt-2 max-h-32 rounded border' />
          )}
        </div>
        <CustomTextField
          fullWidth
          select
          label='Status'
          value={bugData.status}
          onChange={e => handleChange('status', e.target.value)}
        >
          <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
          <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
        </CustomTextField>
      </DialogContent>
      <DialogActions className='flex justify-center gap-2 p-2 m-2'>
        <Button disabled={imageLoader} variant='contained' onClick={handleSubmit}>
          Add Bug
        </Button>
        <Button variant='outlined' onClick={handleClose}>
          Cancel
        </Button>
      </DialogActions>
    </>
  )
}

const EditContent = ({ handleClose, handleUpdate, data, activeCategories }) => {
  const [editData, setEditData] = useState({
    title: '',
    description: '',
    status: 'ACTIVE',
    image: '',
    category: '', // will hold the category ID (_id)
  })

  useEffect(() => {
    if (data) {
      setEditData({
        title: data.title || '',
        description: data.description || '',
        status: data.status || 'ACTIVE',
        image: data.image || '',
        category: data.category?._id || '', // store just the _id
      })
    }
  }, [data])

  console.log('editData', editData);
  

  const handleChange = (field, value) => {
    setEditData(prev => ({ ...prev, [field]: value }))
  }
  const [imageLoader, setImageLoader] = useState(false)

  const handleScreenshotChange = async e => {
    setImageLoader(true)
    try {
      const file = e.target.files[0]
      if (file) {
        const formData = new FormData()
        formData.append('image', file)
        const uploadRes = await ImageService.uploadImage(formData)

        handleChange('image', uploadRes.data.url)
      }
    } catch (error) {
      console.log('Error uploading image:', error);

    } finally {
      setImageLoader(false)
    }

  }

  const handleSubmit = () => {
    handleUpdate({
      ...data,
      ...editData,
      category: editData.category,
      image: editData.image
    })
  }

  return (
    <>
      <DialogContent dividers className='overflow-auto flex flex-col gap-4'>
        <CustomTextField
          fullWidth
          label='Bug Title'
          value={editData.title}
          onChange={e => handleChange('title', e.target.value)}
        />
        <CustomTextField
          fullWidth
          select
          label='Category'
          value={editData.category}
          onChange={e => handleChange('category', e.target.value)}
        >
          {activeCategories.map((category, index) => (
            <MenuItem key={index} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </CustomTextField>
        <CustomTextField
          fullWidth
          label='Bug Description'
          value={editData.description}
          multiline
          rows={4}
          onChange={e => handleChange('description', e.target.value)}
        />
        <div>
          <label className='block font-medium mb-1'>Screenshot</label>
          <input type='file' accept='image/*' onChange={handleScreenshotChange} />
          
          {editData.image && (
            <img src={editData.image} alt='Screenshot Preview' className='mt-2 max-h-32 rounded border' />
          )}
          {/* show loader */}
          {imageLoader && (
            <div className='flex justify-center items-center'>
              <CircularProgress size={24} color='primary' />
            </div>
          )}
        </div>
        <CustomTextField
          fullWidth
          select
          label='Status'
          value={editData.status}
          onChange={e => handleChange('status', e.target.value)}
        >
          <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
          <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
        </CustomTextField>
      </DialogContent>
      <DialogActions className='flex justify-center gap-2 p-2 m-2'>
        <Button variant='contained' disabled={imageLoader} onClick={handleSubmit}>
          Update Bug
        </Button>
        <Button variant='outlined' onClick={handleClose}>
          Cancel
        </Button>
      </DialogActions>
    </>
  )
}

const AddBugModal = ({ open, setOpen, data, handleUpdate, handleAddBug }) => {
  const handleClose = () => setOpen(false)
  const [categoryList, setCategoryList] = useState([])
  const [loading, setLoading] = useState(true)
  const fetchCategoryList = async () => {
    try {
      const response = await BugService.getAllBugCategories()
      const activeCategories = response.data
        .filter(category => category.status === 'ACTIVE')
        .map(category => ({ id: category._id, name: category.name }))
      setCategoryList(activeCategories)
    } catch (error) {
      console.log('Error fetching category list:', error)
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchCategoryList()
  }, [])

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth='sm'
      scroll='paper'
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogCloseButton onClick={handleClose} disableRipple>
        <i className='tabler-x' />
      </DialogCloseButton>
      <DialogTitle variant='h4' className='text-start'>
        {data ? 'Edit Bug' : 'Add New Bug'}
      </DialogTitle>
      {loading ? (
        <div className='flex justify-center items-center h-full'>
          <Typography variant='h6'>Loading...</Typography>
        </div>
      ) : (
        <>
          {data ? (
            <EditContent
              handleClose={handleClose}
              handleUpdate={handleUpdate}
              data={data}
              activeCategories={categoryList}
            />
          ) : (
            <AddContent handleClose={handleClose} handleAddBug={handleAddBug} activeCategories={categoryList} />
          )}
        </>
      )}
    </Dialog>
  )
}

export default AddBugModal
