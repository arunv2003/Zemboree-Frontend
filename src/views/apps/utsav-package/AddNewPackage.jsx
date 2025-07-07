'use client'

import React, { useEffect, useState, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { ArrowLeft } from 'lucide-react'
import { Button, Card, MenuItem } from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import createPackageService from '@/services/utsav-packages/utsavPackageService'
import Image from '@/services/imageService'
import vocherType from '@/services/utsav-packages/voucherTypeService'

const AddNewPackageForm = ({ data }) => {
  const router = useRouter()

  const [file, setFile] = useState(null)
  const [fileName, setFileName] = useState('')
  const [isEditMode, setIsEditMode] = useState(false)
  const [originalImage, setOriginalImage] = useState('')
  const [imageLoader, setImageLoader] = useState(false)
  const [voucherTypes, setVoucherTypes] = useState([])

  const fileInputRef = useRef(null)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid }
  } = useForm({ mode: 'onChange' })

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

  useEffect(() => {
    const fetchVoucherTypes = async () => {
      try {
        const types = await vocherType.getVocher()
        setVoucherTypes(types?.data || [])
      } catch (error) {
        toast.error('Failed to load voucher types')
      }
    }

    fetchVoucherTypes()
  }, [])

  useEffect(() => {
    if (data && data._id) {
      setIsEditMode(true)
      const updatedFormData = {
        title: data.title || '',
        voucherType: data.voucherType || '',
        noOfRedeemLimit: data.noOfRedeemLimit || '',
        price: data.price || '',
        packageId: data.packageId || '',
        packageValiditydays: data.packageValiditydays || '',
        image: data.image || '',
        status: data.status || 'INACTIVE'
      }

      setFormData(updatedFormData)
      setOriginalImage(data.image || '')
      setFileName(data.image ? 'Current image' : '')

      Object.keys(updatedFormData).forEach(key => {
        if (key !== 'image') {
          setValue(key, updatedFormData[key])
        }
      })
    } else {
      setIsEditMode(false)
      setFormData({
        title: '',
        voucherType: '',
        noOfRedeemLimit: '',
        price: '',
        packageId: '',
        packageValiditydays: '',
        image: '',
        status: 'INACTIVE'
      })
      setFileName('')
      setFile(null)
      if (fileInputRef.current) fileInputRef.current.value = null
    }
  }, [data, setValue])

  const handleFileUpload = async e => {
    try {
      setImageLoader(true)
      const selectedFile = e.target.files?.[0]
      if (!selectedFile) {
        setFile(null)
        setFileName('')
        setFormData(prev => ({ ...prev, image: '' }))
        return
      }

      const formDataForUpload = new FormData()
      formDataForUpload.append('image', selectedFile)

      const imageUrls = await Image.uploadImage(formDataForUpload)

      if (imageUrls?.data?.url) {
        setFileName(selectedFile.name)
        setFile(selectedFile)
        setFormData(prev => ({
          ...prev,
          image: imageUrls.data.url
        }))
      } else {
        throw new Error('Image URL not received')
      }
    } catch (error) {
      toast.error('Error uploading image')
      setFile(null)
      setFileName('')
      setFormData(prev => ({ ...prev, image: '' }))
    } finally {
      setImageLoader(false)
    }
  }

  const onSubmit = async data => {
    if (!data.title?.trim()) {
      toast.error('Title is required')
      return
    }
    if (!data.packageId?.trim()) {
      toast.error('Package ID is required')
      return
    }
    if (!data.voucherType?.trim()) {
      toast.error('Voucher Type is required')
      return
    }
    if (!data.price || Number(data.price) <= 0) {
      toast.error('Valid Price is required')
      return
    }
    if (!data.status?.trim()) {
      toast.error('Status is required')
      return
    }
    if (!formData.image) {
      toast.error('Package image is required')
      return
    }

    try {
      const existingPackagesResponse = await createPackageService.getPackage()
      const existingPackages = existingPackagesResponse?.data || []

      if (!isEditMode) {
        const isDuplicate = existingPackages.some(pkg => pkg.chooseVoucherType === data.voucherType)
        if (isDuplicate) {
          toast.error('This voucher type already exists. Please choose a different one.')
          return
        }
      }

      const submitFormData = new FormData()
      submitFormData.append('title', data.title)
      submitFormData.append('chooseVoucherType', data.voucherType)
      submitFormData.append('noOfRedeemLimit', data.noOfRedeemLimit)
      submitFormData.append('price', data.price)
      submitFormData.append('packageId', data.packageId)
      submitFormData.append('packageValiditydays', data.packageValiditydays)
      submitFormData.append('status', data.status)
      submitFormData.append('image', formData.image)

      const res = isEditMode
        ? await createPackageService.updatePackage(data._id, submitFormData)
        : await createPackageService.createPackage(submitFormData)

      toast.success(isEditMode ? 'Package updated successfully' : 'Package created successfully')
      router.push('/en/apps/utsav-package/utsav-packages')
    } catch (error) {
      toast.error(isEditMode ? 'Failed to update package' : 'Failed to create package')
    }
  }

  return (
    <div className='min-h-screen'>
      <div className='border-b px-6 py-4'>
        <div className='flex items-center justify-between'>
          <h1 className='text-xl font-medium'>{isEditMode ? 'Edit Package' : 'Add New Package'}</h1>
          <Button
            onClick={() => router.push('/en/apps/utsav-package/utsav-packages')}
            className='flex items-center gap-2 px-4 py-2'
            variant='outlined'
          >
            <ArrowLeft className='w-4 h-4' />
            Back
          </Button>
        </div>
      </div>

      <div className='p-6'>
        <form onSubmit={handleSubmit(onSubmit)} className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
            <div className='lg:col-span-1'>
              <Card className='p-6 shadow-sm'>
                <div className='flex flex-col items-center space-y-4'>
                  <h3 className='text-lg font-medium'>Package Image</h3>
                  {(formData.image || originalImage) && (
                    <div className='w-full max-w-xs'>
                      <img
                        src={formData.image || originalImage}
                        alt='Package preview'
                        className='w-full h-48 object-cover rounded-lg border'
                      />
                    </div>
                  )}
                  <div className='w-full'>
                    <input
                      ref={fileInputRef}
                      type='file'
                      accept='image/*'
                      onChange={handleFileUpload}
                      className='w-full p-2 border rounded-md'
                      disabled={imageLoader}
                    />
                    {fileName && <p className='text-sm text-gray-600 mt-2'>{fileName}</p>}
                    {imageLoader && <p className='text-sm text-blue-600 mt-2'>Uploading image...</p>}
                  </div>
                </div>
              </Card>
            </div>

            <div className='lg:col-span-2'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                <CustomTextField
                  width='full'
                  label='Title'
                  required
                  {...register('title', { required: 'Title is required' })}
                  error={!!errors.title}
                  helperText={errors.title?.message}
                />

                <CustomTextField
                  width='full'
                  label='Package ID'
                  required
                  {...register('packageId', { required: 'Package ID is required' })}
                  error={!!errors.packageId}
                  helperText={errors.packageId?.message}
                />

                <CustomTextField
                  select
                  label='Choose Voucher Type'
                  required
                  {...register('voucherType', { required: 'Voucher Type is required' })}
                  error={!!errors.voucherType}
                  helperText={errors.voucherType?.message}
                >
                  {voucherTypes.map(item => (
                    <MenuItem key={item?._id} value={item.voucherType}>
                      {item?.voucherType}
                    </MenuItem>
                  ))}
                </CustomTextField>

                <CustomTextField label='No. of Redeem Limit' type='number' {...register('noOfRedeemLimit')} />

                <CustomTextField
                  label='Price'
                  type='number'
                  required
                  suffix='₹'
                  {...register('price', { required: 'Price is required' })}
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />

                <CustomTextField label='Package Validity (Days)' type='number' {...register('packageValiditydays')} />

                <CustomTextField
                  select
                  width='full'
                  label='Status'
                  defaultValue='INACTIVE'
                  {...register('status', { required: 'Status is required' })}
                  error={!!errors.status}
                  helperText={errors.status?.message}
                >
                  <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                  <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
                </CustomTextField>
              </div>
            </div>
          </div>

          <div className='mt-8 flex justify-end'>
            <Button variant='contained' type='submit' disabled={!isValid || imageLoader}>
              {imageLoader ? 'Processing...' : isEditMode ? 'Update Package' : 'Create Package'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddNewPackageForm;
