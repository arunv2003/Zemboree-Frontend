'use client'

import { useEffect, useState } from 'react'
import {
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
  MenuItem,
  Grid as MuiGrid,
  Dialog,
  DialogTitle,
  Avatar,
  Card,
  CardHeader,
  CardContent,
  Typography,
  List,
  ListItem,
  DialogContent
} from '@mui/material'

import { useDropzone } from 'react-dropzone'
import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'

import '@/libs/styles/tiptapEditor.css'
import CustomTextField from '@/@core/components/mui/TextField'

// Services
import blogCategoryService from '@/services/blog/blogCategoryservice'
import Image from '@/services/imageService.js'

import { toast } from 'react-toastify'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import UpdateCategory from '../update-blog/UpdateCategory'
import { useAuth } from '@/contexts/AuthContext'
import { Grid } from '@mui/system'

export default function BlogCategoryPage() {
  const [sortingNo, setSortingNo] = useState('')
  const [categoryName, setCategoryName] = useState('')
  const [status, setStatus] = useState('INACTIVE')
  const [errors, setErrors] = useState({ sortingNo: '', categoryName: '', status: '' })
  const [files, setFiles] = useState([])
  const [search, setSearch] = useState('')
  const [updateOpen, setUpdateOpen] = useState(false)
  // const [openAddCategory, setopenAddCategoty] = useState(false)
  const { hasPermission } = useAuth()



  // State for Add Category Dialog
  const [openAddCategory, setOpenAddCategory] = useState(false)
  const [categoryData, setCategoryData] = useState(null)
  const [categoryId, setCategoryId] = useState(null) // For update category
  const [getCategory, setGetCategory] = useState([])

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

  const [uploadedImageUrl, setUploadedImageUrl] = useState('')

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: async acceptedFiles => {
      if (acceptedFiles.length > 0) {
        const formData = new FormData()
        formData.append('image', acceptedFiles[0])
        try {
          const res = await Image.uploadImage(formData)
          console.log(res, "uploaded image url")
          setUploadedImageUrl(res.data.url); // save the uploaded URL
          setFiles(acceptedFiles)
          // keep accepted files array for display
          toast.success('Image uploaded successfully!')
        } catch (error) {
          toast.error('Image upload failed')
          console.error(error)
        }
      }
    }
  })



  const getCategoryData = async () => {
    const result = await blogCategoryService.getBlogCategory()
    setGetCategory(result.data || [])
  }

  useEffect(() => {
    getCategoryData()
  }, [])

  const handleSubmit = async () => {
    const newErrors = {
      sortingNo: sortingNo ? '' : 'Sorting No is required',
      categoryName: categoryName ? '' : 'Category Name is required',
      status: status ? '' : 'Status is required'
    }

    setErrors(newErrors)

    // Early return if required fields are missing
    if (newErrors.sortingNo || newErrors.categoryName || newErrors.status) return

    // Check for duplicates
    const sortingNoExists = getCategory.some(
      cat => String(cat.sortingNo) === sortingNo
    )
    const nameExists = getCategory.some(
      cat => cat.name.toLowerCase() === categoryName.trim().toLowerCase()
    )

    if (sortingNoExists || nameExists) {
      const duplicateErrors = {
        ...newErrors,
        ...(sortingNoExists && { sortingNo: 'Sorting No already exists' }),
        ...(nameExists && { categoryName: 'Category name already exists' })
      }
      setErrors(duplicateErrors)
      return
    }

    const data = {
      sortingNo,
      categoryName,
      status,
      image: uploadedImageUrl, // send uploaded URL here
      content: editor?.getHTML() || ''
    }

    try {
      const result = await blogCategoryService.addBlogCategory(data)
      toast.success(result.message || 'Category added successfully')
      getCategoryData()
      setOpenAddCategory(false)
      setSortingNo('')
      setCategoryName('')
      setStatus('')
      setFiles([])
    } catch (err) {
      toast.error('Failed to add category')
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

  const handleUpdate = category => {
    setCategoryData(category)
    setCategoryId(category._id)
    setUpdateOpen(true)

  }

  // Filtered data based on search
  const filteredCategories = getCategory.filter(
    category => (category.name?.toLowerCase() || '').includes(search.toLowerCase())
  );

  return (
    <Card className='px-6 shadow-none' elevation={0}>
      <Card className='shadow-none'>
        <CardHeader className='py-2' title='Category List' />
      </Card>

      <TableContainer component={Paper} elevation={0} sx={{ boxShadow: 'none' }}>
        <Box
          display='flex'
          justifyContent='space-between'
          alignItems='center'
          className='p-2'
          sx={{ borderBottom: '1px solid #e0e0e0' }}
        >
          <Button variant='contained' className='text-white' onClick={() => setOpenAddCategory(true)}>
            Add Category
          </Button>
          <Box display='flex' gap={2}>
            <TextField size='small' placeholder='Search' value={search} onChange={e => setSearch(e.target.value)} />
          </Box>
        </Box>

        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Sorting No</TableCell>
              <TableCell>Image</TableCell>
              <TableCell>Blog Category Name</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCategories.map((category, index) => (
              <TableRow key={index}>
                <TableCell>{category.sortingNo}</TableCell>
                <TableCell>
                  <img
                    src={`${category.image}`}
                    alt='Category'
                    style={{ width: 38, height: 38, objectFit: 'cover', borderRadius: '10%' }}
                  />
                </TableCell>
                <TableCell>{category.name}</TableCell>
                <TableCell>
                  <Typography
                    variant='body2'
                    className={`px-2 py-1 rounded-md font-bold text-center w-min ${category.status === 'ACTIVE'
                      ? 'bg-green-100 text-green-400 px-4'
                      : 'bg-orange-100 text-orange-300'
                      }`}
                  >
                    {category.status}
                  </Typography>
                </TableCell>
                <TableCell>
                  {hasPermission("blog_master:edit") && <Button size='small' onClick={() => handleUpdate(category)}>
                    <i className='tabler-edit' />
                  </Button>}
                  <Button size='small' color='error' onClick={() => handleDelete(category._id)}>
                    <i className='tabler-trash' />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Category Dialog */}

      <Dialog
        fullWidth
        open={updateOpen}
        maxWidth='md'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', boxShadow: 'none' } }}
      >
        <DialogCloseButton onClick={() => setUpdateOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <DialogTitle variant='h4' className=''>
          <UpdateCategory
            categoryId={categoryId} // Pass the category ID for update
            categoryData={categoryData}
            onClose={setUpdateOpen}
            onSuccess={getCategoryData}
          />
        </DialogTitle>
      </Dialog>

      <Dialog
        fullWidth
        open={openAddCategory}

        maxWidth='md'

        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', boxShadow: 'none' } }}
      >

        <DialogCloseButton onClick={() => setOpenAddCategory(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <DialogTitle variant='h4' sx={{ paddingBottom: 0 }} className='ml-6'>Add Blog Category</DialogTitle>
        <DialogContent>
          <Box display='flex' flexDirection={{ xs: 'column', md: 'row' }} gap={4}>
            {/* Left: Form Fields */}
            <Card className='shadow-none' elevation={0} sx={{ flex: 1 }}>
              <CardContent>
                <Grid container spacing={4}>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label='Sorting No *'
                      value={sortingNo}
                      size='small'
                      onChange={e => {
                        const value = e.target.value
                        if (/^\d*$/.test(value)) setSortingNo(value)
                      }}
                      error={!!errors.sortingNo}
                      helperText={errors.sortingNo}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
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

                  <Grid size={{ xs: 12 }}>
                    <CustomTextField
                      select
                      label='Status *'
                      value={status}
                      onChange={e => setStatus(e.target.value)}
                      error={!!errors.status}
                      helperText={errors.status}
                      fullWidth
                    >
                      <MenuItem value='INACTIVE'>Inactive</MenuItem>
                      <MenuItem value='ACTIVE'>Active</MenuItem>
                    </CustomTextField>
                  </Grid>

                  <Grid size={{ xs: 12 }} className='mt-5'>
                    <Box display='flex' gap={2}>
                      <Button variant='contained' className='w-1/2' onClick={handleSubmit} sx={{ color: 'white' }}>
                        Save
                      </Button>
                      <Button variant='outlined' className='w-1/2' onClick={() => setOpenAddCategory(false)}>
                        Cancel
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            {/* Right: Image Upload */}
            <Card className='shadow-none' elevation={0} sx={{ flex: 1 }}>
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
          </Box>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
