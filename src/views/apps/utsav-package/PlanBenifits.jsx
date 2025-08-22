'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  Card,
  Grid,
  Typography,
  Box,
  Button,
  Stack,
  IconButton,
  MenuItem,
  CircularProgress
} from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import { useRouter } from 'next/navigation'
import CloseIcon from '@mui/icons-material/Close'
import benefitsService from "@/services/utsav-packages/benifits.Service"
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import Image from '@/services/imageService' // Import your image service

const PlanBenifits = () => {
  const [packages, setPackages] = useState([])
  const [fileName, setFileName] = useState('')
  const [imageLoader, setImageLoader] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    subTitle: '',
    plan: '',
    attachment: ''
  })
  
  const router = useRouter()
  const fileInputRef = useRef(null)

  // 🔹 Fetch packages on component mount
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await createUtsavPackage.getPackage()
        if (Array.isArray(response)) {
          setPackages(response)
        } else if (response?.data && Array.isArray(response.data)) {
          setPackages(response.data)
        } else if (response?.result && Array.isArray(response.result)) {
          setPackages(response.result)
        } else {
          setPackages([])
        }
      } catch (error) {
        console.error('Error fetching packages:', error)
        setPackages([])
      }
    }

    fetchPackages()
  }, [])


  const handleFileUpload = async (e) => {
    try {
      setImageLoader(true)
      const selectedFile = e.target.files?.[0]
      if (!selectedFile) return

      const uploadData = new FormData()
      uploadData.append('image', selectedFile)
      const response = await Image.uploadImage(uploadData)

      if (response?.data?.url) {
        setFormData(prev => ({ ...prev, attachment: response.data.url }))
        setFileName(selectedFile.name)
      } else {
        throw new Error('Upload failed')
      }
    } catch (error) {
  
      setFormData(prev => ({ ...prev, attachment: '' }))
      setFileName('')
    } finally {
      setImageLoader(false)
      
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  // Remove uploaded file
  const removeFile = () => {
    setFormData(prev => ({ ...prev, attachment: '' }))
    setFileName('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event) => {
  event.preventDefault()
  
  const requestBody = {
    title: formData.title,
    subTitle: formData.subTitle,
    choosePackage: formData.plan,   
    image: formData.attachment      
  }

  try {
    await benefitsService.createBenefits(requestBody)
    router.push('/en/apps/utsav-package/plan-benifits-list')
  } catch (error) {
    console.error('Error creating benefit:', error)
  }
}


  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ p: 4, mx: 'auto' }}>
        <Typography variant='h4' mb={3}>
          Add Plan Benefits
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* Choose Plan */}
            <Grid item xs={12} md={6}>
              <CustomTextField
                select
                fullWidth
                label='Select Utsav Package'
                name="plan"
                value={formData.plan}
                onChange={(e) => handleInputChange('plan', e.target.value)}
                required
              >
                {packages.length > 0 ? (
                  packages.map((pkg) => (
                    <MenuItem key={pkg._id} value={pkg._id}>
                      {pkg.title}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No plans available</MenuItem>
                )}
              </CustomTextField>
            </Grid>

            {/* Title */}
            <Grid item xs={12} md={6}>
              <CustomTextField 
                label='Title *' 
                fullWidth 
                name="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </Grid>

            {/* Sub Title */}
            <Grid item xs={12} md={6}>
              <CustomTextField 
                label='Sub Title' 
                fullWidth 
                name="subTitle"
                value={formData.subTitle}
                onChange={(e) => handleInputChange('subTitle', e.target.value)}
              />
            </Grid>

            {/* Enhanced Image Upload Section */}
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle1' mb={1}>
                Upload Attachment
              </Typography>
              
              {/* Display uploaded image preview */}
              {formData.attachment && (
                <Box mb={2} textAlign='center'>
                  <img
                    src={formData.attachment}
                    alt='Uploaded attachment'
                    style={{ 
                      maxWidth: '100%', 
                      height: 180, 
                      borderRadius: 8, 
                      border: '1px solid #ccc',
                      objectFit: 'cover'
                    }}
                  />
                  <Box mt={1}>
                    <IconButton
                      onClick={removeFile}
                      size="small"
                      color="error"
                      sx={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.8)',
                        '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.9)' }
                      }}
                    >
                      <CloseIcon fontSize='small' />
                    </IconButton>
                  </Box>
                </Box>
              )}

              {/* File input */}
              <input
                ref={fileInputRef}
                type='file'
                accept='image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt'
                onChange={handleFileUpload}
                disabled={imageLoader}
                style={{ width: '100%', marginBottom: '8px' }}
              />

              {/* File name display */}
              {fileName && (
                <Typography variant='body2' color='text.secondary' mb={1}>
                  📎 {fileName}
                </Typography>
              )}

              {/* Loading indicator */}
              {imageLoader && (
                <Box display="flex" alignItems="center" gap={1}>
                  <CircularProgress size={20} />
                  <Typography variant='body2'>Uploading...</Typography>
                </Box>
              )}

              {/* Upload button alternative */}
              
            </Grid>

            {/* Submit Buttons */}
            <Grid item xs={12} textAlign='right'>
              <Stack direction='row' spacing={2} justifyContent='flex-end'>
                <Button 
                  variant='contained' 
                  type='submit'
                  disabled={imageLoader || !formData.title || !formData.plan}
                >
                  {imageLoader ? 'Processing...' : 'Create'}
                </Button>
                <Button
                  variant='outlined'
                  onClick={() =>
                    router.push('/en/apps/utsav-package/plan-benifits-list')
                  }
                  disabled={imageLoader}
                >
                  Back
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </Card>
    </Box>
  )
}

export default PlanBenifits
