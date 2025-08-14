'use client'

import React, { useEffect, useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { ArrowLeft, Plus } from 'lucide-react'
import { Button, Card, MenuItem, Grid, Typography, Box, CircularProgress } from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import createPackageService from '@/services/utsav-packages/utsavPackageService'
import Image from '@/services/imageService'
import vocherType from '@/services/utsav-packages/voucherTypeService'

const AddNewPackageForm = ({ data }) => {
  const router = useRouter()
  const fileInputRef = useRef(null)

  const [fileName, setFileName] = useState('')
  const [imageLoader, setImageLoader] = useState(false)
  const [voucherTypes, setVoucherTypes] = useState([])
  const [existingPackages, setExistingPackages] = useState([])

  const [formData, setFormData] = useState({
    title: '',
    price: '',
    packageId: '',
    packageValiditydays: '',
    image: '',
    status: 'INACTIVE'
  })

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid }
  } = useForm({ mode: 'onChange' })
  const [isEditMode, setIsEditMode] = useState(false)
  const [originalImage, setOriginalImage] = useState('')

  // Dynamic fields state
  const [voucherRows, setVoucherRows] = useState([{ id: Date.now(), value: '' }])
  const [redeemRows, setRedeemRows] = useState([{ id: Date.now(), value: '' }])

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [voucherRes, packageRes] = await Promise.all([vocherType.getVocher(), createPackageService.getPackage()])
        setVoucherTypes(voucherRes?.data || [])
        setExistingPackages(packageRes?.data || [])
      } catch {
        toast.error('Failed to load data')
      }
    }
    fetchData()
  }, [])

  // Prepopulate edit mode
  useEffect(() => {
    if (data && data._id) {
      setIsEditMode(true)
      const updatedForm = {
        title: data.title || '',
        price: data.price || '',
        packageId: data.packageId || '',
        packageValiditydays: data.packageValiditydays || '',
        image: data.image || '',
        status: (data.status || 'INACTIVE').toUpperCase()
      }

      setFormData(updatedForm)
      setOriginalImage(data.image || '')
      setFileName(data.image ? 'Current image' : '')

      Object.keys(updatedForm).forEach(key => {
        if (key !== 'image') setValue(key, updatedForm[key])
      })

      // Prepopulate dynamic rows
      if (data.voucherType) setVoucherRows([{ id: Date.now(), value: data.voucherType }])
      if (data.noOfRedeemLimit) setRedeemRows([{ id: Date.now(), value: data.noOfRedeemLimit.toString() }])
    }
  }, [data, setValue])

  // File upload
  const handleFileUpload = async e => {
    try {
      setImageLoader(true)
      const selectedFile = e.target.files?.[0]
      if (!selectedFile) return

      const uploadData = new FormData()
      uploadData.append('image', selectedFile)
      const response = await Image.uploadImage(uploadData)

      if (response?.data?.url) {
        setFormData(prev => ({ ...prev, image: response.data.url }))
        setFileName(selectedFile.name)
      } else throw new Error('Upload failed')
    } catch {
      toast.error('Failed to upload image')
      setFormData(prev => ({ ...prev, image: '' }))
      setFileName('')
    } finally {
      setImageLoader(false)
    }
  }

  const onSubmit = async data => {
    const voucherValues = voucherRows.map(r => r.value).filter(Boolean)
    const redeemValues = redeemRows.map(r => r.value).filter(Boolean)

    if (voucherValues.length === 0) return toast.error('Please add at least one voucher type')
    if (!data.title?.trim() || !data.packageId?.trim() || !data.price || !data.status)
      return toast.error('Please fill in all required fields')
    if (!formData.image) return toast.error('Package image is required')

    if (!isEditMode && existingPackages.some(pkg => pkg.title?.toLowerCase() === data.title.trim().toLowerCase()))
      return toast.error('This title already exists')

    const submitData = new FormData()
    submitData.append('title', data.title)
    submitData.append('price', data.price)
    submitData.append('packageId', data.packageId)
    submitData.append('packageValiditydays', data.packageValiditydays)
    submitData.append('status', data.status.toUpperCase())
    submitData.append('image', formData.image)
    submitData.append('voucherTypes', JSON.stringify(voucherValues))
    submitData.append('redeemLimits', JSON.stringify(redeemValues))

    try {
      await (isEditMode
        ? createPackageService.updatePackage(data._id, submitData)
        : createPackageService.createPackage(submitData))
      toast.success(isEditMode ? 'Package updated successfully' : 'Package created successfully')
      router.push('/en/apps/utsav-package/utsav-packages')
    } catch {
      toast.error(isEditMode ? 'Failed to update package' : 'Failed to create package')
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ p: 4, mx: 'auto' }}>
        <Box display='flex' justifyContent='space-between' alignItems='center' mb={3}>
          <Typography variant='h4'>Add New Package</Typography>
          <Button
            onClick={() => router.push('/en/apps/utsav-package/utsav-packages')}
            variant='outlined'
            startIcon={<ArrowLeft />}
          >
            Back
          </Button>
        </Box>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            {/* Title & Package ID */}
            <Grid item xs={12} md={6}>
              <CustomTextField
                label='Title *'
                fullWidth
                {...register('title', { required: 'Title is required' })}
                error={!!errors.title}
                helperText={errors.title?.message}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <CustomTextField
                label='Package ID *'
                fullWidth
                {...register('packageId', { required: 'Package ID is required' })}
                error={!!errors.packageId}
                helperText={errors.packageId?.message}
              />
            </Grid>

            {/* Voucher Type & Redeem Limit Rows */}
            <Grid item xs={12} container spacing={2}>
              <Grid item xs={12} md={6}>
                {voucherRows.map(row => (
                  <Box key={row.id} display='flex' mb={1} alignItems='center'>
                    <CustomTextField
                      select
                      label='Voucher Type'
                      fullWidth
                      value={row.value}
                      onChange={e =>
                        setVoucherRows(prev => prev.map(r => (r.id === row.id ? { ...r, value: e.target.value } : r)))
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
              {/* Redeem Limit */}
              <Grid item xs={12} md={6}>
                {redeemRows.map(row => (
                  <Box key={row.id} display='flex' mb={1} alignItems='center'>
                    <CustomTextField
                      label='Redeem Limit'
                      type='number'
                      fullWidth
                      value={row.value}
                      onChange={e =>
                        setRedeemRows(prev => prev.map(r => (r.id === row.id ? { ...r, value: e.target.value } : r)))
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

            {/* Price, Validity, Status */}
            <Grid item xs={12} md={6}>
              <CustomTextField
                label='Price *'
                type='number'
                fullWidth
                {...register('price', { required: 'Price is required' })}
                error={!!errors.price}
                helperText={errors.price?.message}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <CustomTextField label='Validity (Days)' type='number' fullWidth {...register('packageValiditydays')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <CustomTextField
                select
                label='Status *'
                fullWidth
                defaultValue='INACTIVE'
                {...register('status', { required: 'Status is required' })}
                error={!!errors.status}
                helperText={errors.status?.message}
              >
                <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
              </CustomTextField>
            </Grid>

            {/* Image Upload */}
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle1' mb={1}>
                Package Image *
              </Typography>
              {formData.image && (
                <Box mb={2} textAlign='center'>
                  <img
                    src={formData.image || originalImage}
                    alt='Package'
                    style={{ maxWidth: '100%', height: 180, borderRadius: 8, border: '1px solid #ccc' }}
                  />
                </Box>
              )}
              <input
                ref={fileInputRef}
                type='file'
                accept='image/*'
                onChange={handleFileUpload}
                disabled={imageLoader}
                style={{ width: '100%' }}
              />
              {fileName && (
                <Typography variant='body2' mt={1}>
                  {fileName}
                </Typography>
              )}
              {imageLoader && <CircularProgress size={20} sx={{ mt: 1 }} />}
            </Grid>

            <Grid item xs={12} textAlign='right'>
              <Button variant='contained' type='submit' disabled={!isValid || imageLoader}>
                {imageLoader ? 'Processing...' : isEditMode ? 'Update Package' : 'Create Package'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Card>
    </Box>
  )
}

export default AddNewPackageForm
