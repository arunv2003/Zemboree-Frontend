'use client'

import {
  Card,
  CardHeader,
  CardContent,
  Divider,
  Grid,
  Typography,
  TextField,
  MenuItem,
  Autocomplete,
  Avatar,
  Button,
  List,
  ListItem
} from '@mui/material';


import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import classnames from 'classnames'
import { useDropzone } from 'react-dropzone'
import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'

import CustomIconButton from '@core/components/mui/IconButton'
import CustomTextField from '@core/components/mui/TextField'

import '@/libs/styles/tiptapEditor.css'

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

const AddBlog = () => {
  const [files, setFiles] = useState([])
  const [productKeywords, setProductKeywords] = useState([])
  const [seoKeywords, setSeoKeywords] = useState([])
  const [editorContent, setEditorContent] = useState('')

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm()

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: acceptedFiles => setFiles(acceptedFiles)
  })

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({ placeholder: 'Write something here...' }),
      TextAlign.configure({ types: ['heading', 'paragraph'] })
    ],
    content: '<p>Write here...</p>',
    autofocus: true
  })

  useEffect(() => {
    if (editor) {
      editor.on('update', () => {
        setEditorContent(editor.getHTML())
      })
    }
  }, [editor])

  const onSubmit = data => {
    if (!editorContent || editorContent === '<p></p>') {
      alert('Content is required')
      return
    }
    if (!files.length) {
      alert('Please upload an image')
      return
    }

    console.log('Form Submitted:', { ...data, content: editorContent, image: files[0] })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='flex gap-4'>
      <Card className='w-[86%]'>
        <CardHeader title='Add Blog' />
        <CardContent>
          <Grid container spacing={6}>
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
                    label='Choose Category'
                    size="small"
                    SelectProps={{
                      multiple: true,
                      value: field.value || [],
                      onChange: event => field.onChange(event.target.value)
                    }}
                    error={!!errors.category}
                    helperText={errors.category?.message}
                  >
                    <MenuItem value='study'>Study</MenuItem>
                    <MenuItem value='reading'>Book Reading</MenuItem>
                    <MenuItem value='speaking'>Speaking</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            {/* Upload Image */}
            {/* <Grid item xs={12}>
              <Card>
                <CardHeader
                  title='Upload Image'
                  action={
                    <Typography color='primary' className='cursor-pointer'>
                      Add media from URL
                    </Typography>
                  }


                />
                <CardContent>
                  <div
                    {...getRootProps()}
                    className='border-dashed border-2 border-gray-300 p-8 rounded-md text-center hover:bg-gray-50 transition'
                  >
                    <input {...getInputProps()} />
                    <Avatar sx={{ width: 48, height: 48, mx: 'auto', mb: 2, bgcolor: 'grey.100' }} variant='rounded'>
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
            </Grid> */}

            <Grid item xs={12}>
              <Controller
                name='image'
                control={control}
                defaultValue={null}
                rules={{ required: 'Image is required' }}
                render={({ field }) => {
                  const { onChange, value } = field
                  const { getRootProps, getInputProps } = useDropzone({
                    accept: { 'image/*': [] },
                    onDrop: acceptedFiles => {
                      if (acceptedFiles.length) {
                        onChange(acceptedFiles[0])
                      }
                    }
                  })

                  return (
                    <Card>
                      <CardHeader
                        title='Upload Image'
                        action={
                          <Typography color='primary' className='cursor-pointer'>
                            Add media from URL
                          </Typography>
                        }
                      />
                      <CardContent>
                        <div
                          {...getRootProps()}
                          className='border-dashed border-2 border-gray-300 p-8 rounded-md text-center hover:bg-gray-50 transition'
                        >
                          <input {...getInputProps()} />
                          <Avatar sx={{ width: 48, height: 48, mx: 'auto', mb: 2, bgcolor: 'grey.100' }} variant='rounded'>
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
                        {value && (
                          <List className='mt-4'>
                            <ListItem disablePadding>{value.name} - {value.size} bytes</ListItem>
                          </List>
                        )}
                        {errors.image && <Typography className='text-red-500 text-sm mt-2'>{errors.image.message}</Typography>}
                      </CardContent>
                    </Card>
                  )
                }}
              />
            </Grid>


            {/* Content Editor */}
            <Grid item xs={12}>
              <Typography className='mb-1'>
                Content / Description <span className='text-red-600'>*</span>
              </Typography>
              <Card className='p-0 border shadow-none'>
                <CardContent className='p-0'>
                  <EditorToolbar editor={editor}  />
                  <Divider className='mx-6' />
                  <EditorContent editor={editor} className='min-h-[135px] overflow-y-auto flex px-6 py-4' />
                </CardContent>
              </Card>
            </Grid>

            {/* Author Name */}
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
                rules={{ required: 'Category is required' }}// first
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
                  <CustomTextField {...params} fullWidth label='Product Keywords' placeholder='Fashion, Trending' error={!!errors.author}
                    helperText={errors.author?.message} /> //second

                )}
              />
            </Grid>

            {/* Tags */}
            <Grid item xs={6}>
              <Controller
                name='tag'
                control={control}
                rules={{ required: 'Tag is required' }}
                render={({ field }) => (
                  <>
                    <label className='block text-sm font-medium mb-1'>Tags</label>
                    <select
                      {...field}
                      className='w-full border border-gray-300 bg-[#bfcbf5] rounded px-3 py-2 focus:outline-none text-sm'
                    >
                      <option value=''>Choose One</option>
                      <option value='ge'>General</option>
                      <option value='tech'>Technology</option>
                      <option value='life'>Lifestyle</option>
                    </select>
                    {errors.tag && <Typography className='text-red-500 text-sm'>{errors.tag.message}</Typography>}
                  </>
                )}
              />
            </Grid>

            {/* Submit */}
            <Grid item xs={12} className='flex justify-between gap-4 mt-6'>
              <div>
                <p>Employee Id/Name</p>
              </div>
              <div className='flex gap-5'>
                <buttonz
                  type='submit'
                  className='h-[38px] px-6 rounded bg-[#a88935] text-white text-sm cursor-pointer font-medium hover:bg-[#e60000]'
                >
                  Save
                </buttonz>
                <button
                  type='button'
                  className='h-[38px] px-4 rounded border border-gray-400 text-sm cursor-pointer text-black'
                >
                  Cancel
                </button>
              </div>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* SEO Section */}
      <Card className='w-[44%]'>
        <CardHeader title='SEO Setting' />
        <CardContent>
          <Grid container spacing={6}>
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
                    placeholder='Meta Title'
                    error={!!errors.metaTitle}
                    helperText={errors.metaTitle?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Autocomplete
                multiple
                freeSolo
                disableCloseOnSelect
                rules={{ required: 'Category is required' }}// first
                options={[]}
                value={seoKeywords}
                onChange={(event, newValue) => {
                  const last = newValue[newValue.length - 1]
                  if (typeof last === 'string' && last.includes(',')) {
                    const split = last
                      .split(',')
                      .map(i => i.trim())
                      .filter(Boolean)
                    setseoKeywords([...new Set([...newValue.slice(0, -1), ...split])])
                  } else {
                    setseoKeywords(newValue)
                  }
                }}
                renderInput={params => (
                  <CustomTextField {...params} fullWidth label='SEO Keywords' placeholder='Fashion, Trending' error={!!errors.author}
                    helperText={errors.author?.message} /> //second

                )}
              />
            </Grid>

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

export default AddBlog
