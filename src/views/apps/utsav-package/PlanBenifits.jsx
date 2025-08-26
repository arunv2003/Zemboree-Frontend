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
  CircularProgress,
  FormControl,
  InputLabel,
  Select
} from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import CloseIcon from '@mui/icons-material/Close'
import benefitsService from "@/services/utsav-packages/benifits.Service"
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import Image from '@/services/imageService'

const PlanBenifits = ({ onClose }) => {
  const [packages, setPackages] = useState([])
  const [fileName, setFileName] = useState('')
  const [imageLoader, setImageLoader] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    subTitle: '',
    choosePackage: '',
    image: ''   // ✅ Cloudinary URL
  })

  const fileInputRef = useRef(null)

  const selectedPackage = packages.find(pkg => pkg._id === formData.choosePackage)

  // Fetch packages
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await createUtsavPackage.getPackage()
        const packageList = Array.isArray(response)
          ? response
          : response?.data || response?.result || []
        setPackages(packageList)
      } catch (error) {
        console.error('Error fetching packages:', error)
        setPackages([])
      }
    }
    fetchPackages()
  }, [])

  // ✅ File Upload to Cloudinary
  const handleFileUpload = async (e) => {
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
        throw new Error('Upload failed')
      }
    } catch (error) {
      console.error('Upload error:', error)
      setFormData(prev => ({ ...prev, image: '' }))
      setFileName('')
    } finally {
      setImageLoader(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  // ✅ Remove uploaded file
  const removeFile = () => {
    setFormData(prev => ({ ...prev, image: '' }))
    setFileName('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await benefitsService.createBenefits(formData)
      onClose()
    } catch (error) {
      console.error('Error creating benefit:', error)
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Card sx={{ p: 4, mx: 'auto', position: 'relative' }}>
        {/* Close icon */}
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: 'rgba(0,0,0,0.05)',
            '&:hover': { backgroundColor: 'rgba(0,0,0,0.1)' }
          }}
        >
          <CloseIcon />
        </IconButton>

        <Typography variant='h4' mb={3}>
          Add Plan Benefits
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* Package Select */}
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Select Utsav Package</InputLabel>
                <Select
                  name="choosePackage"
                  value={formData.choosePackage}
                  onChange={(e) => handleInputChange('choosePackage', e.target.value)}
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
                </Select>
              </FormControl>
            </Grid>

            {/* Show selected package image */}
            {selectedPackage?.image && (
              <Grid item xs={12} md={6}>
                <Typography variant='subtitle1' mb={1}>
                  Package Image
                </Typography>
                <Box mb={2} textAlign='center'>
                  <img
                    src={selectedPackage.image}
                    alt='Package'
                    style={{ maxWidth: '100%', height: 180, borderRadius: 8, border: '1px solid #ccc' }}
                  />
                </Box>
              </Grid>
            )}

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

            {/* Image Upload */}
            <Grid item xs={12} md={6}>
              <Typography variant='subtitle1' mb={1}>
                Plan Image *
              </Typography>

              {formData.image && (
                <Box mb={2} textAlign='center'>
                  <img
                    src={formData.image}
                    alt='Plan Image'
                    style={{ maxWidth: '100%', height: 180, borderRadius: 8, border: '1px solid #ccc' }}
                  />
                  <Box mt={1}>
                    <IconButton onClick={removeFile} size="small" color="error">
                      <CloseIcon fontSize='small' />
                    </IconButton>
                  </Box>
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

            {/* Submit */}
            <Grid item xs={12} textAlign='right'>
              <Stack direction='row' spacing={2} justifyContent='flex-end'>
                <Button
                  variant='contained'
                  type='submit'
                  disabled={imageLoader || !formData.title || !formData.choosePackage}
                >
                  {imageLoader ? 'Processing...' : 'Create'}
                </Button>

                <Button onClick={onClose} sx={{ ml: 2 }}>
                  Cancel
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
