'use client'

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardContent, Button, Box, Grid, MenuItem, Typography } from '@mui/material'
import CustomTextField from '@core/components/mui/TextField'
import { toast } from 'react-toastify'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import voucherTypeService from '@/services/utsav-packages/voucherTypeService'
import Image from '@/services/imageService'

const UtsavPackagesEdit = ({ utsavPackageEdit, setselectedUtsavPackage, getPackage, onSuccess }) => {
  const [formData, setFormData] = useState({
    chooseVoucherType: '',
    price: '',
    packageId: '',
    image: '',
    status: 'ACTIVE',
    title: ''
  })

  const [voucherTypes, setVoucherTypes] = useState([])
  const [imageUploading, setImageUploading] = useState(false)
  const [fileName, setFileName] = useState('')

  useEffect(() => {
    const fetchVouchers = async () => {
      try {
        const res = await voucherTypeService.getVocher()
        const vouchers = Array.isArray(res) ? res : res?.data || []
        const sorted = vouchers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        setVoucherTypes(sorted)
      } catch (error) {
        console.error('Voucher fetch error:', error)
        toast.error('Failed to load voucher types')
      }
    }

    fetchVouchers()
  }, [])

  useEffect(() => {
    if (utsavPackageEdit) {
      const voucherValue =
        typeof utsavPackageEdit.chooseVoucherType === 'object'
          ? utsavPackageEdit.chooseVoucherType._id
          : utsavPackageEdit.chooseVoucherType

      setFormData({
        chooseVoucherType: voucherValue || '',
        price: utsavPackageEdit.price || '',
        packageId: utsavPackageEdit.packageId || '',
        image: utsavPackageEdit.image || '',
        status: utsavPackageEdit.status || 'ACTIVE',
        title: utsavPackageEdit.title || ''
      })

      if (utsavPackageEdit.image) {
        setFileName('Current image')
      }
    }
  }, [utsavPackageEdit, voucherTypes])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = async e => {
    const file = e.target.files?.[0]
    if (!file) return

    const formDataImg = new FormData()
    formDataImg.append('image', file)

    try {
      setImageUploading(true)
      const res = await Image.uploadImage(formDataImg)

      if (res?.data?.url) {
        setFormData(prev => ({ ...prev, image: res.data.url }))
        setFileName(file.name)
        toast.success('Image uploaded successfully')
      } else {
        toast.error('Image URL not received from server')
      }
    } catch (error) {
      console.error('Image upload error:', error)
      toast.error('Image upload failed')
    } finally {
      setImageUploading(false)
    }
  }

  const handleReset = () => {
    if (utsavPackageEdit) {
      const voucherValue =
        typeof utsavPackageEdit.chooseVoucherType === 'object'
          ? utsavPackageEdit.chooseVoucherType._id
          : utsavPackageEdit.chooseVoucherType

      setFormData({
        chooseVoucherType: voucherValue || '',
        price: utsavPackageEdit.price || '',
        packageId: utsavPackageEdit.packageId || '',
        image: utsavPackageEdit.image || '',
        status: utsavPackageEdit.status || 'ACTIVE',
        title: utsavPackageEdit.title || ''
      })
      setFileName(utsavPackageEdit.image ? 'Current image' : '')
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
                label='Name'
                value={formData.title}
                onChange={e => handleInputChange('title', e.target.value)}
                placeholder='Enter title'
              />
            </Grid>

            {/* <Grid item xs={12} md={6}>
              <CustomTextField
                select
                fullWidth
                label='Voucher Type'
                value={formData.chooseVoucherType}
                onChange={e => handleInputChange('chooseVoucherType', e.target.value)}
              >
                {voucherTypes.map(voucher => (
                  <MenuItem key={voucher._id} value={voucher._id}>
                    {voucher.voucherType}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid> */}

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
                <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
              </CustomTextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <input type='file' accept='image/*' onChange={handleImageUpload} style={{ marginBottom: '8px' }} />
              {fileName && (
                <Typography variant='body2' sx={{ mb: 1 }}>
                  {imageUploading ? 'Uploading...' : `Selected: ${fileName}`}
                </Typography>
              )}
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
                <Button type='submit' variant='contained' color='primary' disabled={imageUploading}>
                  {imageUploading ? 'Updating...' : 'Update'}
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
