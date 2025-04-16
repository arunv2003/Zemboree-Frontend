'use client';

import React, { useState } from 'react';
import {
  Container, TextField, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Switch, Box,
  CardHeader
} from '@mui/material';


//  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
  //   <i className='tabler-chevron-right' />
  // </StyledVerticalNavExpandIcon>

const BlogTagsPage = () => {
  const [name, setName] = useState('');
  const [search, setSearch] = useState('');
  const [tags, setTags] = useState([
    { id: 1, name: 'Nutrition', status: true }
  ]);

  const handleSave = () => {
    if (!name.trim()) return;
    setTags([...tags, { id: Date.now(), name: name.trim(), status: true }]);
    setName('');
  };
  const handleToggleStatus = (id) => {
    setTags(tags.map(tag =>
      tag.id === id ? { ...tag, status: !tag.status } : tag
    ));
  };

  const handleDelete = (id) => {
    setTags(tags.filter(tag => tag.id !== id));
  };
  

  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(search.toLowerCase()) ||
    tag.id.toString().includes(search)
  );

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      
      <CardHeader title="Tag Blog" />

      {/* Form */}
      <Box display="flex" gap={2} mb={2}>
        <TextField
        size="small"
          label="Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
        />
      </Box>

      <Box display="flex" gap={2} mb={3}>
      <Button
          variant="contained"
          sx={{ backgroundColor: 'red', color: 'white' }}
          onClick={handleSave}
        >
          Save
        </Button>
        <Button variant="outlined">Cancel</Button>
       
      </Box>

      {/* Search */}
      <Box display="flex" justifyContent="flex-end" alignItems="center" gap={1} mb={2}>
        <TextField
          size="small"
          placeholder="Name/Code"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button variant="contained" size="small">Search</Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Code</strong></TableCell>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredTags.map((tag) => (
              <TableRow key={tag.id}>
                <TableCell>{tag.id}</TableCell>
                <TableCell>{tag.name}</TableCell>
                <TableCell>
                  <Switch
                    checked={tag.status}
                    onChange={() => handleToggleStatus(tag.id)}
                  />
                </TableCell>
                <TableCell>
                  <Button size="small"> <i className='tabler-edit' /></Button> {' '}
                  <Button size="small" color="error" onClick={() => handleDelete(tag.id)}>
                  <i className='tabler-trash' />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {filteredTags.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">No tags found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default BlogTagsPage;
