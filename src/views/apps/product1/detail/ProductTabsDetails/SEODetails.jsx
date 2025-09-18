'use client'

import { useState } from 'react'

// MUI
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid2'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import CustomTextField from '@/@core/components/mui/TextField'


const SEODetails = ({ hasVariants = false, attributeList = [] }) => {
  const [formData, setFormData] = useState({
    metaTitle: '',
    description: '',
    slug: ''
  })

  const [selectedAttributes, setSelectedAttributes] = useState({})

  const handleAttributeChange = (id, value) => {
    setSelectedAttributes(prev => ({ ...prev, [id]: value }))
  }

  return (
    <>
      {!hasVariants && (
        <Card>
          <CardHeader title='SEO Details' />
          <CardContent>
            <Grid container spacing={6} className='mbe-6'>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label='Meta Title *'
                  placeholder='Enter Meta Title'
                  value={formData.metaTitle}
                  onChange={e =>
                    setFormData(prev => ({ ...prev, metaTitle: e.target.value }))
                  }
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label='Description *'
                  placeholder='Enter Description'
                  value={formData.description}
                  onChange={e =>
                    setFormData(prev => ({ ...prev, description: e.target.value }))
                  }
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <CustomTextField
                  fullWidth
                  label='Slug *'
                  placeholder='Enter Slug'
                  value={formData.slug}
                  onChange={e =>
                    setFormData(prev => ({ ...prev, slug: e.target.value }))
                  }
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {attributeList.length > 0 && (
        <Card>
          <CardHeader title='Related Attributes' />
          <CardContent>
            <Grid container spacing={3}>
              {attributeList.map(attribute => (
                <Grid size={{ xs: 12, sm: 6 }} key={attribute._id}>
                  <FormControl fullWidth>
                    <InputLabel>
                      {attribute.name}
                      {attribute.mandatory && ' *'}
                    </InputLabel>
                    <Select
                      value={selectedAttributes[attribute._id] || ''}
                      label={`${attribute.name}${attribute.mandatory ? ' *' : ''}`}
                      onChange={e =>
                        handleAttributeChange(attribute._id, e.target.value)
                      }
                    >
                      {attribute.values.map(value => (
                        <MenuItem key={value._id || value.text} value={value.text}>
                          {value.text}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      )}
    </>
  )
}

export default SEODetails
