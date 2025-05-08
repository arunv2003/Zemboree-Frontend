'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import Button from '@mui/material/Button'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import MenuItem from '@mui/material/MenuItem'
import Dialog from '@mui/material/Dialog'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

// Toast
import { toast } from 'react-toastify'

// Service
import GenderUser from '@/services/customers/gender'

// Components
import CustomTextField from '@core/components/mui/TextField'
import ColumnVisibility from '@/components/coustomer/UserMaster/GenderTable'
import { useAuth } from '@/contexts/AuthContext'

const GenderForm = () => {
  const [loading, setLoading] = useState(false)
  const [openGendertModal, setOpenGendertModal] = useState(false)
  const {hasPermission} = useAuth();

  // Local form state
  const [userData, setUserData] = useState({
    name: '',
    image: null,
    status: 'INACTIVE'
  })

  const [getuserData, setGetUserData] = useState()

  // Handle change
  const handleChange = (field, value) => {
    setUserData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const getGender = async () => {
    const result = await GenderUser.getGender()
    setGetUserData(result.data)
  }
  useEffect(() => {
    getGender()

  }, [])



  // Save handler
  const handleSave = async () => {
    setLoading(true);
    setGetUserData(false);

    try {
      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("status", userData.status);
      formData.append("image", userData.image);

      const result = await GenderUser.createGender(formData);
      // console.log('API result:', result);

      setOpenGendertModal(false);
      getGender();
      toast.success('Form Submitted');
    } catch (error) {
      console.error('Error:', error);
      getGender()
      // Extract error message
      const errorMessage =
        error.response?.data?.message || // API-defined error message
        error.message ||                // Axios fallback
        "Something went wrong";         // Last fallback

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };


  return (
    <Card>
      <CardContent>
        <Grid xs={12} className='flex items-center justify-between'>
          <CardHeader title='Gender List' />
          {hasPermission("user_user_master:add") && <Button
            variant='outlined'
            className='bg-[#7367F0] text-white'
            onClick={() => setOpenGendertModal(true)}
          >
            Add Gender
          </Button>}
        </Grid>
      </CardContent>

      {/* Modal */}
      <Dialog
        open={openGendertModal}
        maxWidth='md'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
      >
        <DialogCloseButton onClick={() => setOpenGendertModal(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>

        <DialogTitle variant='h4' className='flex gap-2 flex-col'>
          Add Gender
        </DialogTitle>

        <DialogContent>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                label='Gender'
                placeholder='Male'
                value={userData.name}
                onChange={e => handleChange('name', e.target.value)}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                type='file'
                label='Image'
                onChange={e => handleChange('image', e.target.files?.[0] || null)}
                helperText='Choose Image'
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomTextField
                fullWidth
                select
                label='Status'
                value={userData.status}
                onChange={e => handleChange('status', e.target.value)}
              >
                <MenuItem value='ACTIVE'>Active</MenuItem>
                <MenuItem value='INACTIVE'>Inactive</MenuItem>
              </CustomTextField>
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenGendertModal(false)}>Cancel</Button>
          <Button variant='contained' onClick={handleSave}>
            {loading ? 'Saving...' : 'Save'}
          </Button>
        </DialogActions>
      </Dialog>
      <ColumnVisibility genderData={getuserData} onSuccess={getGender} />
    </Card>
  )
}

export default GenderForm
