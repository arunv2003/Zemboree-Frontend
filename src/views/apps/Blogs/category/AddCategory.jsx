'use client'

import { useEffect, useState } from 'react'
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
  MenuItem,
  Grid2,
  Dialog,
  DialogTitle
} from '@mui/material'

import { Card, CardHeader, CardContent, Typography, Grid, List, ListItem, Avatar } from '@mui/material'

import { useDropzone } from 'react-dropzone'

import { useEditor, EditorContent } from '@tiptap/react'
import {StarterKit} from '@tiptap/starter-kit'
import {Underline} from '@tiptap/extension-underline'
import {Placeholder} from '@tiptap/extension-placeholder'
import {TextAlign} from '@tiptap/extension-text-align'

import '@/libs/styles/tiptapEditor.css'
import CustomTextField from '@/@core/components/mui/TextField'
import blogCategoryService from '@/services/blog/blogCategoryservice'
import { toast } from 'react-toastify'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import UpdateCategory from '../update-blog/UpdateCategory'
import { useAuth } from '@/contexts/AuthContext'

export default function BlogCategoryPage() {
  const [sortingNo, setSortingNo] = useState('')
  const [categoryName, setCategoryName] = useState('')
  const [errors, setErrors] = useState({
    sortingNo: '',
    categoryName: '',
    status: ''
  })
  const [status, setStatus] = useState('')
  const [files, setFiles] = useState([]) // Store uploaded files here
  const [tags, setTags] = useState([
    { id: 1, name: 'Tag 1', status: true },
    { id: 2, name: 'Tag 2', status: false }
  ])
  const [search, setSearch] = useState('')
  const [updateOpen, setUpdateOpen] = useState(false)
  const [openAddCategory, setopenAddCategoty] = useState(false)
  const {hasPermission} = useAuth()

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({ placeholder: 'Write something here...' }),
      TextAlign.configure({ types: ['heading', 'paragraph'] })
    ],
    content: '',
    autofocus: true
  })

  const [name, setName] = useState('')
  const [categoryData, setcategoryData] = useState('')

  // Dropzone hook to handle image upload
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles)
      console.log('Files dropped:', acceptedFiles)
    }
  })

  const handleRemoveAllFiles = () => {
    setFiles([])
    console.log('All files removed.')
  }

  const [getcategoty, setGetCategory] = useState()

  const filteredTags = tags.filter(
    tag => tag.name.toLowerCase().includes(search.toLowerCase()) || tag.id.toString().includes(search)
  )

  // Get Category Data API
  const getCategoryData = async () => {
    const result = await blogCategoryService.getBlogCategory()
    console.log(result.data)
    setGetCategory(result.data)
  }

  useEffect(() => {
    getCategoryData()
  }, [])

  // Create Category
  const handleSubmit = async () => {
    const newErrors = {
      sortingNo: sortingNo ? '' : 'Sorting No is required',
      categoryName: categoryName ? '' : 'Category Name is required',
      status: status ? '' : 'Status is required'
    }

    setErrors(newErrors)

    if (!newErrors.sortingNo && !newErrors.categoryName && !newErrors.status) {
      console.log('Form submitted!')
      console.log({
        sortingNo,
        categoryName,
        status,
        files,
        editorContent: editor?.getHTML()
      })

      const data = {
        sortingNo,
        categoryName,
        status,
        image: files[0]
      }
      const result = await blogCategoryService.addBlogCategory(data)
      console.log('result', result.data)
      toast.success(result.message)
      getCategoryData()
    } else {
      console.log('Validation failed:', newErrors)
    }
  }

  const handleDelete = async id => {
    try {
      const res = await blogCategoryService.deleteBlogCategory(id)
      toast.success(res.message || 'Category deleted successfully')
      getCategoryData()
    } catch (error) {
      toast.error('Failed to delete category')
    }
  }

  // Update Api
  const [categoryId, setCategoryId] = useState()

  const handleUpdate = category => {
    setcategoryData(category);
    const categoryId = category._id
    setCategoryId(categoryId)
    setUpdateOpen(true)

    // Show toast when the update dialog is opened
    toast.info('Opening update form for category')
  }

  return (
    <Card className='px- shadow-none' elevation={0}>
      <Card className='shadow-none'>
        <CardHeader className='py-2' title='Category List' />
      </Card>

      <TableContainer className=' w-full' component={Paper} elevation={0} sx={{ boxShadow: 'none' }}>
        <Box display='flex' alignItems='center' className='mt-2 flex justify-between '>
          {hasPermission("blog_master:add") && <Button variant='contained' className=' mr-2  ml-2 h-9 text-white' onClick={() => setopenAddCategoty(true)}>
            Add Category
          </Button>}
          <div className='flex gap-2 px-2 mr'>
            <TextField
              size='small'
              placeholder='Name/Code'
              value={search}
              onChange={e => {
                setSearch(e.target.value)

                console.log('Search updated:', e.target.value)
              }}
            />
            <Button variant='contained' className='py-1'>
              Search
            </Button>
          </div>
        </Box>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Sorting No</strong>
              </TableCell>
              <TableCell>
                <strong>Image</strong>
              </TableCell>
              <TableCell>
                <strong>Blog Category Name</strong>
              </TableCell>
              <TableCell>
                <strong>Status</strong>
              </TableCell>
              <TableCell>
                <strong>Action</strong>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.isArray(getcategoty) &&
              getcategoty.map((category, index) => (
                <TableRow key={index}>
                  <TableCell>{category.sortingNo}</TableCell>
                  <TableCell>
                    <img
                      src={`${process.env.NEXT_PUBLIC_URL}/${category.image}`}
                      alt='Category'
                      style={{ width: 38, height: 38, objectFit: 'cover', padding: 1 }}
                      className='rounded-full bg-actionHover p-8'
                    />
                  </TableCell>
                  <TableCell>{category.name}</TableCell>
                  <TableCell>
                    <p
                      className={`py-2 rounded-md text-center w-fit  ${category.status === 'ACTIVE'
                        ? 'bg-[#DCF6E8] font-bold text-[#52e786] px-7'
                        : 'bg-[#FFF0E1] text-[#f2b06f] font-bold px-5 '
                        }`}
                    >
                      {category.status}
                    </p>
                  </TableCell>
                  <TableCell>
                    {hasPermission("blog_master:edit") && <Button size='small' onClick={() => handleUpdate(category)}>
                      <i className='tabler-edit' />
                    </Button>}
                    {hasPermission("blog_master:delete") && <Button size='small' color='error' onClick={() => handleDelete(category._id)}>
                      <i className='tabler-trash' />
                    </Button>}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Update Dialog */}
      <Dialog
        fullWidth
        open={updateOpen}
        maxWidth='lg'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', boxShadow: 'none' } }}
      >
        <DialogCloseButton onClick={() => setUpdateOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-7 sm:pbe-6 sm:pli-16'>
          <UpdateCategory categoryId={categoryId} categoryData={categoryData} onClose={setUpdateOpen} onSuccess={getCategoryData} />
        </DialogTitle>
      </Dialog>

      {/* Add Dialog */}
      <Dialog
        fullWidth
        open={openAddCategory}
        maxWidth='lg'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', boxShadow: 'none' } }}
      >
        <DialogCloseButton onClick={() => setopenAddCategoty(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <DialogTitle variant='h4' className='flex gap-2 flex-col text-center sm:pbs-7 sm:pbe-6 sm:pli-16'>
          <div className='flex gap-4 w-full '>
            <Card className='w-full shadow-none' elevation={0}>
              <CardHeader title='Blog Category' />
              <CardContent>
                <Grid container spacing={4}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label='Sorting No *'
                      value={sortingNo}
                      type='text'
                      size='small'
                      onChange={e => {
                        const value = e.target.value
                        if (/^\d*$/.test(value)) setSortingNo(e.target.value)
                        setopenAddCategoty({ sortingNo: categoryId.sortingNo })

                        console.log('Sorting No changed:', value)
                      }}
                      error={!!errors.sortingNo}
                      helperText={errors.sortingNo}
                    />
                  </Grid>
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

                  <Grid2 container direction='column'>
                    <Grid2 item>
                      <CustomTextField
                        select
                        label='Status'
                        value={status}
                        onChange={e => {
                          setStatus(e.target.value)
                          console.log('Status selected:', e.target.value)
                        }}
                        error={!!errors.status}
                        helperText={errors.status}
                        sx={{ width: 430, marginLeft: 5, marginTop: 3 }}
                      >
                        <MenuItem value='INACTIVE'>Inactive</MenuItem>
                        <MenuItem value='ACTIVE'>Active</MenuItem>
                      </CustomTextField>
                    </Grid2>
                    <Grid2 item mt={4}>
                      <Box display='flex' gap={4} mb={3} ml={5}>
                        <Button variant='contained' sx={{ color: 'white' }} onClick={handleSubmit}>
                          Save
                        </Button>
                        <Button variant='outlined' onClick={() => setCategoryName('')}>
                          Cancel
                        </Button>
                      </Box>
                    </Grid2>
                  </Grid2>
                </Grid>
              </CardContent>
            </Card>

            {/* Image Upload Section */}
            <Card className='shadow-none' elevation={0}>
              <CardHeader title='Upload Image' />

              <CardContent>
                <div
                  {...getRootProps()}
                  className='border-dashed border-2 border-gray-300 p-8 rounded-md text-center hover:bg-gray-50 transition'
                >
                  <input {...getInputProps()} />
                  <Avatar sx={{ width: 28, height: 28, mx: 'auto', mb: 2, bgcolor: 'grey.100' }} variant='rounded'>
                    <i className='tabler tabler-upload' />
                  </Avatar>
                  <Typography variant='h6'>Drag and drop your image here</Typography>
                  <Typography variant='body2' color='text.secondary'>
                    or
                  </Typography>
                  <Button variant='outlined' size='small' className='mt-2'>
                    Browse File
                  </Button>
                </div>
                {files.length > 0 && (
                  <List className='mt-4'>
                    {files.map((file, i) => (
                      <ListItem key={i} disablePadding>
                        {file.name} - {file.size} bytes
                      </ListItem>
                    ))}
                  </List>
                )}
              </CardContent>
            </Card>
          </div>
        </DialogTitle>
      </Dialog>
    </Card>
  )
}
