'use client'

import React, { useEffect, useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { ArrowLeft } from 'lucide-react'
import { Button, Card, MenuItem, Grid, Typography, Box, CircularProgress, Tooltip, IconButton } from '@mui/material'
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
    voucherType: '',
    noOfRedeemLimit: '',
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
    watch,
    formState: { errors, isValid }
  } = useForm({ mode: 'onChange' })

  const [isEditMode, setIsEditMode] = useState(false)
  const [originalImage, setOriginalImage] = useState('')

  const noOfRedeemLimitValue = watch('noOfRedeemLimit') || 'Not specified'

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

  useEffect(() => {
    if (data && data._id) {
      setIsEditMode(true)
      const updatedForm = {
        title: data.title || '',
        voucherType: data.voucherType || '',
        noOfRedeemLimit: data.noOfRedeemLimit || '',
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
    }
  }, [data, setValue])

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
      } else {
        throw new Error('Image upload failed')
      }
    } catch {
      toast.error('Failed to upload image')
      setFormData(prev => ({ ...prev, image: '' }))
      setFileName('')
    } finally {
      setImageLoader(false)
    }
  }

  const onSubmit = async data => {
    if (!data.title?.trim() || !data.packageId?.trim() || !data.voucherType?.trim() || !data.price || !data.status) {
      toast.error('Please fill in all required fields')
      return
    }
    if (!formData.image) {
      toast.error('Package image is required')
      return
    }

    const titleExists = existingPackages.some(pkg => pkg.title?.toLowerCase() === data.title.trim().toLowerCase())
    if (!isEditMode && titleExists) {
      toast.error('This title already exists')
      return
    }

    const submitData = new FormData()
    submitData.append('title', data.title)
    submitData.append('chooseVoucherType', data.voucherType)
    submitData.append('noOfRedeemLimit', data.noOfRedeemLimit)
    submitData.append('price', data.price)
    submitData.append('packageId', data.packageId)
    submitData.append('packageValiditydays', data.packageValiditydays)
    submitData.append('status', (data.status || 'INACTIVE').toUpperCase())
    submitData.append('image', formData.image)

    try {
      const result = isEditMode
        ? await createPackageService.updatePackage(data._id, submitData)
        : await createPackageService.createPackage(submitData)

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
            <Grid item xs={12} md={6}>
              <CustomTextField
                label='Title '
                fullWidth
                {...register('title', { required: 'Title is required' })}
                error={!!errors.title}
                helperText={errors.title?.message}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <CustomTextField
                label='Package ID '
                fullWidth
                {...register('packageId', { required: 'Package ID is required' })}
                error={!!errors.packageId}
                helperText={errors.packageId?.message}
              />
            </Grid>

            <Grid item xs={12} md={6} sx={{ position: 'relative' }}>
              <CustomTextField
                select
                label='Voucher Type'
                fullWidth
                {...register('voucherType', { required: 'Voucher Type is required' })}
                error={!!errors.voucherType}
                helperText={errors.voucherType?.message}
              >
                {voucherTypes.map(item => (
                  <MenuItem key={item?._id} value={item.voucherType}>
                    {item.voucherType}
                  </MenuItem>
                ))}
              </CustomTextField>

              <IconButton
                size='small'
                sx={{
                  position: 'absolute',
                  top: 1,
                  right: 8,
                  '& i': { fontSize: '20px' }
                }}
              >
                <i className='tabler-plus' />
              </IconButton>
            </Grid>

            <Grid item xs={12} md={6} sx={{ position: 'relative' }}>
              <CustomTextField
                label='Utsav Package Redeem Limit'
                type='number'
                fullWidth
                {...register('noOfRedeemLimit')}
              />

              <Tooltip title={`Redeem Limit: ${noOfRedeemLimitValue}`} arrow>
                <IconButton
                  size='small'
                  variant='contained'
                  sx={{
                    position: 'absolute',
                    top: 1,
                    right: 20,
                    '& i': { fontSize: '20px' }
                  }}
                >
                  <i className='tabler-plus' />
                </IconButton>
                <IconButton
                  size='small'
                  sx={{
                    position: 'absolute',
                    top: 1,
                    right: 1,

                    '& i': { fontSize: '20px' }
                  }}
                >
                  <i className='tabler-info-circle' />
                </IconButton>
              </Tooltip>
            </Grid>

            <Grid item xs={12} md={6}>
              <CustomTextField
                label='Price '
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
                label='Status '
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

            <Grid item xs={12} md={6}>
              <Typography variant='subtitle1' mb={1}>
                Package Image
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
