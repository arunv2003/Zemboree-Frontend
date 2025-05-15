'use client'

import React, { useEffect, useState } from 'react'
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
  Switch,
  Box,
  CardHeader,
  Card,
  CardContent,
  Grid2,
  Dialog,
  DialogTitle
} from '@mui/material'

import Grid from '@mui/material/Grid2'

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
  const {hasPermission} = useAuth()



  const [tags, setTags] = useState()
  const [errors, setErrors] = useState({
    categoryName: ''
  })

  const [tagList, setTagList] = useState()

  // Get tag APi
  const handelTag = async () => {
    const res = await blogTagService.getBlogTag()
    console.log(res.data)
    setTagList(res.data)
  }

  useEffect(() => {
    handelTag()
  }, [])

  const handleSubmit = async () => {
    const newErrors = {
      categoryName: categoryName ? '' : 'Category Name is required'
    }

    setErrors(newErrors)

    if (!newErrors.categoryName) {
      console.log('Form submitted with data:', { categoryName })
      // Submit logic here
      const data = {
        categoryName
      }

      setTagList()
    }
  }

  // Update Api

  const [tagIdUpdate, setTagIdUpdate] = useState();
  const [tagId, setTagId] = useState()

  const handleUpdate = async () => {

    console.log(categoryUpdateName, 'fffffff')
    setTagIdUpdate(false)

    const result = await blogTagService.updateTag(tagId, categoryUpdateName)
    console.log(result)
    handelTag()
    toast.success(result.message)

  }


  const handleSave = async () => {
    if (!categoryName.trim()) {
      console.log('Name input is empty. Cannot save.')
      setTagBlog(false)
      return
    }

    const newTag = {
      id: Date.now(),
      name: categoryName.trim()
    }

    // setTags([...tags, newTag]);
    // console.log('New tag added:', newTag);

    const result = await blogTagService.addBlogTag(newTag)
    console.log('result', result)
    setTags(result.data)
    handelTag()

    toast.success(result.message)
  }

  // working here


  const handleDelete = async (id) => {
    try {
      const response = await blogTagService.deleteBlogTag(id);
      console.log(response);

      if (response?.message) {
        toast.success(response.message); // Success message from API
      } else {
        toast.success('Tag deleted successfully');
      }

      handelTag(); // Refresh the tag list
    } catch (error) {
      console.error('Delete failed:', error);
      toast.error('Failed to delete tag');
    }
  };


  const handleTagBlok = () => {
    setTagBlog(true)
  }

  return (
    <Grid className='w-full flex flex-col '>
      {/* Form Section */}

      {/* Table Section */}
      <TableContainer component={Paper}>
        <Grid size={{ xs: 12 }} className='flex items-center justify-start'>
          <CardHeader title='Tag List' />
        </Grid>
        <Box display='flex' alignItems='center' className=' flex justify-between ml-4  w-full'>

          {hasPermission("blog_master:add") && <Button
            variant='contained'
            // sx={{ color: 'white', mt: 4 }}
            onClick={handleTagBlok}
          >
            Tag Blog
          </Button>}

          <div className='flex gap-2'>
            <TextField
              size='small'
              placeholder='Name/Code'
              value={search}
              onChange={e => {
                setSearch(e.target.value)
                console.log('Search updated:', e.target.value)
              }}
            />
            <Button className='py-2.5 mr-4' variant='contained' size='small' onClick={handleSubmit}>
              Search
            </Button>
          </div>
        </Box>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Code</strong>
              </TableCell>
              <TableCell>
                <strong>Name</strong>
              </TableCell>
              <TableCell>
                <strong>Action</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(tagList) &&
              tagList.map(tag => (
                <TableRow key={tag._id} sx={{ '&:last-child td, &:last-child th': { border: 0 }, py: 1.5 }}>
                  <TableCell sx={{ py: 2.5 }}>{tag._id}</TableCell>
                  <TableCell sx={{ py: 2.5 }}>{tag.name}</TableCell>
                  <TableCell sx={{ py: 2.5 }}>
                    <Box display='flex' gap={2.5}>
                      {hasPermission("blog_master:edit") && <Button
                        size='small'
                        sx={{ minWidth: '32px' }}

                        onClick={() => {
                          setTagId(tag._id);
                          setTagIdUpdate(true);
                          setCategoryUpdateName({ name: tag.name }) //new work here
                        }}
                      >
                        <i className='tabler-edit' />
                      </Button>}

                      {hasPermission("blog_master:delete") && <Button
                        size='small'
                        color='error'
                        sx={{ minWidth: '32px' }}
                        onClick={() => handleDelete(tag._id)} //Working here
                      >
                        <i className='tabler-trash' />
                      </Button>}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            {Array.isArray(tagList) && tagList.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align='center' sx={{ py: 3 }}>
                  No tags found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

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
            <CardHeader title='Tag Blog' />
            <CardContent>
              <Grid container item xs={12} spacing={4}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    label='Name *'
                    size='small'
                    value={categoryName}
                    onChange={e => {
                      setCategoryName(e.target.value)
                      console.log('Category Name changed:', e.target.value)
                    }}
                    error={!!errors.categoryName}
                    helperText={errors.categoryName}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2} mb={6}>
                    <Button
                      variant='contained'
                      sx={{ color: 'white' }}
                      onClick={() => { handleSave }}
                    >
                      Save
                    </Button>
                    {/* <Button variant="outlined" onClick={() => {
                      setCategoryName('');
                      console.log('Cancel clicked, form reset.');
                    }}>
                      Cancel
                    </Button> */}
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </DialogTitle>
      </Dialog>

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
                    onChange={e => {
                      setCategoryUpdateName(e.target.value)
                    }}
                    error={!!errors.categoryName}
                    helperText={errors.categoryName}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box display='flex' gap={2} mb={6}>
                    <Button
                      variant='contained'
                      sx={{ color: 'white' }}
                      onClick={() => {
                        console.log('Save button clicked.')
                        handleUpdate()
                      }}
                    >
                      Update
                    </Button>
                    {/* <Button variant="outlined" onClick={() => {
                      setCategoryName('');
                      console.log('Cancel clicked, form reset.');
                    }}>
                      Cancel
                    </Button> */}
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </DialogTitle>
      </Dialog>
    </Grid>
  )
}

export default BlogTagsPage
