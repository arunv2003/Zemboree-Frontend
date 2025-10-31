'use client'

import React, { useEffect, useState } from 'react'
import {
  Card,
  Grid,
  Typography,
  Box,
  Button,
  Stack,
  IconButton,
  MenuItem
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CustomTextField from '@/@core/components/mui/TextField'
import faqService from '@/services/utsav-packages/faqs.Service'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'

const AddFaq = ({ onClose, open }) => {
  const [packageList, setPackageList] = useState([])
  const [loading, setLoading] = useState(false)

  const { control, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      title: '',
      description: '',
      sortingNumber: '',
      selectedPackage: ''
    }
  })

  // Fetch packages once
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await createUtsavPackage.getPackage()
        setPackageList(Array.isArray(res?.data) ? res.data : [])
      } catch (err) {
        console.error('Error fetching packages:', err)
      }
    }
    fetchPackages()
  }, [open])

  // Handle form submission
  const onSubmit = async (data) => {
    try {
      setLoading(true)
      await faqService.createFaqs({
        title: data.title,
        description: data.description,
        sortingNumber: data.sortingNumber,
        packageId: data.selectedPackage
      })
      toast.success('FAQ created successfully')
      onClose?.()
      reset()
    } catch (error) {
      console.error('Error creating FAQ:', error)
      toast.error('Failed to create FAQ')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box>
      <Card sx={{ p: 4, mx: 'auto', position: 'relative' }}>
        {/* Close Button */}
        <IconButton
          onClick={onClose}
          sx={{ position: 'absolute', top: 8, right: 8 }}
        >
          <CloseIcon />
        </IconButton>

        <Typography variant='h4' mb={3}>
          Add FAQ
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2}>
            {/* Title */}
            <Grid item xs={12} md={6}>
              <Controller
                name='title'
                control={control}
                rules={{ required: 'Title is required' }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    label='Title *'
                    fullWidth
                    error={!!errors.title}
                    helperText={errors.title?.message}
                  />
                )}
              />
            </Grid>

            {/* Choose Package */}
            <Grid item xs={12} md={6}>
              <Controller
                name='selectedPackage'
                control={control}
                rules={{ required: 'Package is required' }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    select
                    fullWidth
                    label='Choose Package *'
                    error={!!errors.selectedPackage}
                    helperText={errors.selectedPackage?.message}
                  >
                    <MenuItem value='' disabled>
                      Select a package
                    </MenuItem>
                    {packageList.map(pkg => (
                      <MenuItem key={pkg._id} value={pkg._id}>
                        {pkg.title}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                )}
              />
            </Grid>

            {/* Description */}
            <Grid item xs={12}>
              <Controller
                name='description'
                control={control}
                rules={{ required: 'Description is required' }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    label='Description *'
                    fullWidth
                    multiline
                    rows={4}
                    error={!!errors.description}
                    helperText={errors.description?.message}
                  />
                )}
              />
            </Grid>

            {/* Sorting Number (optional) */}
            {/* <Grid item xs={12} md={6}>
              <Controller
                name='sortingNumber'
                control={control}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    label='Sorting Number'
                    type='number'
                    fullWidth
                  />
                )}
              />
            </Grid> */}

            {/* Buttons */}
            <Grid item xs={12} textAlign='right'>
              <Stack direction='row' spacing={2} justifyContent='flex-end'>
                <Button variant='outlined' onClick={onClose}>
                  Cancel
                </Button>
                <Button
                  variant='contained'
                  type='submit'
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Create'}
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </Card>
    </Box>
  )
}

export default AddFaq
