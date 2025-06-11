'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'

import { Button, Card, MenuItem, Typography, Box } from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'

const CouponType = () => {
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
        <div className='min-h-screen'>
            {/* Header with Title Only */}
            <Card sx={{ m: 3, p: 3 }}>
                <Typography variant='h6' fontWeight={600}>
                    Add New Coupon
                </Typography>
                <div className='p-6'>
                    <form onSubmit={handleSubmit(onSubmit)} className=' mx-auto'>
                        <Card sx={{ p: 3, boxShadow: 'none' }}>
                            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                                <div className='lg:col-span-2'>

                                    <div className='mt-6 flex items-center gap-6'>
                                        <CustomTextField
                                            select
                                            label='Choose Coupon Type'
                                            {...register('couponType')}
                                            sx={{ minWidth: 550 }}
                                        >
                                            <MenuItem value='DISCOUNT10'>DISCOUNT10</MenuItem>
                                            <MenuItem value='SAVE20'>SAVE20</MenuItem>
                                            <MenuItem value='OFFER30'>OFFER30</MenuItem>
                                            <MenuItem value='NONE'>None</MenuItem>
                                        </CustomTextField>

                                        <Box sx={{ display: 'flex', justifyContent: 'flex-start', mt: '15px' }}>
                                            <Button
                                                variant='contained'
                                                onClick={handleSubmit(onSubmit)}
                                                disabled={!isValid}
                                            >
                                                Add Coupon
                                            </Button>
                                        </Box>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </form>
                </div>
            </Card>
        </div>
    )
}

export default CouponType
