'use client'

import { Box, Button, IconButton, MenuItem, Select, TextField, Typography, Stack } from '@mui/material'
import { useAddListingFormContext } from "@/hooks/useAddListingForm"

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
    validateSocialLinks
  } = useAddListingFormContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const isValid = validateSocialLinks()
    if (!isValid) return
    console.log(socialLinksData, "asdf asdf asdf")
    nextHandle()
  }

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

      <Box mt={2}>
        <Button variant='contained' color='primary' onClick={handleSubmit}>
          Save & Next
        </Button>
      </Box>
    </Box>
  )
}
