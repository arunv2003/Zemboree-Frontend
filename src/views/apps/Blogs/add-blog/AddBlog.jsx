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
} from '@mui/material'

import { useState } from 'react'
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
    { icon: 'tabler-underline', action: () => editor.chain().focus().toggleUnderline().run(), active: editor.isActive('underline') },
    { icon: 'tabler-italic', action: () => editor.chain().focus().toggleItalic().run(), active: editor.isActive('italic') },
    { icon: 'tabler-strikethrough', action: () => editor.chain().focus().toggleStrike().run(), active: editor.isActive('strike') },
    { icon: 'tabler-align-left', action: () => editor.chain().focus().setTextAlign('left').run(), active: editor.isActive({ textAlign: 'left' }) },
    { icon: 'tabler-align-center', action: () => editor.chain().focus().setTextAlign('center').run(), active: editor.isActive({ textAlign: 'center' }) },
    { icon: 'tabler-align-right', action: () => editor.chain().focus().setTextAlign('right').run(), active: editor.isActive({ textAlign: 'right' }) },
    { icon: 'tabler-align-justified', action: () => editor.chain().focus().setTextAlign('justify').run(), active: editor.isActive({ textAlign: 'justify' }) }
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
  const [category, setCategory] = useState('')
  const [tag, setTag] = useState('')
  const [files, setFiles] = useState([])
  const [productKeywords, setProductKeywords] = useState([])
  const [seoKeywords, setSeoKeywords] = useState([])

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: (acceptedFiles) => setFiles(acceptedFiles)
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

  const onSubmit = (data) => {
    console.log('Form Submitted:', data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='flex gap-4'>
      {/* Left Column */}
      <Card className='w-[86%]'>
        <CardHeader title='Add Blog' />
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={12}>
              <CustomTextField
                rules={{ required: 'Interest is required' }}
                error={!!errors.interest}
                helperText={errors.interest?.message}
                fullWidth
                label='Blog Title'
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name='interest'
                control={control}
                rules={{ required: 'Interest is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Interest'
                    SelectProps={{
                      multiple: true,
                      value: field.value || [],
                      onChange: event => field.onChange(event.target.value)
                    }}
                    error={!!errors.interest}
                    helperText={errors.interest?.message}
                  >
                    <MenuItem value='study'>Study</MenuItem>
                    <MenuItem value='reading'>Book Reading</MenuItem>
                    <MenuItem value='speaking'>Speaking</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            {/* File Upload */}
            <Grid item xs={12}>
              <Card>
                <CardHeader
                  title="Upload Image"
                  action={<Typography color="primary" className="cursor-pointer">Add media from URL</Typography>}
                />
                <CardContent>
                  <div
                    {...getRootProps()}
                    className="border-dashed border-2 border-gray-300 p-8 rounded-md text-center hover:bg-gray-50 transition"
                  >
                    <input {...getInputProps()} />
                    <Avatar sx={{ width: 48, height: 48, mx: 'auto', mb: 2, bgcolor: 'grey.100' }} variant="rounded">
                      <i className="tabler tabler-upload" />
                    </Avatar>
                    <Typography variant="h6">Drag and drop your image here</Typography>
                    <Typography variant="body2" color="text.secondary">or</Typography>
                    <Button variant="outlined" size="small" className="mt-2">Browse File</Button>
                  </div>

                  {files.length > 0 && (
                    <List className="mt-4">
                      {files.map((file, i) => (
                        <ListItem key={i} disablePadding>
                          {file.name} - {file.size} bytes
                        </ListItem>
                      ))}
                    </List>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Editor */}
            <Grid item xs={12}>
              <Typography className='mb-1'>Content / Description</Typography>
              <Card className='p-0 border shadow-none'>
                <CardContent className='p-0'>
                  <EditorToolbar editor={editor} />
                  <Divider className='mx-6' />
                  <EditorContent editor={editor} className='min-h-[135px] overflow-y-auto flex px-6 py-4' />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <CustomTextField fullWidth label='Author Name' />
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
                    const split = last.split(',').map(i => i.trim()).filter(Boolean)
                    setProductKeywords([...new Set([...newValue.slice(0, -1), ...split])])
                  } else {
                    setProductKeywords(newValue)
                  }
                }}
                filterOptions={(options, params) => {
                  const input = params.inputValue
                  if (input.includes(',')) {
                    const split = input.split(',').map(i => i.trim()).filter(Boolean)
                    return [...new Set([...options, ...split])]
                  }
                  return options
                }}
                renderInput={(params) => (
                  <CustomTextField {...params} fullWidth label='Product Keywords' placeholder='Fashion, Trending' />
                )}
              />
            </Grid>

            {/* Tags Select */}
            <Grid item xs={6}>
              <label className='block text-sm font-medium mb-1'>Tags</label>
              <select
                value={tag}
                onChange={e => setTag(e.target.value)}
                className='w-full border border-gray-300 bg-[#bfcbf5] rounded px-3 py-2 focus:outline-none text-sm'
              >
                <option value=''>Choose One</option>
                <option value='ge'>General</option>
                <option value='tech'>Technology</option>
                <option value='life'>Lifestyle</option>
              </select>
            </Grid>

            {/* Submit/Cancel */}
            <Grid item xs={12} className='flex justify-between gap-4 mt-6'>
              <div>
                <p>Employee Id/Name</p>
              </div>
              <div className='flex gap-5'>
                <button
                  type='submit'
                  className='h-[38px] px-6 rounded bg-[#a88935] text-white text-sm cursor-pointer font-medium hover:bg-[#e60000]'
                >
                  Save
                </button>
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

      {/* Right Column - SEO Settings */}
      <Card className='w-[44%]'>
        <CardHeader title='SEO Setting' />
        <CardContent>
          <Grid container spacing={6}>
            <Grid item xs={12}>
              <CustomTextField fullWidth label='Meta Title' placeholder='Meta Title' />
            </Grid>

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
                    const split = last.split(',').map(i => i.trim()).filter(Boolean)
                    setSeoKeywords([...new Set([...newValue.slice(0, -1), ...split])])
                  } else {
                    setSeoKeywords(newValue)
                  }
                }}
                filterOptions={(options, params) => {
                  const input = params.inputValue
                  if (input.includes(',')) {
                    const split = input.split(',').map(i => i.trim()).filter(Boolean)
                    return [...new Set([...options, ...split])]
                  }
                  return options
                }}
                renderInput={(params) => (
                  <CustomTextField {...params} fullWidth label='SEO Keywords' placeholder='SEO, Marketing' />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <CustomTextField multiline fullWidth rows={6} label='Meta Description' placeholder='Meta Description' />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </form>
  )
}

export default AddBlog
