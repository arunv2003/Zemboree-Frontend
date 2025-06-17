'use client'

import { Box, Button, IconButton, MenuItem, Select, TextField, Typography, Stack } from '@mui/material'
import { useAddListingFormContext } from "@/hooks/useAddListingForm"
import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'

const SOCIAL_OPTIONS = [
  { label: 'Email', value: 'email' },
  { label: 'Facebook', value: 'facebook' },
  { label: 'Twitter', value: 'twitter' },
  { label: 'Linked In', value: 'linkedIn' }
]

export default function SocialLinksForm({ nextHandle }) {
  const {
    socialLinksData,
    socialLinksErrors,
    handleSocialLinkChange,
    addSocialLink,
    removeSocialLink,
    validateSocialLinks,
    allData
  } = useAddListingFormContext()
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(allData, "allData");

    const isValid = validateSocialLinks();
    if (!isValid) return;

    try {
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
        socialLinksData: allData.socialLinksData,
        logo: allData.logo,
        coverImage: allData.coverImage,
        businessImages: allData.businessImages
      };

      const res = await manageBusinessService.addBusiness(payload);
      if (res.statusCode === 201) {
        toast.success(res.message);
        // router.push(`/all-listing`)
      } else {
        toast.error("Something Went Wrong");
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
      toast.error(errorMessage);
    }
  };



  return (
    <Box p={2} border='1px solid #ccc' borderRadius={2}>
      <Typography variant='h6' mb={2}>
        Social Links
      </Typography>

      {socialLinksData.map((link, index) => (
        <Stack key={index} direction='row' spacing={2} alignItems='center' mb={1}>
          <Select
            value={link.platform}
            onChange={e => handleSocialLinkChange(index, 'platform', e.target.value)}
            size='small'
            sx={{ width: 120 }}
          >
            {SOCIAL_OPTIONS.map(option => (
              <MenuItem key={option.value} value={option.value}>
                <Stack direction='row' alignItems='center' spacing={1}>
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
            onChange={e => handleSocialLinkChange(index, 'url', e.target.value)}
            error={!!socialLinksErrors[index]?.url}
            helperText={socialLinksErrors[index]?.url}
          />

          <IconButton onClick={addSocialLink} color='success'>
            <i className='tabler-plus text-textSecondary' />
          </IconButton>

          <IconButton
            onClick={() => removeSocialLink(index)}
            color='error'
            disabled={socialLinksData.length <= 1}
          >
            <i className='tabler-trash text-textSecondary' />
          </IconButton>
        </Stack>
      ))}

      <Box mt={5}>
        <Button variant='contained' color='primary' onClick={handleSubmit}>
          Save Business
        </Button>
      </Box>
    </Box>
  )
}
