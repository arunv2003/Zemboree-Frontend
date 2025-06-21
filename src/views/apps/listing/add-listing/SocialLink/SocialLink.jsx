'use client'

import { Box, Button, TextField, Typography, Stack, InputAdornment } from '@mui/material'
import { useAddListingFormContext } from "@/hooks/useAddListingForm"
import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'

const SOCIAL_OPTIONS = [
  { label: 'Facebook', value: 'facebook', icon: 'tabler-brand-facebook', placeholder: 'https://facebook.com/your_user_name' },
  { label: 'Twitter', value: 'twitter', icon: 'tabler-brand-twitter', placeholder: 'https://x.com/your_user_name' },
  { label: 'Instagram', value: 'instagram', icon: 'tabler-brand-instagram', placeholder: 'https://instagram.com/your_user_name' },
  { label: 'Linked In', value: 'linkedIn', icon: 'tabler-brand-linkedin', placeholder: 'https://linkedin.com/your_user_name' },
  { label: 'YouTube', value: 'youTube', icon: 'tabler-brand-youtube', placeholder: 'https://youtube.com/your_user_name' },
  { label: 'Pinterest', value: 'pinterest', icon: 'tabler-brand-pinterest', placeholder: 'https://pinterest.com/your_user_name' }
]


export default function SocialLinksForm({ nextHandle }) {


  const { hasPermission } = useAuth()

  const {
    socialLinksData,
    // socialLinksErrors,
    handleSocialLinkChange,
    // validateSocialLinks,
    allData
  } = useAddListingFormContext()
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    // const isValid = validateSocialLinks()
    // if (!isValid) return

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
        const platformOption = SOCIAL_OPTIONS.find(opt => opt.value === link.platform)
        const iconClass = platformOption?.icon || 'tabler-link'

        const baseUrlMap = {
          facebook: 'https://facebook.com/',
          twitter: 'https://x.com/',
          instagram: 'https://instagram.com/',
          linkedIn: 'https://linkedin.com/',
          youTube: 'https://youtube.com/',
          pinterest: 'https://pinterest.com/'
        }

        const baseUrl = baseUrlMap[link.platform] || 'https://'

        // Get only the username from the full URL
        const username = link.url?.replace(baseUrl, '') || ''

        const handleUsernameChange = (e) => {
          const fullUrl = baseUrl + e.target.value
          handleSocialLinkChange(index, 'url', fullUrl)
        }

        return (
          <Stack key={index} direction='row' spacing={2} alignItems='center' mb={1}>
            <Box width={40} display='flex' justifyContent='center' alignItems='center'>
              <i className={`${iconClass} text-xl`} />
            </Box>

            <TextField
              fullWidth
              size='small'
              placeholder='your_user_name'
              value={username}
              onChange={handleUsernameChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    {baseUrl}
                  </InputAdornment>
                )
              }}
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
