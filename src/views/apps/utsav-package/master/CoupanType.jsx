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
            reset()
            setFiles([])
        } catch (error) {
            console.error('Submit error:', error)
        }
    }

    return (
        <Container maxWidth='sm' sx={{ mt: 4, mb: 4 }}>
            <Card sx={{ p: 3 }}>
                <Typography variant='h6' fontWeight={600} sx={{ mb: 6 }} >
                    Add New Voucher Type
                </Typography>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <Grid container spacing={2} alignItems='center'>
                        {/* Dropdown */}
                        <Grid item xs={12} sm={8}>
                            <CustomTextField
                                fullWidth
                                select
                                label='Enter Voucher Type'
                                {...register('couponType')}
                            >
                                <MenuItem value='DISCOUNT10'>DISCOUNT10</MenuItem>
                                <MenuItem value='SAVE20'>SAVE20</MenuItem>
                                <MenuItem value='OFFER30'>OFFER30</MenuItem>
                                <MenuItem value='NONE'>None</MenuItem>
                            </CustomTextField>
                        </Grid>

                        {/* Button */}
                        <Grid item xs={12} sm={4}>
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <Button
                                    variant='contained'
                                    type='submit'
                                    disabled={!isValid}
                                    sx={{
                                        height: '40px',
                                        minWidth: '100%',
                                        whiteSpace: 'nowrap',
                                        mt: 4

                                    }}
                                >
                                    Add Voucher Type
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </form>
            </Card>
        </Container>


    )
}

export default CouponType
