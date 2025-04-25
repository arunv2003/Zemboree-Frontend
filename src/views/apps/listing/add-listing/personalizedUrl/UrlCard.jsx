'use client'

import { useState } from 'react'
import { Box, Button, Card, CardContent, FormHelperText, TextField, Typography, Alert } from '@mui/material'

const PersonalizedUrlForm = () => {
  const [url, setUrl] = useState('')
  const [urlAvailable, setUrlAvailable] = useState(false)
  const [urlSaved, setUrlSaved] = useState(false)
  const [showWarning, setShowWarning] = useState(false)

  const handleCheckAvailability = () => {
    if (url.trim() !== '') {
      // Mock check - replace with actual API call
      setUrlAvailable(true)
      setUrlSaved(false)
      setShowWarning(false)
    }
  }

  const handleSave = () => {
    if (urlAvailable) {
      setUrlSaved(true)
      setShowWarning(false)
    }
  }

  const handleNext = () => {
    if (!urlSaved) {
      setShowWarning(true)
    } else {
      console.log('Proceed to next step...')
    }
  }

  return (
    <Card>
      <CardContent>
        <Typography variant='h6' mb={2}>
          Personalized URL
        </Typography>

        <Typography variant='body2' mb={1}>
          Your Current FREE Catalog URL is: <strong>https://www.happiningads.com/company/6987354</strong>
        </Typography>

        <Box display='flex' gap={2} alignItems='center' mb={2}>
          <Typography>https://www.happiningads.com/</Typography>
          <TextField
            size='small'
            placeholder='xyzcompany'
            value={url}
            onChange={e => setUrl(e.target.value)}
          />
          <Button variant='contained' color='primary' onClick={handleCheckAvailability}>
            Check Availability
          </Button>
        </Box>

        <FormHelperText sx={{ color: 'error.main', mb: 2 }}>
          Note: You will not be able to edit or transfer this personalized URL once you set it.
        </FormHelperText>

        {urlAvailable && (
          <Alert severity='success' sx={{ mb: 3 }}>
            🎉 Congratulations! <strong>https://www.happiningads.com/{url}</strong> is available.
            <br />
            Click on <strong>"Save"</strong> to make this FREE Catalog URL.
          </Alert>
        )}

        {showWarning && (
          <Alert severity='warning' sx={{ mb: 3 }}>
            ⚠️ Please save the personalized URL before proceeding to the next step.
          </Alert>
        )}

        <Box display='flex' gap={2}>
          <Button variant='outlined' color='secondary'>
            Skip
          </Button>
          <Button variant='contained' color='primary' onClick={handleNext}>
            Save & Next
          </Button>
          {urlAvailable && !urlSaved && (
            <Button variant='contained' color='success' onClick={handleSave}>
              Save
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}

export default PersonalizedUrlForm
