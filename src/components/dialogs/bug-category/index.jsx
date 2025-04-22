// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import DialogCloseButton from '../DialogCloseButton'
import { useState } from 'react'
import { MenuItem } from '@mui/material'

const AddContent = ({ handleClose, handleAddCategory }) => {
  const [categoryData, setCategoryData] = useState({name: '' , status: 'ACTIVE'})
  const handleChange = (name, value) => {
    setCategoryData({ ...categoryData, [name]: value })
  }
  return (
    <>
      <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
        <CustomTextField
          fullWidth
          label='Role Name'
          variant='outlined'
          value={categoryData.categoryName}
          onChange={e => handleChange('name', e.target.value)}
          placeholder='Enter Category Name'
          className='mbe-2'
        />
        <CustomTextField
          fullWidth
          select
          label='Status'
          value={'ACTIVE'}
          onChange={e => handleChange('status', e.target.value)}
        >
          <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
          <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
        </CustomTextField>
        {/* <FormControlLabel control={<Checkbox />} label='Set as core permission' /> */}
      </DialogContent>
      <DialogActions className='flex max-sm:flex-col max-sm:items-center max-sm:gap-2 justify-center pbs-0 sm:pbe-16 sm:pli-16'>
        <Button type='submit' variant='contained' onClick={() => handleAddCategory(categoryData)}>
          Create Category
        </Button>
        <Button onClick={handleClose} variant='outlined'>
          Cancel
        </Button>
      </DialogActions>
    </>
  )
}

const EditContent = ({ handleClose, data, handleUpdate }) => {
  const [editData, seteditData] = useState(data)
  console.log('Edit Data:', data);
  
  const handleChange = (name, value) => {
    seteditData({ ...editData, [name]: value })
  }
  return (
    <>
      <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
        <CustomTextField
          fullWidth
          size='small'
          variant='outlined'
          label='Category Name'
          onChange={e => handleChange('name', e.target.value)}
          value={editData.name}
          placeholder='Enter category Name'
        />
        <CustomTextField
          fullWidth
          select
          label='Status'
          value={editData.status || 'ACTIVE'}
          onChange={e => handleChange('status', e.target.value)}
        >
          <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
          <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
        </CustomTextField>
      </DialogContent>
      <DialogActions className='flex max-sm:flex-col max-sm:items-center max-sm:gap-2 justify-center pbs-0 sm:pbe-16 sm:pli-16'>
        <Button variant='contained' onClick={() => handleUpdate(editData)}>
          Update
        </Button>
        <Button variant='outlined' onClick={handleClose}>
          Cancel
        </Button>
      </DialogActions>
    </>
  )
}

const BugCategoryModal = ({ open, setOpen, data, handleUpdate, handleAddCategory }) => {
  const handleClose = () => {
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      closeAfterTransition={false}
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogCloseButton onClick={() => setOpen(false)} disableRipple>
        <i className='tabler-x' />
      </DialogCloseButton>
      <DialogTitle variant='h4' className='flex flex-col gap-2 text-start sm:pbs-16 sm:pbe-6 sm:pli-16'>
        {data ? 'Edit Category' : 'Add New Category'}
      </DialogTitle>
      {data ? (
        <EditContent handleClose={handleClose} handleUpdate={handleUpdate} data={data} />
      ) : (
        <AddContent handleClose={handleClose} handleAddCategory={handleAddCategory} />
      )}
    </Dialog>
  )
}

export default BugCategoryModal
