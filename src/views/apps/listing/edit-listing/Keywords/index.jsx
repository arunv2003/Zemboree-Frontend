'use client'

import { useState, useEffect } from 'react'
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
} from '@mui/material'

import Grid from '@mui/material/Grid2'
import { useUpdateListingFormContext } from '@/hooks/updateListingForm';
import KeywordService from '@/services/keywords/createKeywordService';

const KeywordManager = ({ nextHandle }) => {
  const {
    keywordsFormData,
    keywordsErrors,
    handleKeywordsChange,
    validateKeywords
  } = useUpdateListingFormContext();
  console.log(keywordsFormData, "keywordsFormData keywordsFormData");

  const [searchTerm, setSearchTerm] = useState('');
  const [filteredKeywords, setFilteredKeywords] = useState([]);
  const [allKeywords, setAllKeywords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchKeywords = async () => {
      setIsLoading(true);
      try {
        const response = await KeywordService.getKeyword();
        let keywordNames = [];

        if (response.success && response.data) {
          keywordNames = response.data.map(keyword => keyword.name);
        }

        // Merge selected keywords if they aren't in the list
        const selectedKeywords = keywordsFormData.keywords || [];
        const merged = Array.from(new Set([...keywordNames, ...selectedKeywords]));

        setAllKeywords(merged);
      } catch (error) {
        console.error('Error:', error);
        const fallback = [
          'Printing Press',
          'Screen Printing',
          'Digital Printing',
          'Offset Printing',
          'Flexographic Printing'
        ];
        const selectedKeywords = keywordsFormData.keywords || [];
        const merged = Array.from(new Set([...fallback, ...selectedKeywords]));
        setAllKeywords(merged);
      } finally {
        setIsLoading(false);
      }
    };

    fetchKeywords();
  }, []);


  // useEffect(() => {
  //   const fetchKeywords = async () => {
  //     setIsLoading(true);
  //     try {
  //       const response = await KeywordService.getKeyword();
  //       if (response.success && response.data) {
  //         // Extract the name field from each keyword object
  //         const keywordNames = response.data.map(keyword => keyword.name);
  //         setAllKeywords(keywordNames);
  //       }
  //     } catch (error) {
  //       console.error('Error:', error);
  //       setAllKeywords([
  //         'Printing Press',
  //         'Screen Printing',
  //         'Digital Printing',
  //         'Offset Printing',
  //         'Flexographic Printing'
  //       ]);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };
  //   fetchKeywords();
  // }, []);

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredKeywords([]);
      return;
    }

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
    console.log('keyword Data:', keywordsFormData);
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
          <Grid size={{ xs: 12, md: 6 }}>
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
            <Box
              sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
                minHeight: 300,
                p: 2
              }}
            >
              {keywordsFormData.keywords?.length > 0 ? (
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1,
                    maxHeight: 280,
                    overflow: 'auto'
                  }}
                >
                  {keywordsFormData.keywords.map((keyword) => (
                    <Box
                      key={keyword}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        // bgcolor: 'primary.light',
                        color: 'common.white',   // all text in this Box will default to white
                        borderRadius: 4,
                        border: '2px solid gray',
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
                        sx={{ color: 'common.gray' }} // <-- FIXED to white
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
          {/* <Button variant="outlined" color="secondary">
            Cancel
          </Button> */}
          {/* <Button
            type="submit"
            variant="contained"
            color="primary"
            disabled={isLoading}
          >
            Save
          </Button> */}
        </Box>
      </CardContent>
    </Card>
  );
};

export default KeywordManager
