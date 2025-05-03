'use client'

// MUI Imports
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import TextField from '@mui/material/TextField'

// React & Others
import { useState, useEffect } from 'react'
import classnames from 'classnames'
import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'

// Components Imports
import CustomIconButton from '@core/components/mui/IconButton'
import CustomTextField from '@core/components/mui/TextField'

// Styles
import '@/libs/styles/tiptapEditor.css'
import { getLocalizedUrl } from '@/utils/i18n'

// Services
import categoryService from '@/services/category/category.service'
import { toast } from 'react-toastify'
import { useParams, useRouter } from 'next/navigation'

const EditorToolbar = ({ editor }) => {
  if (!editor) return null

  return (
    <div className='flex flex-wrap gap-x-3 gap-y-1 pbs-6 pbe-4 pli-6'>
      {[
        { icon: 'bold', command: () => editor.chain().focus().toggleBold().run() },
        { icon: 'underline', command: () => editor.chain().focus().toggleUnderline().run() },
        { icon: 'italic', command: () => editor.chain().focus().toggleItalic().run() },
        { icon: 'strikethrough', command: () => editor.chain().focus().toggleStrike().run() }
      ].map(({ icon, command }) => (
        <CustomIconButton
          key={icon}
          {...(editor.isActive(icon) && { color: 'primary' })}
          variant='tonal'
          size='small'
          onClick={command}
        >
          <i className={classnames(`tabler-${icon}`, { 'text-textSecondary': !editor.isActive(icon) })} />
        </CustomIconButton>
      ))}
      {['left', 'center', 'right', 'justify'].map(align => (
        <CustomIconButton
          key={align}
          {...(editor.isActive({ textAlign: align }) && { color: 'primary' })}
          variant='tonal'
          size='small'
          onClick={() => editor.chain().focus().setTextAlign(align).run()}
        >
          <i
            className={classnames(`tabler-align-${align === 'justify' ? 'justified' : align}`, {
              'text-textSecondary': !editor.isActive({ textAlign: align })
            })}
          />
        </CustomIconButton>
      ))}
    </div>
  )
}

const CategoryInformation = () => {
  const router = useRouter()
  const { id } = useParams()

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'INACTIVE',
    iconImage: null,
    thumbImage: null,
    bannerImageWeb: null,
    bannerImageApp: null
  })

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Placeholder.configure({ placeholder: 'Write something here...' })
    ],
    content: `<p>Keep your account secure with authentication step.</p>`
  })

  // Fetch existing category
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await categoryService.getCategoryById(id)
        const data = res.data
        console.log(data, 'data data data data')
        setFormData({
          name: data.name,
          description: data.description,
          status: data.status || 'INACTIVE',
          iconImage: null,
          thumbImage: null,
          bannerImageWeb: null,
          bannerImageApp: null
        })

        editor?.commands.setContent(data.description || '')
      } catch (err) {
        console.error(err)
        toast.error('Failed to fetch category')
      }
    }

    if (id) fetchData()
  }, [id, editor])

  const handleChange = e => {
    const { name, value, files } = e.target
    if (files) {
      setFormData(prev => ({ ...prev, [name]: files[0] }))
    } else {
      setFormData(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = async () => {
    try {
      const userData = new FormData()
      userData.append('name', formData.name)
      userData.append('description', editor?.getHTML() || '')
      userData.append('status', formData.status)
      if (formData.iconImage) userData.append('iconImage', formData.iconImage)
      if (formData.thumbImage) userData.append('thumbImage', formData.thumbImage)
      if (formData.bannerImageWeb) userData.append('bannerImageWeb', formData.bannerImageWeb)
      if (formData.bannerImageApp) userData.append('bannerImageApp', formData.bannerImageApp)

      await categoryService.updateCategory(id, userData)
      toast.success('Category Updated Successfully')
      router.push('/en/apps/listing/masters/view-category')
    } catch (err) {
      console.error(err)
      toast.error('Something Went Wrong')
    }
  }

  return (
    <Card>
      <CardHeader title='Category Information' />
      <CardContent>
        <Grid container spacing={6} className='mbe-6'>
          <Grid size={{ xs: 12, md: 4 }}>
            <CustomTextField
              fullWidth
              label='Category Name'
              name='name'
              value={formData.name}
              onChange={handleChange}
              placeholder='Enter Category Name'
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <CustomTextField
              fullWidth
              label='Description'
              name='description'
              value={formData.description}
              onChange={handleChange}
              placeholder='Enter Description'
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <CustomTextField
              select
              fullWidth
              label='Status'
              name='status'
              value={formData.status}
              onChange={handleChange}
            >
              <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
              <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
            </CustomTextField>
          </Grid>
        </Grid>
        <Grid container spacing={6} className='mbe-6'>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              type='file'
              name='iconImage'
              label='Icon Image'
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              inputProps={{ accept: 'image/*' }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              type='file'
              name='thumbImage'
              label='Thumbnail Image'
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              inputProps={{ accept: 'image/*' }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              type='file'
              name='bannerImageWeb'
              label='Banner Image Web'
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              inputProps={{ accept: 'image/*' }}
            />
          </Grid>
        </Grid>
        <Grid container spacing={6} className='mbe-6'>
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              type='file'
              name='bannerImageApp'
              label='Banner Image Application'
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
              inputProps={{ accept: 'image/*' }}
            />
          </Grid>
        </Grid>

        <Grid container spacing={6} className='mbe-6'>
          <Grid size={{ xs: 3, md: 3 }}>
            <Button variant='contained' onClick={handleSubmit}>
              Update Category
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default CategoryInformation
