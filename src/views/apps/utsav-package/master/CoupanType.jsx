'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'

import {
    Button,
    Card,
    MenuItem,
    Typography,
    Box,
    Grid,
    Container
} from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'

const CouponType = () => {
    const router = useRouter()
    const [files, setFiles] = useState([])

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
        reset
    } = useForm({ mode: 'onChange' })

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
            reset()
            setFiles([])
        } catch (error) {
            console.error('Submit error:', error)
        }
    }

    return (
        <Container maxWidth='sm' sx={{ mt: 4, mb: 4 }}>
            <Card sx={{ p: 3 }}>
                <Typography variant='h6' fontWeight={600} sx={{ mb: 6 }}>
                    Add New Coupon
                </Typography>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2} alignItems='center'>
                        <Grid item xs={8}>
                            <CustomTextField
                                fullWidth
                                select
                                label='Choose Coupon Type'
                                {...register('couponType')}
                                sx={{ height: '100%' }}
                            >
                                <MenuItem value='DISCOUNT10'>DISCOUNT10</MenuItem>
                                <MenuItem value='SAVE20'>SAVE20</MenuItem>
                                <MenuItem value='OFFER30'>OFFER30</MenuItem>
                                <MenuItem value='NONE'>None</MenuItem>
                            </CustomTextField>
                        </Grid>

                        <Grid item xs={4} sx={{ display: 'flex', alignItems: 'center' }}>
                            <Button
                                variant='contained'
                                type='submit'
                                disabled={!isValid}
                                sx={{
                                    whiteSpace: 'nowrap',
                                    height: '38px',
                                    marginTop: '12px',
                                    minWidth: '100%',
                                }}
                            >
                                Add Coupon
                            </Button>
                        </Grid>
                    </Grid>
                </form>

            </Card>
        </Container>
    )
}

export default CouponType
