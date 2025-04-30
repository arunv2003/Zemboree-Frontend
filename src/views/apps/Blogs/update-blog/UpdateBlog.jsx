// 'use client'

// import {
//   Card,
//   CardHeader,
//   CardContent,
//   Divider,
//   Typography,
//   TextField,
//   MenuItem,
//   Button,
//   Box,
//   Grid2
// } from '@mui/material'
// import Grid from "@mui/material/Grid2"

// import { useState, useEffect } from 'react'
// import { useEditor } from '@tiptap/react'
// import { StarterKit } from '@tiptap/starter-kit'
// import { Underline } from '@tiptap/extension-underline'
// import { Placeholder } from '@tiptap/extension-placeholder'
// import { TextAlign } from '@tiptap/extension-text-align'
// import { EditorContent } from '@tiptap/react'

// import blogService from '@/services/blog/blogservice'

// import '@/libs/styles/tiptapEditor.css'
// import { useParams } from 'next/navigation'
// import blogCategoryService from '@/services/blog/blogCategoryservice'
// import blogTagService from '@/services/blog/blogTagService'

// const UpdateBlog = () => {
//   const id = useParams()
//   const blogId = id.id

//   const [singleData, setSingleData] = useState(null)
//   const [blogTagList, setBlogTagList] = useState([])
//   const [blogCategoryList, setBlogCategoryList] = useState([])




//   const [formData, setFormData] = useState({
//     blogTitle: '',
//     authorName: '',
//     category: '',
//     status: ''
//   })

//   const [editorContent, setEditorContent] = useState('')

//   const editor = useEditor({
//     extensions: [
//       StarterKit,
//       Underline,
//       Placeholder.configure({ placeholder: 'Write something here...' }),
//       TextAlign.configure({ types: ['heading', 'paragraph'] })
//     ],
//     content: '',
//     autofocus: true
//   })

//   // Fetch single blog data
//   useEffect(() => {
//     const fetchData = async () => {
//       const result = await blogService.getSingleBlog(blogId)
//       setSingleData(result.data)
//     }
//     if (blogId) {
//       fetchData()
//     }
//   }, [blogId])

//   // Set formData and editor content when data is loaded


//   useEffect(() => {
//     if (singleData) {
//       setFormData({
//         blogTitle: singleData?.blogTitle || '',
//         authorName: singleData?.authorName || '',
//         category: singleData?.category || '',
//         status: singleData?.status || ''

//       })
//       editor?.commands.setContent(singleData?.content || '')
//     }
//   }, [singleData, editor])

//   // Fetch blog tags and categories
//   useEffect(() => {
//     const fetchTagsAndCategories = async () => {
//       const [tagsRes, categoriesRes] = await Promise.all([
//         blogTagService.getBlogTag(),
//         blogCategoryService.getBlogCategory()
//       ])
//       setBlogTagList(tagsRes.data)
//       setBlogCategoryList(categoriesRes.data)
//     }
//     fetchTagsAndCategories()
//   }, [])

//   // Handle form field change
//   const handleChange = (field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: value
//     }))
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     console.log(blogId)
//     console.log(formData)
//     const result = await blogService.updateBlog(blogId, formData)
//     console.log(result)
//   }



//   const handleReset = () => {
//     if (singleData) {
//       setFormData({
//         blogTitle: singleData?.blogTitle || '',
//         authorName: singleData?.authorName || '',
//         category: singleData?.category || '',
//         status: singleData?.status || ''
//       })
//       editor?.commands.setContent(singleData?.content || '')
//     }
//     // console.log('singleDaya', singleData)  Edit page work here
//   }

//   const [updateList, SetUpdateList] = useState([])


//   return (
//     <form onSubmit={handleSubmit} className='flex gap-4'>
//       <Card className='w-[86%]'>
//         <CardHeader title='Update Blog' />
//         <CardContent>
//           <Grid container spacing={6}>
//             {/* Author */}
//             <Grid size={{ xs: 12 }}>
//               <TextField
//                 fullWidth
//                 size='small'
//                 label='Author Name'
//                 // //authorName, status, blogTitle, category
//                 value={formData.authorName}
//                 onChange={(e) => handleChange('authorName', e.target.value)}
//               />
//             </Grid>

//             {/* Title */}
//             <Grid size={{ xs: 12 }}>
//               <TextField
//                 fullWidth
//                 size='small'
//                 label='Blog Title'
//                 value={formData.blogTitle}
//                 onChange={(e) => handleChange('blogTitle', e.target.value)}
//               />
//             </Grid>

//             {/* Status */}
//             <Grid size={{ xs: 12 }}>
//               <TextField
//                 select
//                 fullWidth
//                 label='Status'
//                 size='small'
//                 value={formData.status}
//                 onChange={(e) => handleChange('status', e.target.value)}
//               >
//                 <MenuItem value=''>Select Status</MenuItem>
//                 <MenuItem value='ACTIVE'>Active</MenuItem>
//                 <MenuItem value='INACTIVE'>Inactive</MenuItem>
//               </TextField>
//             </Grid>

//             {/* Category */}
//             <Grid size={{ xs: 12 }}>
//               <TextField
//                 select
//                 fullWidth
//                 label='Category'
//                 size='small'
//                 value={formData.category}
//                 onChange={(e) => handleChange('category', e.target.value)}
//               >
//                 <MenuItem value=''>Select Category</MenuItem>
//                 {blogCategoryList && blogCategoryList.map((item) => (
//                   <MenuItem key={item._id} value={item._id}>
//                     {item.name}
//                   </MenuItem>
//                 ))}
//               </TextField>
//             </Grid>

//             {/* Submit Buttons */}
//             <Grid2 size={{ xs: 12 }}>
//               <Box display="flex" gap={2} mb={3} mt={6} ml={220}>
//                 <Button type="submit" variant="contained" sx={{ color: 'white' }}>
//                   Save
//                 </Button>
//                 <Button variant="outlined" onClick={handleReset}>
//                   Cancel
//                 </Button>
//               </Box>
//             </Grid2>
//           </Grid>
//         </CardContent>
//       </Card>
//     </form>
//   )
// }

// export default UpdateBlog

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
  Avatar,
  Button,
  List,
  ListItem,
  IconButton,
  Box,
  Grid2
} from '@mui/material'

import Grid from "@mui/material/Grid2"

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
import CustomAutocomplete from '@core/components/mui/Autocomplete'
// Api Call import
import blogService from '@/services/blog/blogservice'
import blogTagService from '@/services/blog/blogTagService'

import ImageFile from "./image"

import '@/libs/styles/tiptapEditor.css'
import { toast } from 'react-toastify'
import blogCategoryService from '@/services/blog/blogCategoryservice'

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

const UpdateBlog = () => {

  useEffect(() => {
    handleBlogTagGet()
    handleBlogCategoryGet()
  }, [])

  const handleBlogTagGet = async () => {
    const res = await blogTagService.getBlogTag();
    setBlogTagList(res.data)
  }

  const handleBlogCategoryGet = async () => {
    const res = await blogCategoryService.getBlogCategory();
    setBlogCategoryTagList(res.data)
  }

  const [productKeywords, setProductKeywords] = useState([])
  const [seoKeywords, setSeoKeywords] = useState([])
  const [files, setFiles] = useState([])
  const [editorContent, setEditorContent] = useState('')
  const [blogTagList, setBlogTagList] = useState([]);
  const [blogCategoryList, setBlogCategoryTagList] = useState([]);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      title: '',
      author: '',
      metaTitle: '',
      metaDescription: '',
      Tags: [],
      category: ''
    }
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

  console.log(files, "file file")

  const onSubmit = async data => {
    try {

      console.log(data, "data data")
      console.log(files, "file file")

      const formData = new FormData()
      formData.append('blogTitle', data.title)
      formData.append('authorName', data.author)
      formData.append('metaTitle', data.metaTitle)
      formData.append('metaDescription', data.metaDescription)
      formData.append('description', editorContent)

      formData.append('category', data.category || '')

      formData.append('tags', JSON.stringify(data.Tags))
      formData.append('blogKeywords', JSON.stringify(productKeywords))
      formData.append('seoKeywords', JSON.stringify(seoKeywords))
      formData.append('status', data.status)



      if (files.length) {
        formData.append('image', files[0]) // just the first file
      }
      console.log(files, "files")
      const response = await blogService.addBlog(formData)
      toast.success(response?.data)
      reset()
      setFiles([])
      setProductKeywords([])
      setSeoKeywords([])
    } catch (error) {
      // console.error('Error submitting form:', error)
      toast.error(error.message)
    }
  }

  const { getRootProps, getInputProps } = useDropzone({
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles.map(file => Object.assign(file)))
    }
  })

  const categories = [
    { label: 'General', value: 'ge' },
    { label: 'Technology', value: 'tech' },
    { label: 'Lifestyle', value: 'life' }
  ]
  const productStatusObj = {
    ACTIVE: { title: 'ACTIVE', color: 'success' },
    INACTIVE: { title: 'INACTIVE', color: 'warning' }
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)} className='flex gap-4'>
      <Card className='w-[86%]'>
        <CardHeader title='Add Blog' />
        <CardContent>
          <Grid container spacing={6}>
            {/* Title */}
            <Grid size={{ xs: 12 }}>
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


            <Controller
              name='category' // ✅ lowercase
              control={control}
              rules={{ required: 'Category is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  fullWidth
                  label='Category'
                  size='small'
                  SelectProps={{
                    multiple: false,
                    value: field.value || '',
                    onChange: event => field.onChange(event.target.value)
                  }}
                  error={!!errors.category}
                  helperText={errors.category?.message}
                >
                  <MenuItem value='' disabled>Select Category</MenuItem>
                  {blogCategoryList && blogCategoryList.map((item) => (
                    <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                  ))}
                </TextField>
              )}
            />

            {/* Tags */}
            <Grid size={{ xs: 12 }}>
              <Controller
                name='Tags'
                control={control}
                rules={{ required: 'Tags is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Tag'
                    size='small'
                    SelectProps={{
                      multiple: true,
                      value: field.value || [],
                      onChange: event => field.onChange(event.target.value)
                    }}
                    error={!!errors.Tags}
                    helperText={errors.Tags?.message}
                  >
                    <MenuItem value='' disabled>Select Tag</MenuItem>
                    {blogTagList && blogTagList.map((item) => (
                      <MenuItem value={item._id}>{item.name}</MenuItem>
                    ))}


                  </TextField>
                )}
              />
            </Grid>

            {/* Image Upload */}
            <Grid size={{ xs: 12, }}>
              <Typography className='mb-1'>
                File Upload <span className='text-red-600'>*</span>
              </Typography>
              <Card className='p-0 border shadow-none'>
                <ImageFile onFileChange={(files) => setFiles(files)} />
              </Card>
            </Grid>

            {/* Content */}
            <Grid size={{ xs: 12 }}>
              <Typography className='mb-1'>
                Content / Description <span className='text-red-600'>*</span>
              </Typography>
              <Card className='p-0 border shadow-none'>
                <CardContent className='p-0'>
                  <EditorToolbar editor={editor} />
                  <Divider className='mx-6' />
                  <EditorContent editor={editor} className='min-h-[135px] overflow-y-auto flex px-6 py-4' />
                </CardContent>
              </Card>
            </Grid>

            {/* Author */}
            <Grid size={{ xs: 12 }}>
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
            <Grid size={{ xs: 12 }}>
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
                  <CustomTextField
                    {...params}
                    fullWidth
                    label='Product Keywords'
                    placeholder='Fashion, Trending'
                  />
                )}
              />
            </Grid>



            {/* Status */}
            <Grid size={{ xs: 12 }}>
              <Controller
                name='status'
                control={control}
                rules={{ required: 'Status is required' }}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    fullWidth
                    label='Status'
                    size='small'
                    value={field.value || ''}
                    onChange={field.onChange}
                    error={!!errors.status}
                    helperText={errors.status?.message}
                  >
                    <MenuItem value='' disabled>Select Status</MenuItem>
                    <MenuItem value='ACTIVE'>Active</MenuItem>
                    <MenuItem value='INACTIVE'>Inactive</MenuItem>
                  </TextField>
                )}
              />
            </Grid>


            {/* Submit Buttons */}
            <Grid2 size={{ xs: 12, ml: 6, mt: 6 }}>
              <Box display="flex" gap={2} mb={3} mt={12} ml={180}>
                <Button type="submit" variant="contained" sx={{ color: 'white' }}>
                  Save
                </Button>
                <Button variant="outlined" onClick={() => reset()}>
                  Cancel
                </Button>
              </Box>
            </Grid2>
          </Grid>
        </CardContent>
      </Card>

      {/* SEO Panel */}
      <Card className='w-[44%]'>
        <CardHeader title='SEO Setting' />
        <CardContent>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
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

            <Grid2 size={{ xs: 12, ml: 6, mt: 6 }} width={500}>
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
                  <CustomTextField
                    {...params}
                    fullWidth
                    label='SEO Keywords'
                    placeholder='Fashion, Trending'
                  />
                )}
              />
            </Grid2>


            {/* Grid2 xs={6} ml={6} mt={6} */}
            <Grid2 size={{ xs: 12, ml: 6, mt: 6 }} width={500}>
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
            </Grid2>
          </Grid>
        </CardContent>
      </Card>
    </form>
  )
}

export default UpdateBlog
