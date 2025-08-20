'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardHeader, CardContent, Button, Box, Grid, MenuItem, Typography, CircularProgress } from '@mui/material'
import CustomTextField from '@core/components/mui/TextField'
import { toast } from 'react-toastify'
import Image from '@/services/imageService'
import voucherTypeService from '@/services/utsav-packages/voucherTypeService'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import { Plus } from 'lucide-react'

const EditUtsavPackageForm = ({ utsavPackageEdit, setselectedUtsavPackage, getPackage, onSuccess }) => {
  const fileInputRef = useRef(null)

  const [voucherTypes, setVoucherTypes] = useState([])
  const [fileName, setFileName] = useState('')
  const [imageLoader, setImageLoader] = useState(false)

  const [voucherRows, setVoucherRows] = useState([{ id: Date.now(), value: '' }])
  const [redeemRows, setRedeemRows] = useState([{ id: Date.now(), value: '' }])

  const [formData, setFormData] = useState({
    title: '',
    packageId: '',
    price: '',
    packageValiditydays: '',
    status: 'ACTIVE',
    image: ''
  })

  // Fetch voucher types
  useEffect(() => {
    const fetchVouchers = async () => {
      try {
        const res = await voucherTypeService.getVocher()
        const vouchers = Array.isArray(res) ? res : res?.data || []
        setVoucherTypes(vouchers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
      } catch {
        toast.error('Failed to load voucher types')
      }
    }
    fetchVouchers()
  }, [])

  // Populate form in edit mode
  useEffect(() => {
    if (utsavPackageEdit) {
      setFormData({
        title: utsavPackageEdit.title || '',
        packageId: utsavPackageEdit.packageId || '',
        price: utsavPackageEdit.price || '',
        packageValiditydays: utsavPackageEdit.packageValiditydays || '',
        status: utsavPackageEdit.status || 'ACTIVE',
        image: utsavPackageEdit.image || ''
      })
      setFileName(utsavPackageEdit.image ? 'Current image' : '')

      // Prepopulate dynamic fields
      if (Array.isArray(utsavPackageEdit.chooseVoucherType)) {
        setVoucherRows(utsavPackageEdit.chooseVoucherType.map((v, i) => ({
          id: Date.now() + i,
          value: v
        })))
      } else if (utsavPackageEdit.chooseVoucherType) {
        setVoucherRows([{ id: Date.now(), value: utsavPackageEdit.chooseVoucherType }])
      }

      if (Array.isArray(utsavPackageEdit.noOfRedeemLimit)) {
        setRedeemRows(utsavPackageEdit.noOfRedeemLimit.map((r, i) => ({
          id: Date.now() + i,
          value: r.toString()
        })))
      } else if (utsavPackageEdit.noOfRedeemLimit) {
        setRedeemRows([{ id: Date.now(), value: utsavPackageEdit.noOfRedeemLimit.toString() }])
      }
    }
  }, [utsavPackageEdit])

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = async e => {
    try {
      setImageLoader(true)
      const file = e.target.files?.[0]
      if (!file) return

      const formDataImg = new FormData()
      formDataImg.append('image', file)
      const res = await Image.uploadImage(formDataImg)

      if (res?.data?.url) {
        setFormData(prev => ({ ...prev, image: res.data.url }))
        setFileName(file.name)
        toast.success('Image uploaded successfully')
      } else {
        toast.error('Image URL not received from server')
      }
    } catch {
      toast.error('Image upload failed')
    } finally {
      setImageLoader(false)
    }
  }

  const handleSubmit = async e => {
    e.preventDefault()

    const voucherValues = voucherRows.map(r => r.value).filter(Boolean)
    const redeemValues = redeemRows.map(r => r.value).filter(Boolean)

    if (!formData.title.trim() || !formData.packageId.trim() || !formData.price || !formData.status) {
      toast.error('Please fill all required fields')
      return
    }
    if (!formData.image) {
      toast.error('Package image is required')
      return
    }
    if (voucherValues.length === 0) {
      toast.error('Please select at least one voucher type')
      return
    }

    const updatedData = {
      ...formData,
      chooseVoucherType: voucherValues,
      noOfRedeemLimit: redeemValues,
      price: Number(formData.price)
    }

    try {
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
      toast.error(error?.response?.data?.message || 'Update failed')
    }
  }

  return (
    <Card>
      <CardHeader title='Edit Utsav Package' />
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <CustomTextField
                fullWidth
                label='Name *'
                value={formData.title}
                onChange={e => handleInputChange('title', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <CustomTextField
                fullWidth
                label='Package ID *'
                value={formData.packageId}
                onChange={e => handleInputChange('packageId', e.target.value)}
              />
            </Grid>

            {/* Voucher Type & Redeem Limit */}
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={12} md={6}>
                {voucherRows.map(row => (
                  <Box key={row.id} display='flex' mb={1}>
                    <CustomTextField
                      select
                      label='Voucher Type'
                      fullWidth
                      value={row.value}
                      onChange={e =>
                        setVoucherRows(prev => prev.map(r => r.id === row.id ? { ...r, value: e.target.value } : r))
                      }
                    >
                      {voucherTypes
                        .filter(v => !voucherRows.some(r => r.value === v.voucherType && r.id !== row.id))
                        .map(v => (
                          <MenuItem key={v._id} value={v.voucherType}>
                            {v.voucherType}
                          </MenuItem>
                        ))}
                    </CustomTextField>
                  </Box>
                ))}
              </Grid>
              <Grid item xs={12} md={6}>
                {redeemRows.map(row => (
                  <Box key={row.id} display='flex' mb={1}>
                    <CustomTextField
                      label='Redeem Limit'
                      type='number'
                      fullWidth
                      value={row.value}
                      onChange={e =>
                        setRedeemRows(prev => prev.map(r => r.id === row.id ? { ...r, value: e.target.value } : r))
                      }
                    />
                  </Box>
                ))}
              </Grid>
                    <Grid item xs={12}>
              <Box display='flex' justifyContent='flex-end'>
                <Button
                  startIcon={<Plus />}
                  size='small'
                  disabled={voucherRows.some(r => !r.value)}  
                  onClick={() => {
                    const newId = Date.now()
                    setVoucherRows(prev => [...prev, { id: newId, value: '' }])
                    setRedeemRows(prev => [...prev, { id: newId, value: '' }])
                  }}
                >
                  Add Row
                </Button>
              </Box>
            </Grid>
            </Grid>

            <Grid item xs={12} md={6}>
              <CustomTextField
                fullWidth
                label='Price *'
                type='number'
                value={formData.price}
                onChange={e => handleInputChange('price', e.target.value)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <CustomTextField
                fullWidth
                label='Validity (Days)'
                type='number'
                value={formData.packageValiditydays}
                onChange={e => handleInputChange('packageValiditydays', e.target.value)}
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

            {/* Image */}
            <Grid item xs={12} md={6}>
              <input type='file' ref={fileInputRef} accept='image/*' onChange={handleImageUpload} disabled={imageLoader} />
              {fileName && (
                <Typography variant='body2' sx={{ mt: 1 }}>
                  {imageLoader ? 'Uploading...' : `Selected: ${fileName}`}
                </Typography>
              )}
              {formData.image && (
                <Box mt={1}>
                  <Typography variant='body2'>Preview:</Typography>
                  <img
                    src={formData.image}
                    alt='Preview'
                    style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 8 }}
                  />
                </Box>
              )}
              {imageLoader && <CircularProgress size={20} sx={{ mt: 1 }} />}
            </Grid>

            <Grid item xs={12}>
              <Box display='flex' justifyContent='flex-end' gap={2}>
                <Button variant='contained' color='primary' type='submit' disabled={imageLoader}>
                  {imageLoader ? 'Updating...' : 'Update Package'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  )
}

export default EditUtsavPackageForm
