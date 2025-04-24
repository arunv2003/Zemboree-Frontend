'use client'

import { useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
  TextField,
  Typography,
  IconButton
} from '@mui/material'

import Grid from '@mui/material/Grid2'

const allKeywords = [
  'Printing Press',
  'Screen Printing',
  'Digital Printing',
  'Banner Printing',
  'Offset Printing Press',
  'Visiting Card Screen Printing',
  'Marriage Card Printing',
  'Poster Printing',
  'Visual Effect',
  'Flyer Printing',
  'Bill Book Printing',
  'Magazine Printing',
  'Brochure Printing',
  'Envelope Printing',
  'Sticker Printing',
  'T-Shirt Printing'
]

const KeywordManager = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filteredKeywords, setFilteredKeywords] = useState([])
  const [selectedKeywords, setSelectedKeywords] = useState([])

  const handleSearch = () => {
    const result = allKeywords.filter(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()))
    setFilteredKeywords(result)
  }

  const handleToggleKeyword = keyword => {
    if (!selectedKeywords.includes(keyword)) {
      setSelectedKeywords(prev => [...prev, keyword])
    }
  }

  const handleRemoveKeyword = keyword => {
    setSelectedKeywords(prev => prev.filter(k => k !== keyword))
  }

  return (
    <Card>
      <CardContent>
        <Typography variant='h6' mb={2}>
          Add Keywords
        </Typography>

        <Box display='flex' gap={2} alignItems='center' mb={3}>
          <TextField
            placeholder='Enter Related Keyword'
            value={searchTerm}
            size='small'
            onChange={e => setSearchTerm(e.target.value)}
          />
          <Button variant='contained' onClick={handleSearch}>
            Search
          </Button>
        </Box>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant='subtitle1' mb={1}>
              Recommended Keywords
            </Typography>
            {filteredKeywords.length > 0 ? (
              <List dense sx={{ maxHeight: 250, overflowY: 'auto', border: '1px solid #ddd', borderRadius: 1 }}>
                {filteredKeywords.map((keyword, index) => (
                  <ListItem key={index} disablePadding>
                    <FormControlLabel
                      control={<Checkbox onChange={() => handleToggleKeyword(keyword)} />}
                      label={keyword}
                      sx={{ px: 2 }}
                    />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Typography variant='body2' color='textSecondary'>
                No keywords found. Try searching.
              </Typography>
            )}
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant='subtitle1' mb={1}>
              Added Keywords
            </Typography>
            <Box
              display='flex'
              flexWrap='wrap'
              gap={1.5}
              sx={{
                maxHeight: 250,
                overflowY: 'auto',
                border: '1px solid #ddd',
                p: 2,
                borderRadius: 1
              }}
            >
              {selectedKeywords.map((keyword, index) => (
                <Box
                  key={index}
                  display='flex'
                  alignItems='center'
                  justifyContent='space-between'
                  sx={{
                    backgroundColor: '#f1f1f1',
                    borderRadius: '16px',
                    px: 2,
                    py: 0.5,
                    minWidth: '45%',
                    maxWidth: '48%',
                    wordBreak: 'break-word'
                  }}
                >
                  <Typography variant='body2' sx={{ flexGrow: 1 }}>
                    {keyword}
                  </Typography>
                  <IconButton size='small' onClick={() => handleRemoveKeyword(keyword)}>
                    <Typography variant='body2' fontWeight='bold'>
                      ×
                    </Typography>
                  </IconButton>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Box mt={4} display='flex' gap={2}>
          <Button variant='outlined'>Cancel</Button>
          <Button variant='contained' color='primary'>
            Save & Next
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

export default KeywordManager
