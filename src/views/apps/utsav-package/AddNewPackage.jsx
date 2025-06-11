'use client'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Button, Card, MenuItem, Typography } from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import FileUploaderMultiple from '../Blogs/add-blog/image'

const AddNewPackageForm = () => {
    const router = useRouter()
    const [files, setFiles] = useState([])

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
        reset
    } = useForm({
        mode: 'onChange'
    })

    const handleBack = () => {
        router.push(`/en/apps/utsav-package/utsav-packages`)
    }

    const onSubmit = async data => {
        const formData = new FormData()

        if (files.length) {
            formData.append('image', files[0]?.file)
        }

        Object.entries(data).forEach(([key, value]) => {
            formData.append(key, value)
        })

        try {
            console.log('Form Submitted:', data)
            // Replace with API call
            // await axios.post('/api/packages', formData)

            reset()
            setFiles([])
        } catch (error) {
            console.error('Submit error:', error)
        }
    }

    return (
        <div className='min-h-screen '>
            {/* Header */}
            <div className='bg-white border-b px-6 py-4'>
                <div className='flex items-center justify-between'>
                    <h1 className='text-xl font-medium text-gray-900'>Add New Package</h1>
                    <Button
                        onClick={handleBack}
                        className='flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-md hover:bg-gray-50'
                    >
                        <ArrowLeft className='w-4 h-4' />
                        Back
                    </Button>
                </div>
            </div>

            {/* Form Content */}
            <div className='p-6'>
                <form onSubmit={handleSubmit(onSubmit)} className='max-w-6xl mx-auto'>
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                        {/* Left Column - Image Upload */}
                        <div className='lg:col-span-1'>
                            <Card className='p-6  shadow-sm'>
                                <div className='flex flex-col items-center'>
                                    <FileUploaderMultiple
                                        files={files}
                                        setFiles={setFiles}
                                        maxFiles={1}
                                        maxSize={5} // Max size in MB
                                    />
                                    <Typography variant='body2' className='mt-4 text-gray-600 text-center'>

                                    </Typography>
                                </div>
                            </Card>
                        </div>

                        {/* Right Column - Form Fields */}
                        <div className='lg:col-span-2'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                {/* Title */}
                                <CustomTextField
                                    width='full'
                                    label='Title'
                                    required
                                    {...register('title', { required: 'Title is required' })}
                                    error={!!errors.title}
                                    helperText={errors.title?.message}
                                />

                                {/* Package ID */}

                                <CustomTextField width='full' label='Package Id (For In App Purchase)' {...register('packageId')} />

                                {/* Choose Coupon Type */}
                                <CustomTextField select label='Choose Coupon Type' {...register('couponType')}>
                                    <MenuItem value='DISCOUNT10'>DISCOUNT10</MenuItem>
                                    <MenuItem value='SAVE20'>SAVE20</MenuItem>
                                    <MenuItem value='OFFER30'>OFFER30</MenuItem>
                                    <MenuItem value='NONE'>None</MenuItem>
                                </CustomTextField>

                                {/* No. of Redeem Limit */}
                                <CustomTextField label='No. of Redeem Limit' type='number' {...register('redeemLimit')} />

                                {/* Price */}
                                <CustomTextField
                                    label='Price'
                                    type='number'
                                    required
                                    suffix='USD'
                                    {...register('price', { required: 'Price is required' })}
                                    error={!!errors.price}
                                    helperText={errors.price?.message}
                                />

                                {/* Package Validity */}
                                <CustomTextField label='Package Validity (Days)' type='number' {...register('validity')} />
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className='mt-8 flex justify-end'>
                        <Button variant='contained' type='submit' disabled={!isValid}>
                            Submit
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddNewPackageForm
