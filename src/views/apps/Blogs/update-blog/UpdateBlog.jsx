'use client'

import {
  Card,
  CardHeader,
  CardContent,
  Divider,
  Typography,
  TextField,
  MenuItem,
  Autocomplete,
  Button,
  Box
} from '@mui/material'
import Grid from '@mui/material/Grid'

import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useDropzone } from 'react-dropzone'
import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'
import classnames from 'classnames'
import { toast } from 'react-toastify'
import { useParams, useRouter } from 'next/navigation'

import CustomIconButton from '@core/components/mui/IconButton'
import CustomTextField from '@core/components/mui/TextField'
import ImageFile from './image'

import '@/libs/styles/tiptapEditor.css'

import blogService from '@/services/blog/blogservice'
import blogTagService from '@/services/blog/blogTagService'
import blogCategoryService from '@/services/blog/blogCategoryservice'
import { getValue } from '@mui/system'

const EditorToolbar = ({ editor }) => {
  if (!editor) return null

  const buttons = [
    { icon: 'tabler-bold', action: () => editor.chain().focus().toggleBold().run(), active: editor.isActive('bold') },
    {
      icon: 'tabler-underline',
      action: () => editor.chain().focus().toggleUnderline().run(),
      active: editor.isActive('underline')
    },
    {
      icon: 'tabler-italic',
      action: () => editor.chain().focus().toggleItalic().run(),
      active: editor.isActive('italic')
    },
    {
      icon: 'tabler-strikethrough',
      action: () => editor.chain().focus().toggleStrike().run(),
      active: editor.isActive('strike')
    },
    {
      icon: 'tabler-align-left',
      action: () => editor.chain().focus().setTextAlign('left').run(),
      active: editor.isActive({ textAlign: 'left' })
    },
    {
      icon: 'tabler-align-center',
      action: () => editor.chain().focus().setTextAlign('center').run(),
      active: editor.isActive({ textAlign: 'center' })
    },
    {
      icon: 'tabler-align-right',
      action: () => editor.chain().focus().setTextAlign('right').run(),
      active: editor.isActive({ textAlign: 'right' })
    },
    {
      icon: 'tabler-align-justified',
      action: () => editor.chain().focus().setTextAlign('justify').run(),
      active: editor.isActive({ textAlign: 'justify' })
    }
  ]

  return (
    <div className='flex flex-wrap gap-x-3 gap-y-1 pbs-6 pbe-4 pli-6'>
      {buttons.map((btn, idx) => (
        <CustomIconButton
          key={idx}
          {...(btn.active && { color: 'primary' })}
          variant='tonal'
          size='small'
          onClick={btn.action}
        >
          <i className={classnames(btn.icon, { 'text-textSecondary': !btn.active })} />
        </CustomIconButton>
      ))}
    </div>
  )
}

const UpdateBlog = () => {
  const { id } = useParams()
  const router = useRouter()

  const [productKeywords, setProductKeywords] = useState([])
  const [seoKeywords, setSeoKeywords] = useState([])
  const [files, setFiles] = useState('') // This will store either string (existing image) or File object (new image)
  const [originalImage, setOriginalImage] = useState('') // Store original image path
  const [blogTagList, setBlogTagList] = useState([])
  const [blogCategoryList, setBlogCategoryList] = useState([])

  const handleSend = () => {
    router.push(`/en/apps/blogs/blog-list`)
  }

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    getValues
  } = useForm({
    defaultValues: {
      title: '',
      author: '',
      metaTitle: '',
      metaDescription: '',
      Tags: [],
      category: '',
      status: ''
    }
  })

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

  useEffect(() => {
    if (!editor) return

    const fetchData = async () => {
      try {
        const [blogRes, tagRes, catRes] = await Promise.all([
          blogService.getSingleBlog(id),
          blogTagService.getBlogTag(),
          blogCategoryService.getBlogCategory()
        ])

        const blog = blogRes.data

        setBlogTagList(tagRes.data)
        setBlogCategoryList(catRes.data)

        setValue('title', blog.blogTitle)
        setValue('author', blog.authorName)
        setValue('metaTitle', blog.metaTitle)
        setValue('metaDescription', blog.metaDescription)
        setValue('category', blog.category || '')
        setValue('Tags', blog.tags?.map(tag => tag) || [])
        setValue('status', blog.status || '')

        // Store both original and current image
        setOriginalImage(blog.image)
        setFiles(blog.image)

        setProductKeywords(blog.blogKeywords || [])
        setSeoKeywords(blog.seoKeywords || [])
        editor.commands.setContent(blog.description || '')
      } catch (error) {
        console.error(error)
        toast.error('Failed to load blog details')
      }
    }

    fetchData()
  }, [editor])

  const onSubmit = async data => {
    try {
      const formData = new FormData()
      formData.append('blogTitle', data.title)
      formData.append('authorName', data.author)
      formData.append('metaTitle', data.metaTitle)
      formData.append('metaDescription', data.metaDescription)
      formData.append('description', editor?.getHTML() || '')
      formData.append('category', data.category)
      formData.append('tags', JSON.stringify(data.Tags))
      formData.append('blogKeywords', JSON.stringify(productKeywords))
      formData.append('seoKeywords', JSON.stringify(seoKeywords))
      formData.append('status', data.status)

      // Check if a new image file was uploaded
      // If files is a File object (not a string), it means a new image was selected
      if (files && typeof files === 'object' && files.name) {
        formData.append('image', files)
      } else if (Array.isArray(files) && files.length > 0 && typeof files[0] === 'object') {
        formData.append('image', files[0])
      }
      // If files is still a string, it means no new image was uploaded, so we don't append anything

      const res = await blogService.updateBlog(id, formData)
      toast.success(res?.data?.message || 'Blog updated successfully!')
      handleSend()
    } catch (error) {
      toast.error(error.message || 'Failed to update blog')
    }
  }

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: acceptedFiles => {
      if (acceptedFiles.length > 0) {
        // Store the new file object directly, not in an array
        setFiles(acceptedFiles[0])
      }
    }
  })

  // Function to get image source for display
  const getImageSrc = () => {
    if (typeof files === 'string') {
      // Original image from server
      return `http://localhost:8000/${files}`
    } else if (files && typeof files === 'object') {
      // New uploaded file - create preview URL
      return URL.createObjectURL(files)
    }
    return null
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='flex gap-4'>
      {/* Blog Info Panel */}
      <Card className='w-[86%]'>
        <CardHeader title='Update Blog' />
        <CardContent>
          <Grid container spacing={6}>
            {/* Blog Title */}
            <Grid item xs={12}>
              <Controller
                name='title'
                control={control}
                rules={{ required: 'Blog title is required' }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    label='Blog Title'
                    error={!!errors.title}
                    helperText={errors.title?.message}
                  />
                )}
              />
            </Grid>

            {/* Category */}
            <Grid item xs={12}>
              <Controller
                name='category'
                control={control}
                rules={{ required: 'Category is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Category'
                    size='small'
                    value={field.value || ''}
                    onChange={field.onChange}
                    error={!!errors.category}
                    helperText={errors.category?.message}
                  >
                    <MenuItem value='' disabled>
                      Select Category
                    </MenuItem>
                    {blogCategoryList.map(cat => (
                      <MenuItem selected={cat._id === getValue('category')} key={cat._id} value={cat._id}>
                        {cat.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>

            {/* Tags */}
            <Grid item xs={12}>
              <Controller
                name='Tags'
                control={control}
                rules={{ required: 'Tags are required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Tags'
                    size='small'
                    SelectProps={{
                      multiple: true,
                      value: field.value || [],
                      onChange: event => field.onChange(event.target.value)
                    }}
                    error={!!errors.Tags}
                    helperText={errors.Tags?.message}
                  >
                    <MenuItem value='' disabled>
                      Select Tags
                    </MenuItem>
                    {blogTagList.map(tag => (
                      <MenuItem key={tag._id} value={tag._id}>
                        {tag.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>

            {/* Image Upload */}
            <Grid item xs={12}>
              <Typography className='mb-1'>
                Image Upload
              </Typography>
              <Card className='p-0 border shadow-none'>
                {getImageSrc() && (
                  <img
                    className='mt-4 ml-44 rounded-md h-40'
                    src={getImageSrc()}
                    alt='Blog Image'
                  />
                )}
                <ImageFile onFileChange={setFiles} />
              </Card>
            </Grid>

            {/* Blog Content */}
            <Grid item xs={12}>
              <Typography className='mb-1'>
                Content / Description <span className='text-red-600'>*</span>
              </Typography>
              <Card className='p-0 border shadow-none'>
                <CardContent className='p-0'>
                  <EditorToolbar editor={editor} />
                  <Divider className='mx-6' />
                  <EditorContent editor={editor} className='min-h-[135px] px-6 py-4' />
                </CardContent>
              </Card>
            </Grid>

            {/* Author */}
            <Grid item xs={12}>
              <Controller
                name='author'
                control={control}
                rules={{ required: 'Author name is required' }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    size='small'
                    label='Author Name'
                    error={!!errors.author}
                    helperText={errors.author?.message}
                  />
                )}
              />
            </Grid>

            {/* Product Keywords */}
            <Grid item xs={12}>
              <Autocomplete
                multiple
                freeSolo
                disableCloseOnSelect
                options={[]}
                value={productKeywords}
                onChange={(event, newValue) => {
                  const last = newValue[newValue.length - 1]
                  if (typeof last === 'string' && last.includes(',')) {
                    const split = last
                      .split(',')
                      .map(i => i.trim())
                      .filter(Boolean)
                    setProductKeywords([...new Set([...newValue.slice(0, -1), ...split])])
                  } else {
                    setProductKeywords(newValue)
                  }
                }}
                renderInput={params => (
                  <CustomTextField {...params} fullWidth label='Product Keywords (Press Enter To Add More Key Words)' placeholder='Add  Keywords' />
                )}
              />
            </Grid>

            {/* Status */}
            <Grid item xs={12}>
              <Controller
                name='status'
                control={control}
                rules={{ required: 'Status is required' }}
                render={({ field }) => (
                  <TextField {...field} disabled select fullWidth label='Status' size='small'>
                    <MenuItem value='PENDING'>Pending</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            {/* Submit Buttons */}
            <Grid xs={12}>
              <Box display='flex' gap={2} justifyContent='end' mt={4}>
                <Button type='submit' variant='contained' sx={{ color: 'white' }}>
                  Update
                </Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* SEO Settings Panel */}
      <Card className='w-[44%]'>
        <CardHeader title='SEO Settings' />
        <CardContent>
          <Grid container spacing={6}>
            {/* Meta Title */}
            <Grid item xs={12}>
              <Controller
                name='metaTitle'
                control={control}
                rules={{ required: 'Meta title is required' }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    label='Meta Title'
                    error={!!errors.metaTitle}
                    helperText={errors.metaTitle?.message}
                  />
                )}
              />
            </Grid>

            {/* SEO Keywords */}
            <Grid item xs={12}>
              <Autocomplete
                multiple
                freeSolo
                disableCloseOnSelect
                options={[]}
                value={seoKeywords}
                onChange={(event, newValue) => {
                  const last = newValue[newValue.length - 1]
                  if (typeof last === 'string' && last.includes(',')) {
                    const split = last
                      .split(',')
                      .map(i => i.trim())
                      .filter(Boolean)
                    setSeoKeywords([...new Set([...newValue.slice(0, -1), ...split])])
                  } else {
                    setSeoKeywords(newValue)
                  }
                }}
                renderInput={params => (
                  <CustomTextField {...params} fullWidth label='SEO Keywords (Press Enter To Add More Key Words)' placeholder='Add Keywords' />
                )}
              />
            </Grid>

            {/* Meta Description */}
            <Grid item xs={12}>
              <Controller
                name='metaDescription'
                control={control}
                rules={{ required: 'Meta description is required' }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    label='Meta Description'
                    multiline
                    rows={6}
                    error={!!errors.metaDescription}
                    helperText={errors.metaDescription?.message}
                  />
                )}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </form>
  )
}

export default UpdateBlog
