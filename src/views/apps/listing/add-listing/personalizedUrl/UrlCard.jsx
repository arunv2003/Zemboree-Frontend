'use client'

import { useState } from 'react'
import { Box, Button, Card, CardContent, FormHelperText, TextField, Typography, Alert } from '@mui/material'
import { useAddListingFormContext } from '@/hooks/useAddListingForm'
import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'

const PersonalizedUrlForm = ({ nextHandle }) => {

  const {
    urlFormData,
    urlErrors,
    handleUrlChange,
    validateUrl,
  } = useAddListingFormContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const isVAlid = validateUrl()
    if (!isVAlid) return
    console.log('url Data:', urlFormData)
    nextHandle()
  }

  const [url, setUrl] = useState('')
  const [urlAvailable, setUrlAvailable] = useState(false)
  const [urlSaved, setUrlSaved] = useState(false)
  const [showWarning, setShowWarning] = useState(false)

  const handleCheckAvailability = async () => {
    const urlToCheck = urlFormData.url?.trim()
    if (urlToCheck) {
      try {
        const response = await manageBusinessService.checkUrlAvailability(urlToCheck)
        console.log(response, "response response");

        if (response.available) {
          setUrl(urlToCheck)
          setUrlAvailable(true)
          setUrlSaved(false)
          setShowWarning(false)
        } else {
          setUrlAvailable(false)
          setUrlSaved(false)
          setShowWarning(response?.message)
          toast.error("URL Is Already Taken")
        }
      } catch (err) {
        console.error('Error checking URL availability:', err)
      }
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
      <CardContent component="form" onSubmit={handleSubmit}>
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
            placeholder='Ex: /peter-parker'
            name={url}
            value={urlFormData.url}
            onChange={handleUrlChange('url')}
            error={!!urlErrors.url}
            helperText={urlErrors.url}
          />
          <Button type='submit' variant='contained' color='primary' onClick={handleCheckAvailability}>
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
            ⚠️ This URL is Already Taken, Please Check With Another Url .
          </Alert>
        )}

        <Box display='flex' gap={2}>
          {/* <Button variant='contained' color='primary' onClick={handleNext}>
            Save & Next
          </Button> */}
          {/* {urlAvailable && !urlSaved && ( */}
          <Button variant='contained' color='primary' onClick={handleSubmit}>
            Save
          </Button>
          {/* )} */}
        </Box>
      </CardContent>
    </Card>
  )
}

export default PersonalizedUrlForm
