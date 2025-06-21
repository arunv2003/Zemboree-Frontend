'use client'

import { useEffect, useState, useMemo } from 'react'
import {
  TextField,
  Button,
  Card,
  CardHeader,
  CardContent,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Grid,
  Avatar,
  Typography,
  Chip,
  TablePagination,
  Stack,
  useTheme,
  useMediaQuery,
  CircularProgress,
  TableContainer
} from '@mui/material'
import { useDropzone } from 'react-dropzone'
import { useEditor } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import '@/libs/styles/tiptapEditor.css'
import CustomTextField from '@/@core/components/mui/TextField'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import UpdateCategory from '../update-blog/UpdateCategory'
import blogCategoryService from '@/services/blog/blogCategoryservice'
import Image from '@/services/imageService.js'
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'
import styles from '@core/styles/table.module.css'
import ChevronRight from '@menu/svg/ChevronRight'
import classnames from 'classnames'

const columnHelper = createColumnHelper()

const statusObj = {
  ACTIVE: { title: 'ACTIVE', color: 'success' },
  INACTIVE: { title: 'INACTIVE', color: 'warning' }
}

const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = row.getValue(columnId).toString().toLowerCase().includes(value.toLowerCase())
  addMeta({ itemRank })
  return itemRank
}

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => setValue(initialValue), [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value])

  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

export default function BlogCategoryPage() {
  const { hasPermission } = useAuth()

  // Form states
  const [sortingNo, setSortingNo] = useState('')
  const [categoryName, setCategoryName] = useState('')
  const [status, setStatus] = useState('INACTIVE')
  const [errors, setErrors] = useState({})
  const [files, setFiles] = useState([])
  const [uploadedImageUrl, setUploadedImageUrl] = useState('')

  // Dialog states
  const [updateOpen, setUpdateOpen] = useState(false)
  const [openAddCategory, setOpenAddCategory] = useState(false)
  const [categoryId, setCategoryId] = useState(null)
  const [categoryData, setCategoryData] = useState(null)

  // Data states
  const [data, setData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false)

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

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: async acceptedFiles => {
      if (acceptedFiles.length > 0) {
        const formData = new FormData()
        formData.append('image', acceptedFiles[0])
        try {
          const res = await Image.uploadImage(formData)
          setUploadedImageUrl(res.data.url)
          setFiles(acceptedFiles)
          toast.success('Image uploaded successfully!')
        } catch (error) {
          console.error('Image upload error:', error)
          toast.error('Image upload failed')
        }
      }
    }
  })

  // Fetch categories function
  const getCategories = async () => {
    try {
      const res = await blogCategoryService.getBlogCategory()

      // Handle different response structures
      const categories = res?.data || res || []

      setData(Array.isArray(categories) ? categories : [])
    } catch (error) {
      console.error('Failed to fetch categories:', error)
      toast.error('Failed to load categories')
      setData([])
    }
  }

  // Initial load
  useEffect(() => {
    getCategories()
  }, [])

  // Debug data changes
  useEffect(() => { }, [data])

  // Reset form function
  const resetForm = () => {
    setSortingNo('')
    setCategoryName('')
    setStatus('INACTIVE')
    setFiles([])
    setUploadedImageUrl('')
    setErrors({})
    if (editor) {
      editor.commands.clearContent()
    }
  }

  // Handle form submission
  const handleSubmit = async () => {
    const newErrors = {
      sortingNo: sortingNo ? '' : 'Sorting No is required',
      categoryName: categoryName ? '' : 'Category Name is required',
      status: status ? '' : 'Status is required'
    }

    if (Object.values(newErrors).some(error => error)) {
      setErrors(newErrors)

      return
    }

    // Check for duplicates
    const duplicate = data.find(d => d.name?.toLowerCase() === categoryName.toLowerCase() || d.sortingNo == sortingNo)
    if (duplicate) {
      return
    }

    const payload = {
      sortingNo: parseInt(sortingNo),
      categoryName,
      status,
      image: uploadedImageUrl,
      content: editor?.getHTML() || ''
    }

    setIsSubmitting(true)
    try {
      const res = await blogCategoryService.addBlogCategory(payload)

      await getCategories()

      resetForm()
      setOpenAddCategory(false)

      toast.success('Category added successfully')
    } catch (error) {
      console.error('API Error:', error)
      toast.error('Failed to add category')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Handle delete
  const handleDelete = async id => {
    try {
      await blogCategoryService.deleteBlogCategory(id)

      await getCategories()

      toast.success('Category deleted successfully')
    } catch (error) {
      console.error('Delete failed:', error)
      toast.error('Delete failed')
    }
  }

  // Handle edit
  const handleEdit = row => {
    setCategoryData(row)
    setCategoryId(row._id)
    setUpdateOpen(true)
  }

  // Handle update success
  const handleUpdateSuccess = () => {
    setUpdateOpen(false)
    getCategories()
  }

  // Handle dialog close
  const handleAddCategoryClose = () => {
    setOpenAddCategory(false)
    resetForm()
  }

  // Table columns
  const columns = useMemo(
    () => [
      columnHelper.accessor('sortingNo', {
        header: 'Sorting No',
        cell: info => <Typography>{info.getValue()}</Typography>
      }),
      columnHelper.accessor('image', {
        header: 'Image',
        cell: info => (
          <img
            src={info.getValue()}
            alt='Category'
            style={{ width: 38, height: 38, borderRadius: '10%' }}
            onError={e => {
              e.target.style.display = 'none'
            }}
          />
        )
      }),
      columnHelper.accessor('name', {
        header: 'Blog Category Name',
        cell: info => <Typography>{info.getValue()}</Typography>
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: info => {
          const s = statusObj[info.getValue()]
          return <Chip label={s.title} color={s.color} variant='tonal' size='small' />
        }
      }),
      columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <Box display='flex' gap={1}>
            {hasPermission('blog_master:edit') && (
              <Button onClick={() => handleEdit(row.original)} size='small'>
                <i className='tabler-edit' />
              </Button>
            )}
            <Button onClick={() => handleDelete(row.original._id)} color='error' size='small'>
              <i className='tabler-trash' />
            </Button>
          </Box>
        )
      })
    ],
    [hasPermission]
  )

  // Table configuration
  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: fuzzyFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    enableRowSelection: false,
    manualPagination: false
  })

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Card sx={{ p: { xs: 2, sm: 4 }, boxShadow: 'none' }} >
      <CardHeader
        title='Blog Category'
        sx={{
          paddingBottom: 4,
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,

        }}
        action={
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ width: { xs: '100%', sm: 'auto' } }}>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={(value) => setGlobalFilter(String(value))}
              placeholder='Search category...'
              size='small'
              fullWidth={{ xs: true, sm: false }}
            />
            {hasPermission('blog_master:add') && (
              <Button
                variant='contained'
                onClick={() => setOpenAddCategory(true)}
                sx={{ color: 'white', whiteSpace: 'nowrap', width: { xs: '100%', sm: 'auto' } }}
              >
                Add Category
              </Button>
            )}

          </Stack>
        }
      />

      <TableContainer sx={{ overflowX: 'auto', mb: 4 }}>
        <table className={styles.table}>
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id} onClick={header.column.getToggleSortingHandler()}>
                    <div
                      className={classnames({
                        'flex items-center': header.column.getIsSorted(),
                        'cursor-pointer': header.column.getCanSort()
                      })}
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getIsSorted() === 'asc' && <ChevronRight className='-rotate-90' />}
                      {header.column.getIsSorted() === 'desc' && <ChevronRight className='rotate-90' />}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className='text-center'>
                  No data available
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </TableContainer>

      <TablePagination
        component={() => null}
        count={table.getFilteredRowModel().rows.length}
        rowsPerPage={table.getState().pagination.pageSize}
        page={table.getState().pagination.pageIndex}
        onPageChange={(_, page) => table.setPageIndex(page)}
        onRowsPerPageChange={(e) => table.setPageSize(Number(e.target.value))}
        rowsPerPageOptions={[5, 10, 25, 50]}
      />

      {/* Update Category Dialog */}
      <Dialog
        fullWidth
        open={updateOpen}
        maxWidth='sm'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', boxShadow: 'none' } }}
      >
        <DialogCloseButton onClick={() => setUpdateOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <DialogTitle variant='h4'>
          <UpdateCategory
            categoryId={categoryId}
            categoryData={categoryData}
            onClose={() => setUpdateOpen(false)}
            onSuccess={handleUpdateSuccess}
          />
        </DialogTitle>
      </Dialog>

      {/* Add Category Dialog */}
      <Dialog
        fullWidth
        open={openAddCategory}
        maxWidth='sm'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', boxShadow: 'none' } }}
      >
        <DialogCloseButton onClick={handleAddCategoryClose} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <DialogTitle variant='h4'>
          <DialogContent sx={{ overflow: 'hidden', p: 0 }}>
            <Grid container spacing={4}>
              <Grid item xs={12}>
                <Card sx={{ boxShadow: 'none' }}>
                  <CardContent>
                    <Grid container spacing={4}>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label='Sorting No *'
                          value={sortingNo}
                          onChange={(e) => /^\d*$/.test(e.target.value) && setSortingNo(e.target.value)}
                          error={!!errors.sortingNo}
                          helperText={errors.sortingNo}
                          disabled={isSubmitting}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label='Name *'
                          value={categoryName}
                          onChange={(e) => setCategoryName(e.target.value)}
                          error={!!errors.categoryName}
                          helperText={errors.categoryName}
                          disabled={isSubmitting}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <CustomTextField
                          select
                          fullWidth
                          label='Status *'
                          value={status}
                          onChange={(e) => setStatus(e.target.value)}
                          error={!!errors.status}
                          helperText={errors.status}
                          disabled={isSubmitting}
                        >
                          <MenuItem value='INACTIVE'>Inactive</MenuItem>
                          <MenuItem value='ACTIVE'>Active</MenuItem>
                        </CustomTextField>
                      </Grid>
                      <Grid item xs={12}>
                        <Box display='flex' flexDirection={{ xs: 'column', sm: 'row' }} gap={2}>
                          <Button
                            fullWidth
                            variant='contained'
                            onClick={handleSubmit}
                            sx={{ color: 'white' }}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? <CircularProgress size={24} color='inherit' /> : 'Save'}
                          </Button>
                          <Button fullWidth variant='outlined' onClick={handleAddCategoryClose} disabled={isSubmitting}>
                            Cancel
                          </Button>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card sx={{ boxShadow: 'none' }}>
                  <CardHeader title='Upload Image' />
                  <CardContent>
                    <div
                      {...getRootProps()}
                      style={{
                        border: '2px dashed #ccc',
                        padding: '32px',
                        textAlign: 'center',
                        borderRadius: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      <input {...getInputProps()} />
                      <Avatar sx={{ width: 28, height: 28, mx: 'auto', mb: 2, bgcolor: 'grey.100' }} variant='rounded'>
                        <i className='tabler tabler-upload' />
                      </Avatar>
                      <Typography variant='h6'>Drag and drop your image</Typography>
                      <Typography variant='body2'>or</Typography>
                      <Button variant='outlined' size='small' sx={{ mt: 2 }}>
                        Browse File
                      </Button>
                    </div>

                    {uploadedImageUrl && (
                      <Box sx={{ mt: 4, textAlign: 'center' }}>
                        <img src={uploadedImageUrl} alt='Uploaded' style={{ maxWidth: '100%', height: 'auto', borderRadius: '8px' }} />
                        <Typography variant='body2' mt={1}>
                          Uploaded Image Preview
                        </Typography>
                      </Box>
                    )}

                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </DialogContent>
        </DialogTitle>
      </Dialog>
    </Card>

  )
}
