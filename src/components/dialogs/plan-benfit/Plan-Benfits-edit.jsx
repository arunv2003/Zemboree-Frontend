'use client'

import { useEffect, useState, useRef } from 'react'
import {
  Button,
  Grid,
  Typography,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Box,
  CircularProgress,
  IconButton
} from '@mui/material'
import { X } from 'lucide-react'
import CustomTextField from '@/@core/components/mui/TextField'
import benefitsService from '@/services/utsav-packages/benifits.Service'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import Image from '@/services/imageService'

const PlanBenifitsEdit = ({ onClose, editData, onSuccess }) => {
  const fileInputRef = useRef(null)

  const [formData, setFormData] = useState({
    title: '',
    subTitle: '',
    image: '',        // Cloudinary URL
    choosePackage: '' // package _id
  })

  const [packages, setPackages] = useState([])
  const [imageLoader, setImageLoader] = useState(false)
  const [fileName, setFileName] = useState('')

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await createUtsavPackage.getPackage()
        const packageList = Array.isArray(res) ? res : res?.data || res?.result || []
        setPackages(packageList)
      } catch (err) {
        setPackages([])
      }
    }
    fetchPackages()
  }, [])

  useEffect(() => {
    if (editData) {
      setFormData({
        title: editData.title || '',
        subTitle: editData.subTitle || '',
        image: editData.image || '',
        choosePackage: editData.choosePackage?._id || editData.choosePackage || ''
      })
      setFileName(editData.image ? 'Current image' : '')
    }
  }, [editData])

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // ✅ Upload file to Cloudinary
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
        throw new Error('Upload failed')
      }
    } catch (err) {
      setFormData(prev => ({ ...prev, image: '' }))
      setFileName('')
    } finally {
      setImageLoader(false)
    }
  }

  // ✅ Remove image
  const handleRemoveImage = () => {
    setFormData(prev => ({ ...prev, image: '' }))
    setFileName('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      if (editData) {
        await benefitsService.updateBenefits(editData._id, formData)
      } else {
        await benefitsService.createBenefits(formData)
      }
      if (onSuccess) onSuccess()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <Box sx={{  position: 'relative' }}>
      {/* ✅ Close icon for the form */}
      <IconButton
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: 8,
          right: 8,
          bgcolor: 'rgba(0,0,0,0.05)',
          '&:hover': { bgcolor: 'rgba(0,0,0,0.1)' }
        }}
      >
        <X size={20} />
      </IconButton>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={4} p={4}>
          <Grid item xs={12}>
            <Typography variant="h4">
              {editData ? 'Edit Plan Benefit' : 'Add Plan Benefit'}
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <CustomTextField
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          <Grid item xs={12}>
            <CustomTextField
              label="Sub Title"
              name="subTitle"
              value={formData.subTitle}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          <Grid item xs={12}>
            <FormControl fullWidth>
              <InputLabel>Choose Package</InputLabel>
              <Select
                name="choosePackage"
                value={formData.choosePackage}
                onChange={handleChange}
                fullWidth
              >
                {packages.length > 0 ? (
                  packages.map(pkg => (
                    <MenuItem key={pkg._id} value={pkg._id}>
                      {pkg.title}
                    </MenuItem>
                  ))
                ) : (
                  <MenuItem disabled>No packages available</MenuItem>
                )}
              </Select>
            </FormControl>
          </Grid>

          {/* Image Upload */}
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle1" mb={1}>
              Package Image *
            </Typography>

            {formData.image && (
              <Box
                mb={2}
                position="relative"
                display="inline-block"
                sx={{ border: '1px solid #ccc', borderRadius: 2, overflow: 'hidden' }}
              >
                <img
                  src={formData.image}
                  alt="Package"
                  style={{ width: 180, height: 120, objectFit: 'cover' }}
                />
                {/* ✅ Close icon for image */}
                <IconButton
                  onClick={handleRemoveImage}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    bgcolor: 'rgba(255,255,255,0.7)',
                    '&:hover': { bgcolor: 'white' }
                  }}
                >
                  <X size={16} />
                </IconButton>
              </Box>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              disabled={imageLoader}
              style={{ width: '100%' }}
            />

            {fileName && (
              <Typography variant="body2" mt={1}>
                {fileName}
              </Typography>
            )}
            {imageLoader && <CircularProgress size={20} sx={{ mt: 1 }} />}
          </Grid>

          <Grid item xs={12}>
            <Button variant="contained" type="submit" disabled={imageLoader}>
              {editData ? 'Update' : 'Save'}
            </Button>
           
          </Grid>
        </Grid>
      </form>
    </Box>
  )
}

export default PlanBenifitsEdit
