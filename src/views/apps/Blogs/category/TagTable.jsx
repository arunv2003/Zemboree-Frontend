'use client';

import React, { useEffect, useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  CardHeader,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogTitle
} from '@mui/material';

import blogTagService from '@/services/blog/blogTagService'
import { toast } from 'react-toastify'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useAuth } from '@/contexts/AuthContext'

const BlogTagsPage = () => {
  const [openTagBlog, setTagBlog] = useState(false)

  const [name, setName] = useState('')
  const [search, setSearch] = useState('')
  const [categoryName, setCategoryName] = useState('')
  const [categoryUpdateName, setCategoryUpdateName] = useState({
    name: ''
  })
  const { hasPermission } = useAuth()



  const [tags, setTags] = useState()
  const [errors, setErrors] = useState({
    categoryName: ''
  })

  const [tagList, setTagList] = useState([]);
  const [tagIdUpdate, setTagIdUpdate] = useState();
  const [tagId, setTagId] = useState();

  // Fetch tags from the API
  const handelTag = async () => {
    try {
      const res = await blogTagService.getBlogTag();
      setTagList(res.data); // Set full tag list
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch tags');
    }
  };

  useEffect(() => {
    handelTag();
  }, []);

  // Handle search functionality
  const handleSearch = () => {
    if (!search.trim()) {
      handelTag(); // If search is empty, reset to all tags
    } else {
      // Filter tags based on search query (name or id match)
      const filteredTags = tagList.filter(
        (tag) =>
          tag.name.toLowerCase().includes(search.toLowerCase()) ||
          tag._id.toLowerCase().includes(search.toLowerCase())
      );
      setTagList(filteredTags); // Set filtered tags to the tag list
    }
  };

  const handleSubmit = async () => {
    const newErrors = {
      categoryName: categoryName ? '' : 'Category Name is required'
    };

    setErrors(newErrors);

    if (!newErrors.categoryName) {

      const data = { categoryName };
      setTagList();
    }
  };

  // Handle update
  const handleUpdate = async () => {

    setTagIdUpdate(false);
    const result = await blogTagService.updateTag(tagId, categoryUpdateName);
    handelTag();
    toast.success(result.message);
  };

  // Handle save
  const handleSave = async () => {
    const trimmedName = categoryName.trim();

    if (!trimmedName) {
      setErrors({ categoryName: 'Tag Name is required' });
      return;
    }

    const isDuplicate = tagList.some(tag => tag.name.toLowerCase().trim() === trimmedName.toLowerCase());
    if (isDuplicate) {
      setErrors({ categoryName: 'This tag name already exists' });
      return;
    }

    const newTag = { id: Date.now(), name: trimmedName };

    try {
      const result = await blogTagService.addBlogTag(newTag);
      setTags(result.data);
      handelTag();
      toast.success(result.message);
      setTagBlog(false);
      setCategoryName('');
      setErrors({ categoryName: '' });
    } catch (err) {
      console.error(err);
      toast.error('Failed to save tag');
    }
  };


  // Handle delete
  const handleDelete = async (id) => {
    try {
      const response = await blogTagService.deleteBlogTag(id);
      toast.success(response?.message || 'Tag deleted successfully');
      handelTag();
    } catch (error) {
      console.error('Delete failed:', error);
      toast.error('Failed to delete tag');
    }
  };

  const handleTagBlog = () => {
    setTagBlog(true);
  };

  return (
    <Grid className='w-full flex flex-col'>
      {/* Table Section */}
      <TableContainer component={Paper}>
        <Grid size={{ xs: 12 }} className='flex items-center justify-start'>


          {/*  list here */}
          <CardHeader title='Tag List' />
        </Grid>
        <Box
          display='flex'
          alignItems='center'
          className='flex justify-between w-full'
          sx={{
            pb: 4,
            borderBottom: '1px solid #ccc',
          }}
        >
          <Button
            variant='contained'
            onClick={handleTagBlog}
            className='ml-6'
          >
            Create Tag
          </Button>

          <div className='flex gap-2'>
            <TextField
              size='small'
              placeholder='Name/Code'
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <Button
              className='py-2.5 mr-4'
              variant='contained'
              size='small'
              onClick={handleSearch}
            >
              Search
            </Button>
          </div>
        </Box>

        <Table>
          <TableHead>
            <TableRow>

              <TableCell>NAME</TableCell>
              <TableCell>ACTION</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(tagList) && tagList.length > 0 ? (
              tagList.map(tag => (
                <TableRow
                  key={tag._id}
                  sx={{ '&:last-child td, &:last-child th': { border: 0 }, py: 1.5 }}
                >

                  <TableCell sx={{ py: 2.5 }}>{tag.name}</TableCell>
                  <TableCell sx={{ py: 2.5 }}>
                    <Box display='flex' gap={2.5}>
                      {hasPermission("blog_master:edit") && <Button
                        size='small'
                        sx={{ minWidth: '32px' }}
                        onClick={() => {
                          setTagId(tag._id);
                          setTagIdUpdate(true);
                          setCategoryUpdateName({ name: tag.name });
                        }}
                      >
                        <i className='tabler-edit' />
                      </Button>}

                      {hasPermission("blog_master:delete") && <Button
                        size='small'
                        color='error'
                        sx={{ minWidth: '32px' }}
                        onClick={() => handleDelete(tag._id)}
                      >
                        <i className='tabler-trash' />
                      </Button>}
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} align='center' sx={{ py: 3 }}>
                  No tags found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Dialog for adding tags */}
      <Dialog
        fullWidth
        open={openTagBlog}
        maxWidth='xs'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', boxShadow: 'none' } }}
      >
        <DialogCloseButton onClick={() => setTagBlog(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <DialogTitle variant='h4' className=''>
          <Card className='shadow-none '>
            {/* Tag Blog */}
            <CardHeader title='Tag Blog' />
            <CardContent>
              <Grid container item xs={12} spacing={4}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label='Name *'
                    size='small'
                    value={categoryName}
                    onChange={e => setCategoryName(e.target.value)}
                    error={!!errors.categoryName}
                    helperText={errors.categoryName}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2} mb={6}>
                    <Button
                      variant='contained'
                      sx={{ color: 'white' }}
                      onClick={handleSave}
                    >
                      Save
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </DialogTitle>
      </Dialog>

      {/* Dialog for updating tags */}
      <Dialog
        fullWidth
        open={tagIdUpdate}
        maxWidth='xs'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', boxShadow: 'none' } }}
      >
        <DialogCloseButton onClick={() => setTagIdUpdate(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <DialogTitle variant='h4' className=''>
          <Card className='shadow-none '>
            <CardHeader title='Update Tag Blog' />
            <CardContent>
              <Grid container item xs={12} spacing={4}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label='Name *'
                    size='small'
                    value={categoryUpdateName.name}
                    onChange={e => setCategoryUpdateName(e.target.value)}
                    error={!!errors.categoryName}
                    helperText={errors.categoryName}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2} mb={6}>
                    <Button
                      variant='contained'
                      sx={{ color: 'white' }}
                      onClick={handleUpdate}
                    >
                      Update
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </DialogTitle>
      </Dialog>
    </Grid>
  );
};

export default BlogTagsPage;
