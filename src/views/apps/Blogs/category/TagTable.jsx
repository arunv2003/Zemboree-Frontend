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
  Box,
  CardHeader,
  Card,
  CardContent,
  Grid,
  Dialog,
  DialogTitle
} from '@mui/material'

import blogTagService from '@/services/blog/blogTagService'
import { toast } from 'react-toastify'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useAuth } from '@/contexts/AuthContext'

const BlogTagsPage = () => {
  const [openTagBlog, setTagBlog] = useState(false)
  const [name, setName] = useState('')
  const [search, setSearch] = useState('')
  const [categoryName, setCategoryName] = useState('')
  const [categoryUpdateName, setCategoryUpdateName] = useState({ name: '' })
  const { hasPermission } = useAuth()

  const [tags, setTags] = useState()
  const [errors, setErrors] = useState({ categoryName: '' })
  const [tagList, setTagList] = useState([])
  const [tagIdUpdate, setTagIdUpdate] = useState()
  const [tagId, setTagId] = useState()

  const handelTag = async () => {
    try {
      const res = await blogTagService.getBlogTag()
      setTagList(res.data)
    } catch (err) {
      toast.error('Failed to fetch tags')
    }
  }

  useEffect(() => {
    handelTag()
  }, []);

  const handleSearch = () => {
    if (!search.trim()) {
      handelTag()
    } else {
      const filteredTags = tagList.filter(
        tag =>
          tag.name.toLowerCase().includes(search.toLowerCase()) ||
          tag._id.toLowerCase().includes(search.toLowerCase())
      )
      setTagList(filteredTags)
    }
  }

  const handleSave = async () => {
    const trimmedName = categoryName.trim()

    if (!trimmedName) {
      setErrors({ categoryName: 'Tag Name is required' })
      return
    }
    const isDuplicate = tagList.some(tag => tag.name.toLowerCase().trim() === trimmedName.toLowerCase())
    if (isDuplicate) {
      setErrors({ categoryName: 'This tag name already exists' })
      return
    }
    const newTag = { id: Date.now(), name: trimmedName }
    try {
      const result = await blogTagService.addBlogTag(newTag)
      setTags(result.data)
      handelTag()
      toast.success(result?.message || 'Tag successfully added')
      setTagBlog(false)
      setCategoryName('')
      setErrors({ categoryName: '' })
    } catch (err) {
      console.error(err)
      toast.error('Failed to save tag')
    }
  }

  const handleUpdate = async () => {
    setTagIdUpdate(false)
    const isDuplicate = tagList.some(
      tag => tag.name.toLowerCase() === categoryUpdateName.name.toLowerCase().trim() && tag._id !== tagId
    )
    if (isDuplicate) {
      toast.error('Tag name already exists')
      setTagIdUpdate(true)
      return
    }
    try {
      const result = await blogTagService.updateTag(tagId, categoryUpdateName.name.trim())
      handelTag()
      toast.success(result?.message || 'Tag updated successfully')
    } catch (error) {
      console.error('Update failed!', error)
      toast.error('Failed to update tag')
      setTagIdUpdate(true)
    }
  }

  const handleDelete = async id => {
    try {
      const response = await blogTagService.deleteBlogTag(id)
      toast.success(response?.message || 'Tag deleted successfully')
      handelTag()
    } catch (error) {
      console.error('Delete failed!', error)
      toast.error('Failed to delete tag')
    }
  }

  const handleTagBlog = () => setTagBlog(true)

  return (
    <Grid container direction='column' sx={{ p: { xs: 2, sm: 4 } }}>
      <TableContainer component={Paper}>
        <CardHeader title='Tag List' />

        {/* Header Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
            pb: 3,
            px: 2,
            borderBottom: '1px solid #ccc'
          }}
        >
          <Box sx={{ width: { xs: '100%', sm: 'auto' } }}>
            {/* Small screens button */}
            <Button
              variant='contained'
              onClick={handleTagBlog}
              size='small'
              sx={{ px: 2.5, py: 1, minWidth: 'auto', width: '20%', display: { xs: 'inline-flex', sm: 'none' } }}
            >
              Create Tag
            </Button>

            {/* Large screens button */}
            <Button
              variant='contained'
              onClick={handleTagBlog}
              size='medium'
              sx={{ px: 2.5, py: 1, minWidth: 'auto', display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Create Tag
            </Button>
          </Box>

          {/* Search Section */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'row',
              gap: 2,
              flexWrap: 'wrap',
              justifyContent: { xs: 'flex-start', sm: 'flex-end' },
              width: { xs: '100%', sm: 'auto' }
            }}
          >
            <TextField
              size='small'
              placeholder='Name or Code'
              value={search}
              onChange={e => setSearch(e.target.value)}
              fullWidth
              sx={{ flex: 1, minWidth: { xs: 0, sm: 200 } }}
            />
            <Button
              variant='contained'
              size='small'
              onClick={handleSearch}
              sx={{ px: 2.5, py: 1, minWidth: 'auto' }}
            >
              Search
            </Button>
          </Box>
        </Box>

        {/* Table Section */}
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>NAME</TableCell>
              <TableCell align='right'>ACTION</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(tagList) && tagList.length > 0 ? (
              tagList.map(tag => (
                <TableRow key={tag._id}>
                  <TableCell>{tag.name}</TableCell>
                  <TableCell align='right'>
                    <Box display='flex' justifyContent='flex-end' gap={1}>
                      {hasPermission('blog_master:edit') && (
                        <Button
                          size='small'
                          onClick={() => {
                            setTagId(tag._id)
                            setTagIdUpdate(true)
                            setCategoryUpdateName({ name: tag.name })
                          }}
                        >
                          <i className='tabler-edit' />
                        </Button>
                      )}

                      {hasPermission('blog_master:delete') && (
                        <Button
                          size='small'
                          color='error'
                          onClick={() => handleDelete(tag._id)}
                        >
                          <i className='tabler-trash' />
                        </Button>
                      )}

                    </Box>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={2} align='center' sx={{ py: 3 }}>
                  No tags found
                </TableCell>
              </TableRow>
            )}

          </TableBody>
        </Table>
      </TableContainer>

      {/* ADD Tag Dialog */}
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
        <DialogTitle variant='h4'>
          <Card className='shadow-none'>
            <CardHeader title='Tag Blog' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid item xs={12}>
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
                <Grid item xs={12}>
                  <Box display='flex' gap={2}>
                    <Button variant='contained' size='small' onClick={handleSave}>
                      Save
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </DialogTitle>
      </Dialog>

      {/* Update Tag Dialog */}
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
        <DialogTitle variant='h4'>
          <Card className='shadow-none'>
            <CardHeader title='Update Tag Blog' />
            <CardContent>
              <Grid container spacing={4}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label='Name *'
                    size='small'
                    value={categoryUpdateName.name}
                    onChange={e => setCategoryUpdateName({ name: e.target.value })}
                    error={!!errors.categoryName}
                    helperText={errors.categoryName}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box display='flex' gap={2}>
                    <Button variant='contained' size='small' onClick={handleUpdate}>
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
  )
}

export default BlogTagsPage
