'use client'

import { useState } from 'react'
// import { IconMail, IconBrandFacebook, IconBrandTwitter } from '@tabler/icons-react'
import { Box, Button, IconButton, MenuItem, Select, TextField, Typography, Stack } from '@mui/material'
// import { Delete, Add } from '@mui/icons-material'

// const iconMap = {
//   email: <IconMail size={20} />,
//   facebook: <IconBrandFacebook size={20} />,
//   twitter: <IconBrandTwitter size={20} />
// }

const SOCIAL_OPTIONS = [
  { label: 'Email', value: 'email' },
  { label: 'Facebook', value: 'facebook' },
  { label: 'Twitter', value: 'twitter' },
  { label: 'Linked In', value: 'linkedIn' }
]

export default function SocialLinksForm() {
  const [links, setLinks] = useState([{ icon: 'email', url: '' }])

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
        <Button variant='contained' color='primary'>
          Finish
        </Button>
      </Box>
    </Box>
  )
}
