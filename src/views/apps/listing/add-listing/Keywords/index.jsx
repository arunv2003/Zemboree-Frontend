'use client'
import { useState, useEffect } from 'react';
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
  IconButton,
  CircularProgress
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useAddListingFormContext } from '@/hooks/useAddListingForm';

const KeywordManager = ({ nextHandle }) => {
  const {
    keywordsFormData,
    keywordsErrors,
    handleKeywordsChange,
    validateKeywords
  } = useAddListingFormContext();

  const [searchTerm, setSearchTerm] = useState('');
  const [filteredKeywords, setFilteredKeywords] = useState([]);
  const [allKeywords, setAllKeywords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchKeywords = async () => {
      setIsLoading(true);
      try {
        // Mock data - replace with API call
        setAllKeywords([
          'Printing Press',
          'Screen Printing',
          'Digital Printing',
          // ... other keywords
        ]);
      } catch (error) {
        console.error('Error fetching keywords:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchKeywords();
  }, []);

  const handleSearch = () => {
    const result = allKeywords.filter(keyword =>
      keyword.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredKeywords(result);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };

  const handleToggleKeyword = (keyword) => {
    const currentKeywords = keywordsFormData.keywords || [];
    if (currentKeywords.includes(keyword)) {
      handleKeywordsChange(
        'keywords',
        currentKeywords.filter(k => k !== keyword)
      );
    } else {
      handleKeywordsChange('keywords', [...currentKeywords, keyword]);
    }
  };

  const handleRemoveKeyword = (keyword, e) => {
    e.stopPropagation();
    const currentKeywords = keywordsFormData.keywords || [];
    handleKeywordsChange(
      'keywords',
      currentKeywords.filter(k => k !== keyword)
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validateKeywords();
    if (!isValid) return;
    console.log('keyword Data:', keywordsFormData)
    nextHandle();
  };

  return (
    <Card component="form" onSubmit={handleSubmit}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          Add Keywords
        </Typography>

        {/* Search Section */}
        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
          <TextField
            fullWidth
            variant="outlined"
            size="small"
            placeholder="Search for keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
            disabled={isLoading}
          />
          <Button
            variant="contained"
            onClick={handleSearch}
            disabled={isLoading || !searchTerm.trim()}
            sx={{ minWidth: 120 }}
          >
            {isLoading ? <CircularProgress size={24} /> : 'Search'}
          </Button>
        </Box>

        {/* Error Message */}
        {keywordsErrors.keywords && (
          <Typography color="error" variant="body2" sx={{ mb: 2 }}>
            {keywordsErrors.keywords}
          </Typography>
        )}

        <Grid container spacing={3}>
          {/* Available Keywords Column */}
          <Grid size={{ xs: 12, md: 6 }} >
            <Typography variant="subtitle1" fontWeight="medium" mb={1}>
              Available Keywords
            </Typography>
            <Box sx={{
              border: 1,
              borderColor: 'divider',
              borderRadius: 1,
              maxHeight: 300,
              overflow: 'auto',
              p: 1
            }}>
              {filteredKeywords.length > 0 ? (
                <List dense>
                  {filteredKeywords.map((keyword) => (
                    <ListItem
                      key={keyword}
                      disablePadding
                      onClick={() => handleToggleKeyword(keyword)}
                      sx={{ cursor: 'pointer' }}
                    >
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={keywordsFormData.keywords?.includes(keyword) || false}
                            onChange={(e) => {
                              e.stopPropagation();
                              handleToggleKeyword(keyword);
                            }}
                            color="primary"
                          />
                        }
                        label={keyword}
                        sx={{ width: '100%', px: 1 }}
                      />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{ p: 2, textAlign: 'center' }}
                >
                  {searchTerm
                    ? 'No matching keywords found'
                    : 'Enter a search term to find keywords'}
                </Typography>
              )}
            </Box>
          </Grid>

          {/* Selected Keywords Column */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="subtitle1" fontWeight="medium" mb={1}>
              Selected Keywords ({keywordsFormData.keywords?.length || 0})
            </Typography>
            <Box sx={{
              border: 1,
              borderColor: 'divider',
              borderRadius: 1,
              minHeight: 300,
              p: 2
            }}>
              {keywordsFormData.keywords?.length > 0 ? (
                <Box sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 1,
                  maxHeight: 280,
                  overflow: 'auto'
                }}>
                  {keywordsFormData.keywords.map((keyword) => (
                    <Box
                      key={keyword}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        bgcolor: 'primary.light',
                        color: 'primary.contrastText',
                        borderRadius: 4,
                        px: 2,
                        py: 0.5
                      }}
                    >
                      <Typography variant="body2" sx={{ mr: 1 }}>
                        {keyword}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={(e) => handleRemoveKeyword(keyword, e)}
                        sx={{ color: 'primary.contrastText' }}
                      >
                        ×
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              ) : (
                <Typography
                  variant="body2"
                  color="textSecondary"
                  sx={{
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  No keywords selected yet
                </Typography>
              )}
            </Box>
          </Grid>
        </Grid>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 4 }}>
          <Button variant="outlined" color="secondary">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isLoading}
          >
            Save & Next
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default KeywordManager;



// 'use client'

// import { useState } from 'react'
// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Checkbox,
//   FormControlLabel,
//   List,
//   ListItem,
//   TextField,
//   Typography,
//   IconButton
// } from '@mui/material'

// import Grid from '@mui/material/Grid2'

// const allKeywords = [
//   'Printing Press',
//   'Screen Printing',
//   'Digital Printing',
//   'Banner Printing',
//   'Offset Printing Press',
//   'Visiting Card Screen Printing',
//   'Marriage Card Printing',
//   'Poster Printing',
//   'Visual Effect',
//   'Flyer Printing',
//   'Bill Book Printing',
//   'Magazine Printing',
//   'Brochure Printing',
//   'Envelope Printing',
//   'Sticker Printing',
//   'T-Shirt Printing'
// ]

// const KeywordManager = () => {
//   const [searchTerm, setSearchTerm] = useState('')
//   const [filteredKeywords, setFilteredKeywords] = useState([])
//   const [selectedKeywords, setSelectedKeywords] = useState([])

//   const handleSearch = () => {
//     const result = allKeywords.filter(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase()))
//     setFilteredKeywords(result)
//   }

//   const handleToggleKeyword = keyword => {
//     if (!selectedKeywords.includes(keyword)) {
//       setSelectedKeywords(prev => [...prev, keyword])
//     }
//   }

//   const handleRemoveKeyword = keyword => {
//     setSelectedKeywords(prev => prev.filter(k => k !== keyword))
//   }

//   return (
//     <Card>
//       <CardContent>
//         <Typography variant='h6' mb={2}>
//           Add Keywords
//         </Typography>

//         <Box display='flex' gap={2} alignItems='center' mb={3}>
//           <TextField
//             placeholder='Enter Related Keyword'
//             value={searchTerm}
//             size='small'
//             onChange={e => setSearchTerm(e.target.value)}
//           />
//           <Button variant='contained' onClick={handleSearch}>
//             Search
//           </Button>
//         </Box>

//         <Grid container spacing={4}>
//           <Grid size={{ xs: 12, sm: 6, md: 4 }}>
//             <Typography variant='subtitle1' mb={1}>
//               Recommended Keywords
//             </Typography>
//             {filteredKeywords.length > 0 ? (
//               <List dense sx={{ maxHeight: 250, overflowY: 'auto', border: '1px solid #ddd', borderRadius: 1 }}>
//                 {filteredKeywords.map((keyword, index) => (
//                   <ListItem key={index} disablePadding>
//                     <FormControlLabel
//                       control={<Checkbox onChange={() => handleToggleKeyword(keyword)} />}
//                       label={keyword}
//                       sx={{ px: 2 }}
//                     />
//                   </ListItem>
//                 ))}
//               </List>
//             ) : (
//               <Typography variant='body2' color='textSecondary'>
//                 No keywords found. Try searching.
//               </Typography>
//             )}
//           </Grid>

//           <Grid size={{ xs: 12, sm: 6 }}>
//             <Typography variant='subtitle1' mb={1}>
//               Added Keywords
//             </Typography>
//             <Box
//               display='flex'
//               flexWrap='wrap'
//               gap={1.5}
//               sx={{
//                 maxHeight: 250,
//                 overflowY: 'auto',
//                 border: '1px solid #ddd',
//                 p: 2,
//                 borderRadius: 1
//               }}
//             >
//               {selectedKeywords.map((keyword, index) => (
//                 <Box
//                   key={index}
//                   display='flex'
//                   alignItems='center'
//                   justifyContent='space-between'
//                   sx={{
//                     backgroundColor: '#f1f1f1',
//                     borderRadius: '16px',
//                     px: 2,
//                     py: 0.5,
//                     minWidth: '45%',
//                     maxWidth: '48%',
//                     wordBreak: 'break-word'
//                   }}
//                 >
//                   <Typography variant='body2' sx={{ flexGrow: 1 }}>
//                     {keyword}
//                   </Typography>
//                   <IconButton size='small' onClick={() => handleRemoveKeyword(keyword)}>
//                     <Typography variant='body2' fontWeight='bold'>
//                       ×
//                     </Typography>
//                   </IconButton>
//                 </Box>
//               ))}
//             </Box>
//           </Grid>
//         </Grid>

//         <Box mt={4} display='flex' gap={2}>
//           <Button variant='outlined'>Cancel</Button>
//           <Button variant='contained' color='primary'>
//             Save & Next
//           </Button>
//         </Box>
//       </CardContent>
//     </Card>
//   )
// }

// export default KeywordManager
