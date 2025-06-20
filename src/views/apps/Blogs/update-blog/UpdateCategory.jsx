'use client'

import { useEffect, useState } from 'react'
import { TextField, Button, Box, MenuItem, Grid2 } from '@mui/material'

import { Card, CardHeader, CardContent, Typography, Grid, List, ListItem, Avatar } from '@mui/material'

import { useDropzone } from 'react-dropzone'

import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'

import '@/libs/styles/tiptapEditor.css'
import CustomTextField from '@/@core/components/mui/TextField'
import blogCategoryService from '@/services/blog/blogCategoryservice'
import { toast } from 'react-toastify'
import Image from '@/services/imageService.js'

export default function UpdateCategory({ categoryId, onClose, onSuccess, categoryData }) {
    const [sortingNo, setSortingNo] = useState(categoryData.sortingNo)
    const [categoryName, setCategoryName] = useState(categoryData.name)
    const [errors, setErrors] = useState({
        sortingNo: '',
        categoryName: '',
        status: ''
    })
    const [status, setStatus] = useState(categoryData.status)
    const [files, setFiles] = useState([])
    const [tags, setTags] = useState([
        { id: 1, name: 'Tag 1', status: true },
        { id: 2, name: 'Tag 2', status: false }
    ])
    const [search, setSearch] = useState('')

    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline,
            Placeholder.configure({ placeholder: 'Write something here...' }),
            TextAlign.configure({ types: ['heading', 'paragraph'] })
        ],
        autofocus: true
    })

    // Add a new state to store uploaded image URL
    const [uploadedImageUrl, setUploadedImageUrl] = useState('')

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
                    toast.error('Image upload failed')
                }
            }
        }
    })

    const handleSubmit = async () => {
        const newErrors = {
            sortingNo: sortingNo ? '' : 'Sorting Number is required',
            categoryName: categoryName ? '' : 'Category Name is required',
            status: status ? '' : 'Status is required'
        }
        setErrors(newErrors)
        if (newErrors.sortingNo || newErrors.categoryName || newErrors.status) {
            return
        }

        const data = {
            sortingNo: parseInt(sortingNo, 10),
            categoryName,
            status,
            image: uploadedImageUrl
        }

        try {
            const result = await blogCategoryService.updateCategory(categoryId, data)
            toast.success(result?.message || 'Category updated successfully!')
            onSuccess?.()
            onClose?.(false)
        } catch (error) {
            if (error?.response?.status === 400) {
                toast.error(error?.response?.data?.message || 'Sorting Number already in use.')
            } else {
                toast.error('Failed to update category')
            }
            console.error(error)
        }
    }

    return (
        <div className=''>
            <div className='flex gap-4 w-full '>
                {/* Blog Category Form */}
                <Card className='w-full shadow-none'>
                    <CardHeader title='Edit Blog Category' />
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

                                        if (/^\d*$/.test(value)) {
                                            setSortingNo(e.target.value)
                                        }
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
                                        }}
                                        error={!!errors.status}
                                        helperText={errors.status}
                                        sx={{ width: 260, marginLeft: 5, marginTop: 3 }}
                                    >
                                        {/* <MenuItem value="Published">Published</MenuItem> */}
                                        <MenuItem value='INACTIVE'>Inactive</MenuItem>
                                        <MenuItem value='ACTIVE'>Active</MenuItem>
                                    </CustomTextField>
                                </Grid2>

                                {/* Add vertical spacing with mt */}
                                <Grid2 item mt={14}>
                                    <Box display='flex' gap={4} ml={5}>
                                        <Button
                                            variant='contained'
                                            sx={{ color: 'white' }}
                                            onClick={() => {
                                                handleSubmit()
                                            }}
                                        >
                                            Save
                                        </Button>
                                    </Box>
                                </Grid2>
                            </Grid2>
                        </Grid>
                    </CardContent>
                </Card>

                {/* Upload Image Section */}
                <Card className='shadow-none'>
                    <CardHeader title='Upload Image' />
                    <CardContent>
                        <div
                            {...getRootProps()}
                            className='border-dashed border-2 border-gray-300 p-8 rounded-md text-center hover:bg-gray-50 transition'
                        >
                            <input {...getInputProps()} />
                            <Avatar sx={{ width: 8, height: 8, mx: 'auto', mb: 2, bgcolor: 'grey.100' }} variant='rounded'>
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
        </div>
    )
}
