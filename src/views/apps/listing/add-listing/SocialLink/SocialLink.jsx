'use client'

import { Box, Button, TextField, Typography, Stack } from '@mui/material'
import { useAddListingFormContext } from "@/hooks/useAddListingForm"
import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

const SOCIAL_OPTIONS = [
  { label: 'Facebook', value: 'facebook', icon: 'tabler-brand-facebook' },
  { label: 'Twitter', value: 'twitter', icon: 'tabler-brand-twitter' },
  { label: 'Instagram', value: 'instagram', icon: 'tabler-brand-instagram' },
  { label: 'Linked In', value: 'linkedIn', icon: 'tabler-brand-linkedin' },
  { label: 'YouTube', value: 'youTube', icon: 'tabler-brand-youtube' },
  { label: 'Pinterest', value: 'pinterest', icon: 'tabler-brand-pinterest' }
]

export default function SocialLinksForm({ nextHandle }) {


  const { hasPermission } = useAuth()

  const {
    socialLinksData,
    socialLinksErrors,
    handleSocialLinkChange,
    validateSocialLinks,
    allData
  } = useAddListingFormContext()
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const isValid = validateSocialLinks()
    if (!isValid) return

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
      }

      const res = await manageBusinessService.addBusiness(payload)
      if (res.statusCode === 201) {
        toast.success(res.message)
        // router.push(`/all-listing`)
      } else {
        toast.error("Something Went Wrong")
      }
    } catch (error) {
      console.error('Error:', error)
      const errorMessage = error.response?.data?.message || error.message || "Something went wrong"
      toast.error(errorMessage)
    }
  }

  return (
    <Box p={2} border='1px solid #ccc' borderRadius={2}>
      <Typography variant='h6' mb={2}>
        Social Links
      </Typography>

      {socialLinksData.map((link, index) => {
        const iconClass = SOCIAL_OPTIONS.find(opt => opt.value === link.platform)?.icon || 'tabler-link'

        return (
          <Stack key={index} direction='row' spacing={2} alignItems='center' mb={1}>
            {/* Platform Icon */}
            <Box width={40} display='flex' justifyContent='center' alignItems='center'>
              <i className={`${iconClass} text-xl`} />
            </Box>

            {/* URL Input */}
            <TextField
              fullWidth
              size='small'
              placeholder={`Enter URL`}
              value={link.url}
              onChange={e => handleSocialLinkChange(index, 'url', e.target.value)}
              error={!!socialLinksErrors[index]?.url}
              helperText={socialLinksErrors[index]?.url}
            />
          </Stack>
        )
      })}
      {hasPermission("listing_add_listing:add") &&
        <Box mt={5}>
          <Button variant='contained' color='primary' onClick={handleSubmit}>
            Save Business
          </Button>
        </Box>
      }
    </Box>
  )
}
