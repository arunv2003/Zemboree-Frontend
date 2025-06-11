import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Checkbox,
  Grid,
  Button,
  IconButton,
  Divider,
  Box,
  TextField
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const KeywordManager = () => {
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [addedKeywords, setAddedKeywords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const allKeywords = [
    { id: 1, name: 'Printing Press', count: 54112 },
    { id: 2, name: 'Offset Printing Press', count: 512 },
    { id: 3, name: 'Screen Printing', count: 124 },
    { id: 4, name: 'Visiting Card Screen Printing', count: 452 },
    { id: 5, name: 'Digital Printing', count: 268 },
    { id: 6, name: 'Marriage Card Printing', count: 102 },
    { id: 7, name: 'Banner Printing', count: 365 },
    { id: 8, name: 'Poster Printing', count: 7854 },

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
    const newKeywords = selectedKeywords.filter(
      selected => !addedKeywords.some(
        added => added.name.toLowerCase() === selected.name.toLowerCase()
      )
    );
    setAddedKeywords([...addedKeywords, ...newKeywords]);
    setSelectedKeywords([]);
  };

  const handleRemoveKeyword = (keywordToRemove) => {
    setAddedKeywords(addedKeywords.filter(keyword => keyword.id !== keywordToRemove.id));
  };

  const filteredKeywords = allKeywords.filter(keyword =>
    keyword.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto my-8 p-4">
      <Grid container spacing={3} className='flex flex-col gap-5'>
        {/* Available Keywords Card */}
        <Grid size={{ xs: 12, md: 12 }}>
          <Card className="shadow-sm">
            <CardContent>
              <Typography variant="h6" component="h2" gutterBottom className="font-bold">
                Keywords
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                <strong>200 Records</strong> are recommended for your business and click Search.
              </Typography>

              <TextField
                label="Search Keywords"
                variant="outlined"
                size="small"
                fullWidth
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="my-4"
              />

              <Divider className="mb-4" />

              <div className="max-h-96 overflow-y-auto">
                {filteredKeywords.length > 0 ? (
                  <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                    {filteredKeywords.map((keyword) => (
                      <div key={keyword.id} className="flex items-start">
                        <Checkbox
                          checked={selectedKeywords.some(k => k.id === keyword.id)}
                          onChange={() => handleKeywordToggle(keyword)}
                          color="primary"
                        />
                        <Typography className="flex-grow">
                          {keyword.name} <span className="text-gray-500">({keyword.count})</span>
                        </Typography>
                      </div>
                    ))}
                  </div>

                ) : (
                  <Typography variant="body2" color="textSecondary" className="italic">
                    No keywords found.
                  </Typography>
                )}
              </div>

              <Box mt={2} display="flex" justifyContent="flex-end">
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleAddKeywords}
                  disabled={selectedKeywords.length === 0}
                >
                  Add Selected
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Added Keywords Card */}
        <Grid size={{ xs: 12, md: 12 }}>
          <Card className="shadow-sm h-full ">
            <CardContent className="h-full flex flex-col">
              <Typography variant="h6" component="h2" gutterBottom className="font-bold">
                Added Keywords
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                <strong>200 Records</strong> are recommended for your business and click Search.
              </Typography>

              <Divider className="my-4" />

              <div className="grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                {addedKeywords.length > 0 ? (
                  addedKeywords.map((keyword) => (
                    <div key={keyword.id} className="flex items-center justify-between">
                      <Typography className="truncate">{keyword.name}</Typography>
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveKeyword(keyword)}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    </div>
                  ))
                ) : (
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    className="italic col-span-2"
                  >
                    No keywords added yet.
                  </Typography>
                )}
              </div>


              <Box mt={2}>
                <Typography variant="caption" color="textSecondary" className="block">
                  Note: <span className="text-red-500">Red Keywords</span> not belonging to your business meta category
                </Typography>

                <Divider className="my-4" />

                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2">
                    <strong>{addedKeywords.length}</strong> Business keyword Added
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
};

export default KeywordManager;
