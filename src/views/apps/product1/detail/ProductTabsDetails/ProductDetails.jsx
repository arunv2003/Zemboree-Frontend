'use client'

import { useState } from 'react'

// MUI
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid2'
import CustomTextField from '@/@core/components/mui/TextField'

// Custom


const ProductDetailsTab = () => {
  const [formData, setFormData] = useState({
    productName: '',
    gst: '',
    hsnCode: '',
    packageWeight: '',
    packageDimensions: ''
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <>
      {/* Product Details */}
      <Card>
        <CardHeader title='Product Details' />
        <CardContent>
          <Grid container spacing={6} className='mbe-6'>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Product Name*'
                placeholder='Enter Product Name'
                value={formData.productName}
                onChange={e => handleChange('productName', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='HSN Code*'
                placeholder='Search / Enter HSN Code'
                value={formData.hsnCode}
                onChange={e => handleChange('hsnCode', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='GST*'
                placeholder='Enter GST %'
                value={formData.gst}
                onChange={e => handleChange('gst', e.target.value)}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Packaging Details */}
      <Card className='mt-6'>
        <CardHeader title='Packaging Details' />
        <CardContent>
          <Grid container spacing={6} className='mbe-6'>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Package Weight*'
                placeholder='e.g. 500g'
                value={formData.packageWeight}
                onChange={e => handleChange('packageWeight', e.target.value)}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label='Package Dimensions*'
                placeholder='e.g. 10x5x2 cm'
                value={formData.packageDimensions}
                onChange={e => handleChange('packageDimensions', e.target.value)}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default ProductDetailsTab
