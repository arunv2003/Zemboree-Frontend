'use client'

import { useState, useEffect } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Button,
  Box,
  Grid,
  MenuItem,
  Typography
} from '@mui/material'
import CustomTextField from '@core/components/mui/TextField'
import { toast } from 'react-toastify'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'

const UtsavPackagesEdit = ({ utsavPackageEdit, setselectedUtsavPackage, getPackage, onSuccess }) => {
  const [formData, setFormData] = useState({
    chooseVoucherType: '',
    price: '',
    packageId: '',
    image: '',
    status: 'ACTIVE'
  })

  useEffect(() => {
    if (utsavPackageEdit) {
      setFormData({
        chooseVoucherType: utsavPackageEdit.chooseVoucherType || '',
        price: utsavPackageEdit.price || '',
        packageId: utsavPackageEdit.packageId || '',
        image: utsavPackageEdit.image || '',
        status: utsavPackageEdit.status || 'ACTIVE'
      })
    }
  }, [utsavPackageEdit])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleImageUpload = async e => {
    const file = e.target.files[0]
    if (!file) return

    const formDataImg = new FormData()
    formDataImg.append('file', file)
    formDataImg.append('upload_preset', 'your_upload_preset') // Replace with actual preset

    try {
      const res = await fetch('https://api.cloudinary.com/v1_1/your_cloud_name/image/upload', {
        method: 'POST',
        body: formDataImg
      })

      const data = await res.json()

      if (data.secure_url) {
        setFormData(prev => ({ ...prev, image: data.secure_url }))
        toast.success('Image uploaded successfully')
      } else {
        toast.error('Image upload failed')
      }
    } catch (err) {
      console.error('Image upload error:', err)
      toast.error('Image upload failed')
    }
  }

  const handleReset = () => {
    if (utsavPackageEdit) {
      setFormData({
        chooseVoucherType: utsavPackageEdit.chooseVoucherType || '',
        price: utsavPackageEdit.price || '',
        packageId: utsavPackageEdit.packageId || '',
        image: utsavPackageEdit.image || '',
        status: utsavPackageEdit.status || 'ACTIVE'
      })
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()

    try {
      const updatedData = {
        ...formData,
        price: Number(formData.price)
      }

      const result = await createUtsavPackage.updatePackage(utsavPackageEdit._id, updatedData)

      if (result.data?.message?.length) {
        result.data.message.forEach(msg => toast.error(msg))
      } else {
        toast.success('Package updated successfully')
      }

      getPackage()
      onSuccess(false)
      setselectedUtsavPackage(null)
    } catch (error) {
      console.error('Failed to update package:', error)
      toast.error(error?.response?.data?.message || 'Update failed')
    }
  }

  return (
    <Card>
      <CardHeader title='Edit Utsav Package' />
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <CustomTextField
                fullWidth
                label='Voucher Type'
                value={formData.chooseVoucherType}
                onChange={e => handleInputChange('chooseVoucherType', e.target.value)}
                placeholder='Enter voucher type'
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <CustomTextField
                fullWidth
                label='Package ID'
                value={formData.packageId}
                onChange={e => handleInputChange('packageId', e.target.value)}
                placeholder='Enter package ID'
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <CustomTextField
                fullWidth
                label='Price'
                type='number'
                value={formData.price}
                onChange={e => handleInputChange('price', e.target.value)}
                placeholder='Enter price'
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <CustomTextField
                select
                fullWidth
                label='Status'
                value={formData.status}
                onChange={e => handleInputChange('status', e.target.value)}
              >
                <MenuItem value='ACTIVE'>Active</MenuItem>
                <MenuItem value='INACTIVE'>Inactive</MenuItem>
              </CustomTextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <input
                type='file'
                accept='image/*'
                onChange={handleImageUpload}
                style={{ marginBottom: '8px' }}
              />
              {formData.image && (
                <Box>
                  <Typography variant='body2' sx={{ mb: 1 }}>
                    Preview:
                  </Typography>
                  <img
                    src={formData.image}
                    alt='Preview'
                    style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 8 }}
                  />
                </Box>
              )}
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button type='button' variant='outlined' onClick={handleReset}>
                  Reset
                </Button>
                <Button type='submit' variant='contained' color='primary' sx={{ color: 'white' }}>
                  Update
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default UtsavPackagesEdit
