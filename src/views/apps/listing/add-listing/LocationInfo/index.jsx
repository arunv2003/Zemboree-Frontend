'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import { Card, Button, Typography, CardHeader, CardContent, MenuItem } from '@mui/material'
import Grid from '@mui/material/Grid2'

// Custom Components
import CustomTextField from '@core/components/mui/TextField'

const LocationInfo = () => {
  const [formData, setFormData] = useState({
    address: '',
    country: 'INDIA',
    state: '',
    city: '',
    area: '',
    pincode: ''
  })

  const [warning, setWarning] = useState(false)

  const handleSaveAndNext = () => {
    // Check if required fields are filled
    if (!formData.address || !formData.state || !formData.city || !formData.area || !formData.pincode) {
      setWarning(true)
    } else {
      setWarning(false)
      // Save logic here (API call or local storage etc.)
      console.log('Saved data:', formData)
    }
  }

  return (
    <Card>
      <CardHeader title='Location Information' />
      <CardContent>
        <Grid container spacing={6}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <CustomTextField
              select
              label='Country'
              fullWidth
              value={formData.state}
              onChange={e => setFormData({ ...formData, state: e.target.value })}
              required
            >
              <MenuItem value=''>Select</MenuItem>
              <MenuItem value='India'>India</MenuItem>
              <MenuItem value='Australis'>Australia</MenuItem>
            </CustomTextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <CustomTextField
              select
              label='State'
              fullWidth
              value={formData.state}
              onChange={e => setFormData({ ...formData, state: e.target.value })}
              required
            >
              <MenuItem value=''>Select</MenuItem>
              <MenuItem value='Gujarat'>Gujarat</MenuItem>
              <MenuItem value='Maharashtra'>Maharashtra</MenuItem>
            </CustomTextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <CustomTextField
              select
              label='City'
              fullWidth
              value={formData.city}
              onChange={e => setFormData({ ...formData, city: e.target.value })}
              required
            >
              <MenuItem value=''>Select</MenuItem>
              <MenuItem value='Ahmedabad'>Ahmedabad</MenuItem>
              <MenuItem value='Mumbai'>Mumbai</MenuItem>
            </CustomTextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <CustomTextField
              select
              label='Area'
              fullWidth
              value={formData.area}
              onChange={e => setFormData({ ...formData, area: e.target.value })}
              required
            >
              <MenuItem value=''>Select</MenuItem>
              <MenuItem value='Navrangpura'>Navrangpura</MenuItem>
              <MenuItem value='Bandra'>Bandra</MenuItem>
            </CustomTextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <CustomTextField
              label='Pincode'
              fullWidth
              value={formData.pincode}
              onChange={e => setFormData({ ...formData, pincode: e.target.value })}
              required
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <CustomTextField
              label='Address'
              fullWidth
              multiline
              rows={4}
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <div className='flex items-center gap-4'>
              <Button variant='contained' color='primary' onClick={handleSaveAndNext}>
                Save & Next
              </Button>
              {warning && (
                <Typography color='error'>When Click on Next Button without save, then show warning message</Typography>
              )}
            </div>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default LocationInfo
