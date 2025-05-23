'use client'

import React from 'react'
import {
  Box,
  Button,
  Typography,
  IconButton,
  Card,
  CardMedia,
  CardActions,
  CardContent,
  Paper
} from '@mui/material'
import Grid from '@mui/material/Grid2'
import { useAddListingFormContext } from '@/hooks/useAddListingForm'

function BusinessImagesUpload({ nextHandle }) {
  const {
    imageData: { businessImages, logo, coverImage },
    imageErrors,
    handleBusinessImagesChange,
    handleLogoChange,
    handleCoverImageChange,
    removeBusinessImage,
    validateImages
  } = useAddListingFormContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const isVAlid = validateImages()
    if (!isVAlid) return
    // console.log('image Data:', imageData)
    nextHandle()
  }


  const formatSize = size => {
    if (size < 1024) return `${size} B`
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
    return `${(size / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <Box p={2} component="form" onSubmit={handleSubmit}>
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
              <input hidden multiple accept='image/*' type='file' onChange={handleBusinessImagesChange} />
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
              <input hidden accept='image/*' type='file' onChange={handleCoverImageChange} />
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

      <Box mt={4}>
        {/* <Button variant='contained' color='primary' onClick={handleSubmit}> */}
        <Button variant='contained' color='primary' onClick={handleSubmit}>
          Save & Next
        </Button>
      </Box>
    </Box>
  )
}

export default BusinessImagesUpload



// 'use client'

// import React, { useState } from 'react'
// import { Box, Button, Typography, IconButton, Card, CardMedia, CardActions, CardContent, Paper } from '@mui/material'
// import { useAddListingFormContext } from '@/hooks/useAddListingForm'

// import Grid from '@mui/material/Grid2'

// function BusinessImagesUpload({ nextHandle }) {

//   const {
//     imageData: { businessImages, logo, coverImage },
//     imageErrors,
//     handleBusinessImagesChange,
//     handleLogoChange,
//     handleCoverImageChange,
//     removeBusinessImage
//   } = useAddListingFormContext()



//   // const { businessImages, logo, coverImage } = imageData

//   const formatSize = size => {
//     if (size < 1024) return `${size} B`
//     if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
//     return `${(size / (1024 * 1024)).toFixed(1)} MB`
//   }

//   const handleBusinessImageChange = e => {
//     if (e.target.files) {
//       setBusinessImages(prev => [...prev, ...Array.from(e.target.files)])
//     }
//   }

//   // const handleLogoChange = e => {
//   //   if (e.target.files && e.target.files[0]) {
//   //     setLogo(e.target.files[0])
//   //   }
//   // }

//   const handleCoverChange = e => {
//     if (e.target.files && e.target.files[0]) {
//       setCoverImage(e.target.files[0])
//     }
//   }

//   // const removeBusinessImage = index => {
//   //   const newImages = [...businessImages]
//   //   newImages.splice(index, 1)
//   //   setBusinessImages(newImages)
//   // }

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
//             <Button component='label' variant='outlined' fullWidth startIcon={<span>📁</span>}>
//               Choose Files
//               <input hidden multiple accept='image/*' type='file' onChange={handleBusinessImagesChange} />

//             </Button>
//             <Box mt={2}>
//               {businessImages.map((file, index) => (
//                 <Card key={index} sx={{ mb: 1 }}>
//                   <CardMedia
//                     component='img'
//                     height='60'
//                     image={URL.createObjectURL(file)}
//                     alt={`Image ${index + 1}`}
//                     sx={{ objectFit: 'contain' }}
//                   />
//                   <CardContent sx={{ p: 1, pt: 0 }}>
//                     <Typography variant='caption' color='textSecondary'>
//                       {file.name} — {formatSize(file.size)}
//                     </Typography>
//                   </CardContent>
//                   <CardActions sx={{ justifyContent: 'flex-end', py: 0 }}>
//                     <IconButton onClick={() => removeBusinessImage(index)}>
//                       <span role='img' aria-label='delete'>
//                         ❌
//                       </span>
//                     </IconButton>
//                   </CardActions>
//                 </Card>
//               ))}
//             </Box>
//           </Paper>
//         </Grid>

//         {/* Logo */}
//         <Grid size={{ xs: 12, sm: 6, md: 4 }}>
//           <Paper elevation={3} sx={{ p: 2 }}>
//             <Typography fontWeight={600} mb={1}>
//               Logo
//             </Typography>
//             <Button component='label' variant='outlined' fullWidth startIcon={<span>📁</span>}>
//               Choose File
//               <input hidden accept='image/*' type='file' onChange={handleLogoChange} />
//             </Button>
//             {logo && (
//               <Card sx={{ mt: 2 }}>
//                 <CardMedia
//                   component='img'
//                   height='60'
//                   image={URL.createObjectURL(logo)}
//                   sx={{ objectFit: 'contain' }}
//                 />
//                 <CardContent sx={{ p: 1, pt: 0 }}>
//                   <Typography variant='caption' color='textSecondary'>
//                     {logo.name} — {formatSize(logo.size)}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             )}
//           </Paper>
//         </Grid>

//         {/* Cover Image */}
//         <Grid size={{ xs: 12, sm: 6, md: 4 }}>
//           <Paper elevation={3} sx={{ p: 2 }}>
//             <Typography fontWeight={600} mb={1}>
//               Cover Image
//             </Typography>
//             <Button component='label' variant='outlined' fullWidth startIcon={<span>📁</span>}>
//               Choose File
//               <input hidden accept='image/*' type='file' onChange={handleCoverImageChange} />
//             </Button>
//             {coverImage && (
//               <Card sx={{ mt: 2 }}>
//                 <CardMedia
//                   component='img'
//                   height='60'
//                   image={URL.createObjectURL(coverImage)}
//                   sx={{ objectFit: 'contain' }}
//                 />
//                 <CardContent sx={{ p: 1, pt: 0 }}>
//                   <Typography variant='caption' color='textSecondary'>
//                     {coverImage.name} — {formatSize(coverImage.size)}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             )}
//           </Paper>
//         </Grid>
//       </Grid>

//       <Box mt={4}>
//         <Button variant='contained' color='primary'>
//           Save & Next
//         </Button>
//       </Box>
//     </Box>
//   )
// }

// export default BusinessImagesUpload
