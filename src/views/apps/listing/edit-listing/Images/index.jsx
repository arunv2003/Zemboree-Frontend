'use client'

import React, { useState } from 'react'
import { Box, Button, Typography, IconButton, Card, CardMedia, CardActions, CardContent, Paper } from '@mui/material'
import { useUpdateListingFormContext } from '@/hooks/updateListingForm'

import Grid from '@mui/material/Grid2'

function BusinessImagesUpload() {

  const {
    imageData,
    setImageData,
    handleImageChange,
  } = useUpdateListingFormContext()
  console.log(imageData, "imageData imageData imageData");

  const [businessImages, setBusinessImages] = useState([])
  const [logo, setLogo] = useState(null)
  const [coverImage, setCoverImage] = useState(null)

  const formatSize = size => {
    if (size < 1024) return `${size} B`
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
    return `${(size / (1024 * 1024)).toFixed(1)} MB`
  }

  const handleBusinessImageChange = e => {
    if (e.target.files) {
      setBusinessImages(prev => [...prev, ...Array.from(e.target.files)])
    }
  }

  const handleLogoChange = e => {
    if (e.target.files && e.target.files[0]) {
      setLogo(e.target.files[0])
    }
  }

  const handleCoverChange = e => {
    if (e.target.files && e.target.files[0]) {
      setCoverImage(e.target.files[0])
    }
  }

  const removeBusinessImage = index => {
    const newImages = [...businessImages]
    newImages.splice(index, 1)
    setBusinessImages(newImages)
  }

  return (
    <Box p={2}>
      <Typography variant='h6' mb={2}>
        Upload Images
      </Typography>

      <Grid container spacing={3}>
        {/* Business Images */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Paper elevation={3} sx={{ p: 2 }}>
            <Typography fontWeight={600} mb={1}>
              Business Images
            </Typography>
            <Button component='label' variant='outlined' fullWidth startIcon={<span>📁</span>}>
              Choose Files
              <input hidden multiple accept='image/*' type='file' onChange={handleBusinessImageChange} />
            </Button>
            <Box mt={2}>
              {businessImages.map((file, index) => (
                <Card key={index} sx={{ mb: 1 }}>
                  <CardMedia
                    component='img'
                    height='60'
                    image={URL.createObjectURL(file)}
                    alt={`Image ${index + 1}`}
                    sx={{ objectFit: 'contain' }}
                  />
                  <CardContent sx={{ p: 1, pt: 0 }}>
                    <Typography variant='caption' color='textSecondary'>
                      {file.name} — {formatSize(file.size)}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'flex-end', py: 0 }}>
                    <IconButton onClick={() => removeBusinessImage(index)}>
                      <span role='img' aria-label='delete'>
                        ❌
                      </span>
                    </IconButton>
                  </CardActions>
                </Card>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Logo */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Paper elevation={3} sx={{ p: 2 }}>
            <Typography fontWeight={600} mb={1}>
              Logo
            </Typography>
            <Button component='label' variant='outlined' fullWidth startIcon={<span>📁</span>}>
              Choose File
              <input hidden accept='image/*' type='file' onChange={handleLogoChange} />
            </Button>
            {logo && (
              <Card sx={{ mt: 2 }}>
                <CardMedia
                  component='img'
                  height='60'
                  image={URL.createObjectURL(logo)}
                  sx={{ objectFit: 'contain' }}
                />
                <CardContent sx={{ p: 1, pt: 0 }}>
                  <Typography variant='caption' color='textSecondary'>
                    {logo.name} — {formatSize(logo.size)}
                  </Typography>
                </CardContent>
              </Card>
            )}
          </Paper>
        </Grid>

        {/* Cover Image */}
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Paper elevation={3} sx={{ p: 2 }}>
            <Typography fontWeight={600} mb={1}>
              Cover Image
            </Typography>
            <Button component='label' variant='outlined' fullWidth startIcon={<span>📁</span>}>
              Choose File
              <input hidden accept='image/*' type='file' onChange={handleCoverChange} />
            </Button>
            {coverImage && (
              <Card sx={{ mt: 2 }}>
                <CardMedia
                  component='img'
                  height='60'
                  image={URL.createObjectURL(coverImage)}
                  sx={{ objectFit: 'contain' }}
                />
                <CardContent sx={{ p: 1, pt: 0 }}>
                  <Typography variant='caption' color='textSecondary'>
                    {coverImage.name} — {formatSize(coverImage.size)}
                  </Typography>
                </CardContent>
              </Card>
            )}
          </Paper>
        </Grid>
      </Grid>
      {/* Existing Uploaded Images Preview */}
      <Box mt={5}>
        <Typography variant='h6' gutterBottom>
          Uploaded Images
        </Typography>

        {/* Preview Section */}
        <Box mt={5}>
          <Grid container spacing={3}>
            {/* Logo Preview */}
            {imageData.logo && (
              <Grid xs={12} sm={6} md={4}>
                <Paper elevation={3} sx={{ p: 2 }}>
                  <Typography fontWeight={600} mb={1}>
                    Logo
                  </Typography>
                  <Card sx={{ maxWidth: 150 }}>
                    <CardMedia
                      component='img'
                      height='80'
                      image={imageData.logo}
                      sx={{ objectFit: 'contain' }}
                    />
                  </Card>
                </Paper>
              </Grid>
            )}

            {/* Cover Image Preview */}
            {imageData.coverImage && (
              <Grid xs={12} sm={6} md={4}>
                <Paper elevation={3} sx={{ p: 2 }}>
                  <Typography fontWeight={600} mb={1}>
                    Cover Image
                  </Typography>
                  <Card sx={{ maxWidth: 150 }}>
                    <CardMedia
                      component='img'
                      height='80'
                      image={imageData.coverImage}
                      sx={{ objectFit: 'contain' }}
                    />
                  </Card>
                </Paper>
              </Grid>
            )}

            {/* Business Images Preview */}
            {Array.isArray(imageData.businessImages?.[0]) && (
              <Grid xs={12}>
                <Paper elevation={3} sx={{ p: 2 }}>
                  <Typography fontWeight={600} mb={2}>
                    Business Images
                  </Typography>
                  <Box display='flex' flexWrap='wrap' gap={2}>
                    {imageData.businessImages[0].map((img, index) => (
                      <Card key={index} sx={{ width: 120 }}>
                        <CardMedia
                          component='img'
                          height='80'
                          image={img.url}
                          sx={{ objectFit: 'contain' }}
                        />
                      </Card>
                    ))}
                  </Box>
                </Paper>
              </Grid>
            )}
          </Grid>
        </Box>

      </Box>


      <Box mt={4}>
        <Button variant='contained' color='primary'>
          Save & Next
        </Button>
      </Box>
    </Box>
  )
}

export default BusinessImagesUpload
