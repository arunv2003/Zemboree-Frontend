import React, { useMemo, useEffect } from 'react' // <--- Add useMemo and useEffect
import { Box, Button, Typography, IconButton, Card, CardMedia, CardActions, CardContent, Paper, CircularProgress } from '@mui/material'
import { useUpdateListingFormContext } from '@/hooks/updateListingForm'

import Grid from '@mui/material/Grid2'

function BusinessImagesUpload() {
  const {
    imageData: { businessImages, logo, coverImage },
    setImageData, // <--- Make sure setImageData is destructured from context
    isImageUploading,
    uploadingStatus,
    imageErrors,
    handleBusinessImagesChange,
    handleLogoChange,
    handleCoverImageChange,
    removeBusinessImage, // <--- Make sure removeBusinessImage is destructured from context
  } = useUpdateListingFormContext()

  console.log(handleBusinessImagesChange, "business img change")
  console.log(handleLogoChange, "logo change")
  console.log(handleCoverImageChange, "cover img change")

  const formatSize = size => {
    if (size < 1024) return `${size} B`
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
    return `${(size / (1024 * 1024)).toFixed(1)} MB`
  }

  // --- ADD THESE SECTIONS ---

  // Generate previews for business images
  // ... (rest of your component) ...

  const businessImagePreviews = useMemo(() => {
    return businessImages.map((item) => { // Renamed 'file' to 'item' for clarity
      if (typeof item === 'object' && item !== null && item.url) {
        return item.url;
      }
      if (typeof item === 'string') {
        return item;
      }
      if (item instanceof File || item instanceof Blob) {
        return URL.createObjectURL(item);
      }
      return null;
    }).filter(Boolean); // Filter out any nulls if unexpected types are encountered
  }, [businessImages]);


  const logoPreview = useMemo(() => {
    if (!logo) {
      return null // No logo selected
    }
    if (typeof logo === 'object' && logo !== null && logo.url) {
      return logo.url
    }
    if (typeof logo === 'string') {
      return logo
    }
    if (logo instanceof File || logo instanceof Blob) {
      return URL.createObjectURL(logo)
    }
    return null // Fallback for unexpected types
  }, [logo])

  const coverImagePreview = useMemo(() => {
    if (!coverImage) {
      return null // No cover image selected
    }
    if (typeof coverImage === 'object' && coverImage !== null && coverImage.url) {
      return coverImage.url
    }
    if (typeof coverImage === 'string') {
      return coverImage
    }
    if (coverImage instanceof File || coverImage instanceof Blob) {
      return URL.createObjectURL(coverImage)
    }
    return null // Fallback for unexpected types
  }, [coverImage])

  useEffect(() => {
    return () => {
      businessImagePreviews.forEach(url => {
        if (url && url.startsWith('blob:')) URL.revokeObjectURL(url)
      })
      if (logoPreview && logoPreview.startsWith('blob:'))
        URL.revokeObjectURL(logoPreview)
      if (coverImagePreview && coverImagePreview.startsWith('blob:'))
        URL.revokeObjectURL(coverImagePreview)
    }
  }, [businessImagePreviews, logoPreview, coverImagePreview])

  // --- END ADDED SECTIONS ---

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
            <Button
              component='label'
              variant='outlined'
              fullWidth
              startIcon={
                uploadingStatus.businessImages ? (
                  <CircularProgress size={20} color='inherit' />
                ) : (
                  <span>📁</span>
                )
              }
              disabled={uploadingStatus.businessImages}
            >
              {uploadingStatus.businessImages ? 'Uploading...' : 'Choose Files'}
              <input
                hidden
                multiple
                accept='image/*'
                type='file'
                onChange={handleBusinessImagesChange}
                disabled={uploadingStatus.businessImages}
              />
            </Button>
            {imageErrors.businessImages && (
              <Typography variant='body2' color='red' mt={1}>
                {imageErrors.businessImages}
              </Typography>
            )}
            {/* Display Business Image Previews */}
            <Box mt={2}>
              {businessImagePreviews.map((url, index) => (
                <Card key={index} sx={{ mb: 1 }}>
                  <CardMedia
                    component='img'
                    height='100' // Adjust height as needed
                    image={url}
                    alt={`Business Image ${index + 1}`}
                    sx={{ objectFit: 'contain' }} // Use contain to show entire image
                  />
                  <CardActions sx={{ justifyContent: 'flex-end', py: 0 }}>
                    <IconButton
                      onClick={() => removeBusinessImage(index)}
                      disabled={isImageUploading} // Disable removal during upload
                    >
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
            <Button
              component='label'
              variant='outlined'
              fullWidth
              startIcon={
                uploadingStatus.logo ? (
                  <CircularProgress size={20} color='inherit' />
                ) : (
                  <span>📁</span>
                )
              }
              disabled={uploadingStatus.logo}
            >
              {uploadingStatus.logo ? 'Uploading...' : 'Choose File'}
              <input
                hidden
                accept='image/*'
                type='file'
                onChange={handleLogoChange}
                disabled={uploadingStatus.logo}
              />
            </Button>
            {imageErrors.logo && (
              <Typography variant='body2' color='red' mt={1}>
                {imageErrors.logo}
              </Typography>
            )}
            {/* Display Logo Preview */}
            {logoPreview && (
              <Card sx={{ mt: 2 }}>
                <CardMedia
                  component='img'
                  height='100' // Adjust height as needed
                  image={logoPreview}
                  alt='Business Logo'
                  sx={{ objectFit: 'contain' }}
                />
                {/* No explicit remove button for single logo, handled by re-upload or separate logic */}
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
            <Button
              component='label'
              variant='outlined'
              fullWidth
              startIcon={
                uploadingStatus.coverImage ? (
                  <CircularProgress size={20} color='inherit' />
                ) : (
                  <span>📁</span>
                )
              }
              disabled={uploadingStatus.coverImage}
            >
              {uploadingStatus.coverImage ? 'Uploading...' : 'Choose File'}
              <input
                hidden
                accept='image/*'
                type='file'
                onChange={handleCoverImageChange}
                disabled={uploadingStatus.coverImage}
              />
            </Button>
            {imageErrors.coverImage && (
              <Typography variant='body2' color='red' mt={1}>
                {imageErrors.coverImage}
              </Typography>
            )}
            {/* Display Cover Image Preview */}
            {coverImagePreview && (
              <Card sx={{ mt: 2 }}>
                <CardMedia
                  component='img'
                  height='100' // Adjust height as needed
                  image={coverImagePreview}
                  alt='Cover Image'
                  sx={{ objectFit: 'contain' }}
                />
                {/* No explicit remove button for single cover image, handled by re-upload or separate logic */}
              </Card>
            )}
          </Paper>
        </Grid>
      </Grid>
      {/* Existing Uploaded Images Preview (No changes needed here as it's a general heading) */}
      <Box mt={5}>
        <Typography variant='h6' gutterBottom>
          Uploaded Images
        </Typography>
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


// 'use client'

// import React, { useState } from 'react'
// import { Box, Button, Typography, IconButton, Card, CardMedia, CardActions, CardContent, Paper, CircularProgress } from '@mui/material'
// import { useUpdateListingFormContext } from '@/hooks/updateListingForm'

// import Grid from '@mui/material/Grid2'

// function BusinessImagesUpload() {

//   const {
//     imageData: { businessImages, logo, coverImage },
//     setImageData,
//     isImageUploading, // Get the loading state from context
//     uploadingStatus,
//     imageErrors,
//     handleImageChange,
//     handleBusinessImagesChange,
//     handleLogoChange,
//     handleCoverImageChange,
//     removeBusinessImage,
//   } = useUpdateListingFormContext()

//   console.log(imageData.logo);


//   const formatSize = size => {
//     if (size < 1024) return `${size} B`
//     if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
//     return `${(size / (1024 * 1024)).toFixed(1)} MB`
//   }

//   return (
//     <Box p={2}>
//       <Typography variant='h6' mb={2}>
//         Upload Images
//       </Typography>

//       <Grid container spacing={3}>
//         {/* Business Images */}
//         <Grid size={{ xs: 12, sm: 6, md: 4 }}>
//           <Paper elevation={3} sx={{ p: 2 }}>
//             <Typography fontWeight={600} mb={1}>
//               Business Images
//             </Typography>
//             <Button
//               component="label"
//               variant="outlined"
//               fullWidth
//               // Use specific loading status for this button
//               startIcon={uploadingStatus.businessImages ? <CircularProgress size={20} color="inherit" /> : <span>📁</span>}
//               disabled={uploadingStatus.businessImages} // Disable this button only when its own upload is active
//             >
//               {uploadingStatus.businessImages ? 'Uploading...' : 'Choose Files'}
//               <input
//                 hidden
//                 multiple
//                 accept="image/*"
//                 type="file"
//                 onChange={handleBusinessImagesChange}
//                 disabled={uploadingStatus.businessImages} // Disable the input itself
//               />
//             </Button>
//             {imageErrors.businessImages && (
//               <Typography variant="body2" color="red" mt={1}>
//                 {imageErrors.businessImages}
//               </Typography>
//             )}
//           </Paper>
//         </Grid>

//         {/* Logo */}
//         <Grid size={{ xs: 12, sm: 6, md: 4 }} >
//           <Paper elevation={3} sx={{ p: 2 }}>
//             <Typography fontWeight={600} mb={1}>
//               Logo
//             </Typography>
//             <Button
//               component="label"
//               variant="outlined"
//               fullWidth
//               startIcon={uploadingStatus.logo ? <CircularProgress size={20} color="inherit" /> : <span>📁</span>}
//               disabled={uploadingStatus.logo}
//             >
//               {uploadingStatus.logo ? 'Uploading...' : 'Choose File'}
//               <input
//                 hidden
//                 accept="image/*"
//                 type="file"
//                 onChange={handleLogoChange}
//                 disabled={uploadingStatus.logo}
//               />
//             </Button>
//             {imageErrors.logo && (
//               <Typography variant="body2" color="red" mt={1}>
//                 {imageErrors.logo}
//               </Typography>
//             )}
//           </Paper>
//         </Grid>

//         {/* Cover Image */}
//         <Grid size={{ xs: 12, sm: 6, md: 4 }}>
//           <Paper elevation={3} sx={{ p: 2 }}>
//             <Typography fontWeight={600} mb={1}>
//               Cover Image
//             </Typography>
//             <Button
//               component="label"
//               variant="outlined"
//               fullWidth
//               startIcon={uploadingStatus.coverImage ? <CircularProgress size={20} color="inherit" /> : <span>📁</span>}
//               disabled={uploadingStatus.coverImage}
//             >
//               {uploadingStatus.coverImage ? 'Uploading...' : 'Choose File'}
//               <input
//                 hidden
//                 accept="image/*"
//                 type="file"
//                 onChange={handleCoverImageChange}
//                 disabled={uploadingStatus.coverImage}
//               />
//             </Button>
//             {imageErrors.coverImage && (
//               <Typography variant="body2" color="red" mt={1}>
//                 {imageErrors.coverImage}
//               </Typography>
//             )}
//           </Paper>
//         </Grid>
//       </Grid>
//       {/* Existing Uploaded Images Preview */}
//       <Box mt={5}>
//         <Typography variant='h6' gutterBottom>
//           Uploaded Images
//         </Typography>
//       </Box>
//       <Box mt={4}>
//         <Button variant='contained' color='primary'>
//           Save & Next
//         </Button>
//       </Box>
//     </Box>
//   )
// }

// export default BusinessImagesUpload
