import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Typography,
  TextField,
  Button,
  Box,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import SaveIcon from '@mui/icons-material/Save';
import { Grid } from '@mui/system';

const KeywordListing = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [addedKeywords, setAddedKeywords] = useState([]);

  // Sample data for keywords
  const allKeywords = [
    { name: 'Printing Press', count: 54112, id: 1 },
    { name: 'Screen Printing', count: 124, id: 2 },
    { name: 'Digital Printing', count: 268, id: 3 },
    { name: 'Banner Printing', count: 365, id: 4 },
    { name: 'Offset Printing Press', count: 512, id: 5 },
    { name: 'Visiting Card Screen Printing', count: 452, id: 6 },
    { name: 'Marriage Card Printing', count: 102, id: 7 },
    { name: 'Poster Printing', count: 7854, id: 8 },
  ];

  const handleKeywordToggle = (keyword) => {
    const isSelected = selectedKeywords.some(k => k.id === keyword.id);
    if (isSelected) {
      setSelectedKeywords(selectedKeywords.filter(k => k.id !== keyword.id));
    } else {
      setSelectedKeywords([...selectedKeywords, keyword]);
    }
  };

  const handleAddKeywords = () => {
    setAddedKeywords([...addedKeywords, ...selectedKeywords]);
    setSelectedKeywords([]);
  };

  const handleRemoveKeyword = (id) => {
    setAddedKeywords(addedKeywords.filter(k => k.id !== id));
  };

  const handleSave = () => {
    console.log("Saved Keywords:", addedKeywords);
    // You can add additional save logic here, like API calls
  };

  const filteredKeywords = allKeywords.filter(keyword =>
    keyword.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card className="max-w-4xl mx-auto my-6 shadow-none">
      <CardHeader
        title="Banner Listing ID: BAN-12578"
        titleTypographyProps={{ variant: 'h5', fontWeight: 'bold' }}
      />

      <CardContent>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 12 }}>
            <TextField
              fullWidth
              label="Enter Related Keyword"
              placeholder="eg. Printing Press"
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Grid>

          {/* Keywords Section */}
          <Grid size={{ xs: 12, md: 12 }}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  Keywords
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>200 Records</strong> are recommended for your business and click Search.
                </Typography>

                <Grid container spacing={2}>
                  {filteredKeywords.map((keyword) => (
                    <Grid size={{ xs: 12, md: 6 }} key={keyword.id}>
                      <Box display="flex" alignItems="center">
                        <Checkbox
                          checked={selectedKeywords.some(k => k.id === keyword.id)}
                          onChange={() => handleKeywordToggle(keyword)}
                          color="primary"
                        />
                        <Typography>
                          <strong>{keyword.name}</strong> ({keyword.count})
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          <Grid item xs={12}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Typography variant="body2" color="text.secondary" fontStyle="italic">
                Note: Red Keywords not belonging to your business meta category
              </Typography>
              
              <Box display="flex" alignItems="center" gap={2}>
                <Typography variant="body2" color="text.secondary">
                  {addedKeywords.length} Business keyword Added
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  endIcon={<AddIcon />}
                  disabled={selectedKeywords.length === 0}
                  onClick={handleAddKeywords}
                >
                  Add Selected
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* Added Keywords Section */}
          <Grid size={{ xs: 12, md: 12 }}>
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  Added Keywords
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>200 Records</strong> are recommended for your business and click Search.
                </Typography>

                {addedKeywords.length > 0 ? (
                  <List dense>
                    {addedKeywords.map((keyword) => (
                      <ListItem key={keyword.id} divider>
                        <Checkbox checked color="primary" />
                        <ListItemText
                          primary={<strong>{keyword.name}</strong>}
                          secondary="(x)"
                        />
                        <ListItemSecondaryAction>
                          <IconButton
                            edge="end"
                            color="error"
                            onClick={() => handleRemoveKeyword(keyword.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </ListItemSecondaryAction>
                      </ListItem>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2" color="text.secondary" fontStyle="italic">
                    No keywords added yet
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>

            <Box className='w-full'>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSave}
                disabled={addedKeywords.length === 0}
              >
                Save 
              </Button>
            </Box>
    
        </Grid>
      </CardContent>
    </Card>
  );
};

export default KeywordListing;
