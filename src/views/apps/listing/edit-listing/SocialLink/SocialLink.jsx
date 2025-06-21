'use client'

import { useState, useEffect } from 'react'
import { Box, Button, IconButton, MenuItem, Select, TextField, Typography, Stack } from '@mui/material'
import { useUpdateListingFormContext } from '@/hooks/updateListingForm'
import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'
import { useRouter, useParams } from 'next/navigation'

const SOCIAL_OPTIONS = [
  { label: 'Email', value: 'email' },
  { label: 'Facebook', value: 'facebook' },
  { label: 'Twitter', value: 'twitter' },
  { label: 'Linked In', value: 'linkedIn' }
]

export default function SocialLinksForm() {
  const params = useParams() // Get URL params
  const businessId = params?.id // Extract id parameter
  const [links, setLinks] = useState([{ icon: 'email', url: '' }])
  const [isUpdating, setIsUpdating] = useState(!!businessId)

  const {
    setSocialLinksData,
    // validateSocialLinks,
    allData
  } = useUpdateListingFormContext()
  const router = useRouter()

  // Initialize form with existing data if editing
  useEffect(() => {
    if (businessId && allData?.socialLinksData) {
      const socialLinks = allData.socialLinksData
      const formattedLinks = Object.entries(socialLinks)
        .filter(([key, value]) => value && SOCIAL_OPTIONS.some(opt => opt.value === key))
        .map(([key, value]) => ({ icon: key, url: value }))

      if (formattedLinks.length > 0) {
        setLinks(formattedLinks)
      }
    }
  }, [businessId, allData?.socialLinksData])

  // Rest of your component remains the same...
  const handleSubmit = async (e) => {
    e.preventDefault();

    // const isValid = validateSocialLinks();
    // if (!isValid) return;

    try {
      const socialLinksData = links.reduce((acc, link) => {
        if (link.url.trim()) {
          acc[link.icon] = link.url.trim()
        }
        return acc
      }, {})

      // setSocialLinksData(socialLinksData)

      const payload = {
        companyFormData: allData.companyFormData,
        contactFormData: allData.contactFormData,
        locationFormData: allData.locationFormData,
        url: allData.url,
        displayHours: allData.displayHours,
        businessHours: allData.businessHours,
        paymentOptions: allData.paymentOptions,
        bankerName: allData.bankerName,
        keywordsFormData: allData.keywordsFormData,
        googleMapData: allData.googleMapData,
        socialLinksData: socialLinksData,
        logo: allData.logo,
        coverImage: allData.coverImage,
        businessImages: allData.businessImages
      };

      let res;
      if (businessId) {
        res = await manageBusinessService.updateBusiness(businessId, payload);
      } else {
        res = await manageBusinessService.createBusiness(payload);
      }

      if (res.statusCode === 200 || res.statusCode === 201) {
        toast.success(res.message);
        router.push(`/en/apps/listing/all-listing`);
      } else {
        toast.error(res.message || "Something Went Wrong");
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
      toast.error(errorMessage);
    }
  };

  const handleChange = (index, field, value) => {
    const updated = [...links]
    updated[index][field] = value
    setLinks(updated)
  }

  const addLink = () => {
    setLinks([...links, { icon: 'email', url: '' }])
  }

  const removeLink = index => {
    const updated = [...links]
    updated.splice(index, 1)
    setLinks(updated)
  }

  return (
    <Box p={2} border='1px solid #ccc' borderRadius={2}>
      <Typography variant='h6' mb={2}>
        Social Links
      </Typography>

      {links.map((link, index) => (
        <Stack key={index} direction='row' spacing={2} alignItems='center' mb={1}>
          <Select
            value={link.icon}
            onChange={e => handleChange(index, 'icon', e.target.value)}
            size='small'
            sx={{ width: 120 }}
          >
            {SOCIAL_OPTIONS.map(option => (
              <MenuItem key={option.value} value={option.value}>
                <Stack direction='row' alignItems='center' spacing={1}>
                  {/* {iconMap[option.value]} */}
                  <span>{option.label}</span>
                </Stack>
              </MenuItem>
            ))}
          </Select>

          <TextField
            fullWidth
            size='small'
            placeholder='Enter URL'
            value={link.url}
            onChange={e => handleChange(index, 'url', e.target.value)}
          />

          <IconButton onClick={addLink} color='success'>
            <i className='tabler-plus text-textSecondary' />
          </IconButton>

          <IconButton onClick={() => removeLink(index)} color='error' disabled={links.length <= 1}>
            <i className='tabler-trash text-textSecondary' />
          </IconButton>
        </Stack>
      ))}

      <Box mt={2}>
        <Button variant='contained' color='primary' onClick={handleSubmit}>
          {isUpdating ? 'Update Listing' : 'Create Listing'}
        </Button>
      </Box>
    </Box>
  )
}
