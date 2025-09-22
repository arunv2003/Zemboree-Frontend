'use client'

import { useState, useEffect, useRef } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Button,
  Box,
  Grid,
  MenuItem,
  Typography,
  CircularProgress,
  IconButton
} from '@mui/material'
import CustomTextField from '@core/components/mui/TextField'
import { toast } from 'react-toastify'
import Image from '@/services/imageService'
import voucherRoute from '@/services/utsav/voucher'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import { Plus, X } from 'lucide-react'

const EditUtsavPackageForm = ({ utsavPackageEdit, setselectedUtsavPackage, getPackage, onSuccess }) => {
  const fileInputRef = useRef(null)

  const [voucherTypes, setVoucherTypes] = useState([])
  const [fileName, setFileName] = useState('')
  const [imageLoader, setImageLoader] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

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

  const getAvailableVouchersForRow = (currentRowId) => {
    const selectedVoucherIds = voucherRows
      .filter(row => row.id !== currentRowId && row.value) 
      .map(row => row.value)
    
    return voucherTypes.filter(voucher => !selectedVoucherIds.includes(voucher._id))
  }

  // Fetch voucher types
  useEffect(() => {
    const fetchVouchers = async () => {
      try {
        setIsLoading(true)
        const res = await voucherRoute.getVoucher()
       
        let vouchers = []
        if (Array.isArray(res)) {
          vouchers = res
        } else if (res?.data && Array.isArray(res.data)) {
          vouchers = res.data
        } else if (res?.vouchers && Array.isArray(res.vouchers)) {
          vouchers = res.vouchers
        } else {
          console.warn('Unexpected voucher response structure:', res)
          vouchers = []
        }

        // ✅ सिर्फ ACTIVE vouchers रखो
        const activeVouchers = vouchers
          .filter(v => v.status === 'ACTIVE')
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

        setVoucherTypes(activeVouchers)
      } catch (error) {
        console.error('Failed to fetch vouchers:', error)
        toast.error('Failed to load voucher types')
        setVoucherTypes([])
      } finally {
        setIsLoading(false)
      }
    }
    fetchVouchers()
  }, [])

  useEffect(() => {
    if (utsavPackageEdit && voucherTypes.length > 0) {
      setFormData({
        title: utsavPackageEdit.title || '',
        packageId: utsavPackageEdit.packageId || '',
        price: utsavPackageEdit.price || '',
        packageValiditydays: utsavPackageEdit.packageValiditydays || '',
        status: utsavPackageEdit.status || 'ACTIVE',
        image: utsavPackageEdit.image || ''
      })
      setFileName(utsavPackageEdit.image ? 'Current image' : '')

      if (Array.isArray(utsavPackageEdit.chooseVoucherType) && utsavPackageEdit.chooseVoucherType.length > 0) {
        const voucherRows = utsavPackageEdit.chooseVoucherType.map((voucherId, index) => ({
          id: Date.now() + index,
          value: voucherId
        }))
        setVoucherRows(voucherRows)
      }

      if (Array.isArray(utsavPackageEdit.noOfRedeemLimit) && utsavPackageEdit.noOfRedeemLimit.length > 0) {
        const redeemRows = utsavPackageEdit.noOfRedeemLimit.map((limit, index) => ({
          id: Date.now() + index,
          value: limit.toString()
        }))
        setRedeemRows(redeemRows)
      }
    }
  }, [utsavPackageEdit, voucherTypes])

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

  const removeRow = rowId => {
    if (voucherRows.length > 1) {
      setVoucherRows(prev => prev.filter(row => row.id !== rowId))
      setRedeemRows(prev => prev.filter(row => row.id !== rowId))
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
        {isLoading && (
          <Box display="flex" justifyContent="center" mb={2}>
            <CircularProgress size={24} />
            <Typography variant="body2" ml={1}>Loading voucher types...</Typography>
          </Box>
        )}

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

            <Grid item xs={12} container spacing={2}>
              <Grid item xs={12} md={6}>
                {voucherRows.map((row, index) => {
                  const availableVouchers = getAvailableVouchersForRow(row.id)
                  return (
                    <Box key={row.id} display='flex' mb={1} alignItems='center'>
                      <CustomTextField
                        select
                        label={`Voucher Type ${index + 1}`}
                        fullWidth
                        value={row.value}
                        onChange={e =>
                          setVoucherRows(prev =>
                            prev.map(r => (r.id === row.id ? { ...r, value: e.target.value } : r))
                          )
                        }
                        disabled={isLoading || voucherTypes.length === 0}
                      >
                        {availableVouchers.length === 0 ? (
                          <MenuItem disabled value="">
                            {voucherTypes.length === 0 ? 'No voucher types available' : 'All voucher types selected'}
                          </MenuItem>
                        ) : (
                          availableVouchers.map(v => (
                            <MenuItem key={v._id} value={v._id}>
                              {v.vouchertype}
                            </MenuItem>
                          ))
                        )}

                        {row.value && !availableVouchers.find(v => v._id === row.value) && (
                          <MenuItem key={row.value} value={row.value}>
                            {voucherTypes.find(v => v._id === row.value)?.vouchertype || 'Selected Voucher'}
                          </MenuItem>
                        )}
                      </CustomTextField>
                    </Box>
                  )
                })}
              </Grid>

              <Grid item xs={12} md={6}>
                {redeemRows.map((row, index) => (
                  <Box key={row.id} display='flex' mb={1} alignItems='center' gap={1}>
                    <CustomTextField
                      label={`Redeem Limit ${index + 1}`}
                      type='number'
                      fullWidth
                      value={row.value}
                      onChange={e =>
                        setRedeemRows(prev =>
                          prev.map(r => (r.id === row.id ? { ...r, value: e.target.value } : r))
                        )
                      }
                    />
                    {redeemRows.length > 1 && (
                      <IconButton
                        onClick={() => removeRow(row.id)}
                        size="small"
                        color="error"
                        sx={{ ml: 1 }}
                      >
                        <X size={18} />
                      </IconButton>
                    )}
                  </Box>
                ))}
              </Grid>

              <Grid item xs={12}>
                <Box display='flex' justifyContent='flex-end'>
                  <Button
                    startIcon={<Plus />}
                    size='small'
                    disabled={
                      isLoading ||
                      voucherRows.some(r => !r.value) ||
                      voucherRows.length >= voucherTypes.length ||
                      voucherTypes.length === 0
                    }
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
              <Typography variant='subtitle1' mb={1}>
                Package Image *
              </Typography>
              {formData.image && (
                <Box mb={2} textAlign='center'>
                  <img
                    src={formData.image}
                    alt='Package Preview'
                    style={{
                      maxWidth: '100%',
                      height: 120,
                      objectFit: 'cover',
                      borderRadius: 8,
                      border: '1px solid #ccc'
                    }}
                  />
                </Box>
              )}
              <input
                type='file'
                ref={fileInputRef}
                accept='image/*'
                onChange={handleImageUpload}
                disabled={imageLoader}
                style={{ width: '100%' }}
              />
              {fileName && (
                <Typography variant='body2' sx={{ mt: 1 }}>
                  {imageLoader ? 'Uploading...' : `Selected: ${fileName}`}
                </Typography>
              )}
              {imageLoader && <CircularProgress size={20} sx={{ mt: 1 }} />}
            </Grid>

            <Grid item xs={12}>
              <Box display='flex' justifyContent='flex-end' gap={2}>
                <Button variant='contained' color='primary' type='submit' disabled={imageLoader || isLoading}>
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
