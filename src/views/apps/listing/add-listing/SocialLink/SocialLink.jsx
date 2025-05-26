'use client'

import { Box, Button, IconButton, MenuItem, Select, TextField, Typography, Stack } from '@mui/material'
import { useAddListingFormContext } from "@/hooks/useAddListingForm"
import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(allData, "allData");

    const isValid = validateSocialLinks();
    if (!isValid) return;

    try {
      const formData = new FormData();

      // Append all text fields as strings
      formData.append("companyFormData", JSON.stringify(allData.companyFormData));
      formData.append("contactFormData", JSON.stringify(allData.contactFormData));
      formData.append("locationFormData", JSON.stringify(allData.locationFormData));
      // formData.append("urlFormData", JSON.stringify(allData.urlFormData));
      formData.append("url", allData.url || "wewewe.com");
      formData.append("displayHours", JSON.stringify(allData.displayHours));
      formData.append("businessHours", JSON.stringify(allData.businessHours));
      formData.append("paymentOptions", JSON.stringify(allData.paymentOptions));
      formData.append("bankerName", allData.bankerName);
      formData.append("keywordsFormData", JSON.stringify(allData.keywordsFormData));
      formData.append("googleMapData", JSON.stringify(allData.googleMapData));
      formData.append("socialLinksData", JSON.stringify(allData.socialLinksData));
      formData.append("password", JSON.stringify(allData.passwordData));

      // Append files
      if (allData.logo) formData.append("logo", allData.logo);
      if (allData.coverImage) formData.append("coverImage", allData.coverImage);

      if (allData.businessImages && allData.businessImages.length > 0) {
        allData.businessImages.forEach((img) => {
          formData.append("businessImages", img); // Note: field name must match multer's array()
        });
      }

      const res = await manageBusinessService.addBusiness(formData);
      console.log(res, "res res");

      if (res.statusCode === 201) {
        toast.success(res.message);
        formData.onSuccess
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
