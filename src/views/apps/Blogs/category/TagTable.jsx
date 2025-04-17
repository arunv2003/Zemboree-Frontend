'use client';

import React, { useState } from 'react';
import {
  Container, TextField, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Switch, Box,
  CardHeader,
  Card, CardContent,
} from '@mui/material';
import { Grid } from '@mui/system';



//  <StyledVerticalNavExpandIcon open={open} transitionDuration={transitionDuration}>
//   <i className='tabler-chevron-right' />
// </StyledVerticalNavExpandIcon>

const BlogTagsPage = () => {
  const [name, setName] = useState('');
  const [search, setSearch] = useState('');
  const [categoryName, setCategoryName] = useState('');
  const [tags, setTags] = useState([
    { id: 1, name: 'Nutrition', status: true }
  ]);
  const [errors, setErrors] = useState({
    categoryName: '',
  });


  const handleSubmit = () => {
    const newErrors = {
      sortingNo: sortingNo ? '' : 'Sorting No is required',
      categoryName: categoryName ? '' : 'Category Name is required',
    };

    setErrors(newErrors);


    if (!newErrors.sortingNo && !newErrors.categoryName) {
      console.log('Form submitted!');
      // Submit logic here
    }
  };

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
    <Container color='primary' className=' h-full w-full mt-0 flex flex-col gap-10'>



      {/* Form */}
      <Card className='py-5'>
        <CardHeader title="Tag Blog" />
        <CardContent>
          <Grid container item xs={12} spacing={4}>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Name *"
                size="small"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                error={!!errors.categoryName}
                helperText={errors.categoryName}
              />
            </Grid>
            <Grid item xs={12} md={6}>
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
            </Grid>
          </Grid>
        </CardContent>
      </Card>



      {/* Search */}


      {/* Table */}
      <TableContainer component={Paper}>


        <Box display="flex" alignItems="center" className='mt-2 flex justify-between '>

          <CardHeader title="Tag List" className='' />
          <div className='flex gap-5'>
            <TextField
              size="small"
              placeholder="Name/Code"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button className='py-2.5 mr-4' variant="contained" size="small">Search</Button>
          </div>
        </Box>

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
