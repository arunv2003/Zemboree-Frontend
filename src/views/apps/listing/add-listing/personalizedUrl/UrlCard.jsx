'use client'

import { useEffect, useState } from 'react'
import { Box, Button, Card, CardContent, FormHelperText, TextField, Typography, Alert, List, ListItem, ListItemButton, ListItemText, Chip } from '@mui/material'
import { useAddListingFormContext } from '@/hooks/useAddListingForm'
import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'

const PersonalizedUrlForm = ({ nextHandle }) => {

  const {
    urlFormData,
    urlErrors,
    handleUrlChange,
    validateUrl,
    companyFormData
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
  const [isChecking, setIsChecking] = useState(false)
  const [suggestions, setSuggestions] = useState([])

    const handleCheckAvailability = async (suggestionCheck = false ,  suggestionURL="") => {
    const urlToCheck = suggestionCheck ? suggestionURL?.trim() : urlFormData.url?.trim()
    if (urlToCheck && !isChecking) {
      try {
        setIsChecking(true)
        // Clear previous suggestions when checking new URL
        setSuggestions([])
        const response = await manageBusinessService.checkUrlAvailability(urlToCheck)

        if (response.available) {
          setSuggestions(response.suggestions || [])
          setUrl(urlToCheck)
          setUrlAvailable(true)
          setUrlSaved(false)
          setShowWarning(false)
        } else {
          setUrlAvailable(false)
          setUrlSaved(false)
          setShowWarning(response?.message)
          // Show suggestions if available
          setSuggestions(response.suggestions || [])
          toast.error("URL Is Already Taken")
        }
      } catch (err) {
        console.error('Error checking URL availability:', err)
        toast.error('Failed to check URL availability')
      } finally {
        setIsChecking(false)
      }
    }
  }


  const handleUrlInputChange = (e) => {
    handleUrlChange('url')(e)
    // Clear suggestions when user starts typing
    if (suggestions.length > 0) {
      setSuggestions([])
    }
    // Clear previous availability states
    setUrlAvailable(false)
    setUrlSaved(false)
    setShowWarning(false)
  }

  const handleSuggestionSelect = async (suggestion) => {
    console.log('selected suggestion:', suggestion);
    setUrl(suggestion)
    
    // Update the URL field with the selected suggestion
    handleUrlChange('url')({ target: { value: suggestion } })

    // Clear previous states
    setUrlAvailable(false)
    setUrlSaved(false)
    setShowWarning(false)
    setSuggestions([])

    // Small delay to ensure state is updated before checking availability
    // setTimeout(() => {
      handleCheckAvailability(true, suggestion)
    // }, 100)
  }

  useEffect(() => {
    if (companyFormData.companyName) {
      const generatedUrl = companyFormData.companyName.toLowerCase().replace(/\s+/g, '-')
      handleUrlChange('url')({ target: { value: generatedUrl } })
      // Small delay to ensure state is updated before checking availability
      setTimeout(() => {
        handleCheckAvailability()
      }, 100)
    }
  }, [companyFormData.companyName])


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
            onChange={handleUrlInputChange}
            error={!!urlErrors.url}
            helperText={urlErrors.url}
          />
          <Button
            type='button'
            variant='contained'
            color='primary'
            onClick={() => handleCheckAvailability(false , urlFormData.url)}
            disabled={!urlFormData.url?.trim() || isChecking}
          >
            {isChecking ? 'Checking...' : 'Check Availability'}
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
            This URL is Already Taken, Please Check With Another Url .
          </Alert>
        )}

        {suggestions.length > 0 && (
          <Box sx={{ mb: 3 }}>
            <Typography variant='body2' sx={{ mb: 1, fontWeight: 'bold' }}>
              💡 Suggested alternatives:
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {suggestions.map((suggestion, index) => (
                <Chip
                  key={index}
                  label={suggestion}
                  onClick={() => handleSuggestionSelect(suggestion)}
                  variant="outlined"
                  color="primary"
                  sx={{
                    cursor: 'pointer',
                    '&:hover': {
                      backgroundColor: 'primary.main',
                      color: 'white'
                    }
                  }}
                />
              ))}
            </Box>
            <Typography variant='caption' sx={{ mt: 1, display: 'block', color: 'text.secondary' }}>
              Click on any suggestion to select it and check availability
            </Typography>
          </Box>
        )}

        {!urlAvailable && !showWarning && urlFormData.url?.trim() && !isChecking && suggestions.length === 0 && (
          <Typography variant='body2' sx={{ mb: 2, color: 'text.secondary' }}>
            Enter a URL and click "Check Availability" to see suggestions if it's taken.
          </Typography>
        )}

        {/* <Box display='flex' gap={2}>
          <Button variant='contained' color='primary' onClick={handleSubmit}>
            Save
          </Button>
        </Box> */}
      </CardContent>
    </Card>
  )
}

export default PersonalizedUrlForm
