'use client'

import React, { useState } from 'react'
import {
  Card,
  Grid,
  Typography,
  Box,
  Button,
  Stack,
  IconButton
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CustomTextField from '@/@core/components/mui/TextField'
import faqService from '@/services/utsav-packages/faqs.Service'

const AddFaq = ({ onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    sortingNumber: ''
  })

  const [loading, setLoading] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      setLoading(true)
      await faqService.createFaqs(formData)
      onClose?.() // Close modal after success
    } catch (error) {
      console.error('Error creating FAQ:', error)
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

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <CustomTextField
                label='Title *'
                fullWidth
                name='title'
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </Grid>

            <Grid item xs={12}>
              <CustomTextField
                label='Description *'
                fullWidth
                multiline
                rows={4}
                name='description'
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                required
              />
            </Grid>

            <Grid item xs={12} textAlign='right'>
              <Stack direction='row' spacing={2} justifyContent='flex-end'>
                <Button
                  variant='contained'
                  type='submit'
                  disabled={loading || !formData.title || !formData.description}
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
