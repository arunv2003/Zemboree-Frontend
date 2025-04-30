'use client'

// MUI Imports
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'

// Third-party Imports
import classnames from 'classnames'
import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'

// Components Imports
import CustomIconButton from '@core/components/mui/IconButton'
import CustomTextField from '@core/components/mui/TextField'

// Style Imports
import '@/libs/styles/tiptapEditor.css'

const EditorToolbar = ({ editor }) => {
  if (!editor) {
    return null
  }

  return (
    <div className='flex flex-wrap gap-x-3 gap-y-1 pbs-6 pbe-4 pli-6'>
      <CustomIconButton
        {...(editor.isActive('bold') && { color: 'primary' })}
        variant='tonal'
        size='small'
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <i className={classnames('tabler-bold', { 'text-textSecondary': !editor.isActive('bold') })} />
      </CustomIconButton>
      <CustomIconButton
        {...(editor.isActive('underline') && { color: 'primary' })}
        variant='tonal'
        size='small'
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <i className={classnames('tabler-underline', { 'text-textSecondary': !editor.isActive('underline') })} />
      </CustomIconButton>
      <CustomIconButton
        {...(editor.isActive('italic') && { color: 'primary' })}
        variant='tonal'
        size='small'
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <i className={classnames('tabler-italic', { 'text-textSecondary': !editor.isActive('italic') })} />
      </CustomIconButton>
      <CustomIconButton
        {...(editor.isActive('strike') && { color: 'primary' })}
        variant='tonal'
        size='small'
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <i className={classnames('tabler-strikethrough', { 'text-textSecondary': !editor.isActive('strike') })} />
      </CustomIconButton>
      <CustomIconButton
        {...(editor.isActive({ textAlign: 'left' }) && { color: 'primary' })}
        variant='tonal'
        size='small'
        onClick={() => editor.chain().focus().setTextAlign('left').run()}
      >
        <i
          className={classnames('tabler-align-left', { 'text-textSecondary': !editor.isActive({ textAlign: 'left' }) })}
        />
      </CustomIconButton>
      <CustomIconButton
        {...(editor.isActive({ textAlign: 'center' }) && { color: 'primary' })}
        variant='tonal'
        size='small'
        onClick={() => editor.chain().focus().setTextAlign('center').run()}
      >
        <i
          className={classnames('tabler-align-center', {
            'text-textSecondary': !editor.isActive({ textAlign: 'center' })
          })}
        />
      </CustomIconButton>
      <CustomIconButton
        {...(editor.isActive({ textAlign: 'right' }) && { color: 'primary' })}
        variant='tonal'
        size='small'
        onClick={() => editor.chain().focus().setTextAlign('right').run()}
      >
        <i
          className={classnames('tabler-align-right', {
            'text-textSecondary': !editor.isActive({ textAlign: 'right' })
          })}
        />
      </CustomIconButton>
      <CustomIconButton
        {...(editor.isActive({ textAlign: 'justify' }) && { color: 'primary' })}
        variant='tonal'
        size='small'
        onClick={() => editor.chain().focus().setTextAlign('justify').run()}
      >
        <i
          className={classnames('tabler-align-justified', {
            'text-textSecondary': !editor.isActive({ textAlign: 'justify' })
          })}
        />
      </CustomIconButton>
    </div>
  )
}

const ProductInformation = () => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Write something here...'
      }),
      TextAlign.configure({
        types: ['heading', 'paragraph']
      }),
      Underline
    ],
    immediatelyRender: false,
    content: `
      <p>
        Keep your account secure with authentication step.
      </p>
    `
  })

  return (
    <Card>
      <CardHeader title='List Information' />
      <CardContent>
        <Grid container spacing={6} className='mbe-6'>
          <Grid size={{ xs: 12, md: 4 }}>
            <CustomTextField fullWidth label='BUSINESS NAME' placeholder='Enter Business Name' />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField select fullWidth label='EMAIL STATUS' defaultValue='Verified'>
              <MenuItem value='Verified'>Verified</MenuItem>
              <MenuItem value='notVerified'>Not Verified</MenuItem>
            </CustomTextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField select fullWidth label='MOBILE STATUS' defaultValue='Verified'>
              <MenuItem value='Verified'>Verified</MenuItem>
              <MenuItem value='notVerified'>Not Verified</MenuItem>
            </CustomTextField>
          </Grid>
        </Grid>
        <Grid container spacing={6} className='mbe-6'>
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField fullWidth label='LISTING HITS' placeholder='000' />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField fullWidth label='CALL HITS' placeholder='000' />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField fullWidth label='ENQUIRY HITS' placeholder='000' />
          </Grid>
        </Grid>
        <Grid container spacing={6} className='mbe-6'>
          <Grid size={{ xs: 12, md: 4 }}>
            <CustomTextField select fullWidth label='CATEGORY NAME' defaultValue='Category 1'>
              <MenuItem value='Verified'>Category 1</MenuItem>
              <MenuItem value='Verified'>Category 2</MenuItem>
              <MenuItem value='Verified'>Category 3</MenuItem>
              <MenuItem value='Verified'>Category 4</MenuItem>
              <MenuItem value='Verified'>Category 5</MenuItem>
            </CustomTextField>
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField fullWidth label='CITY' placeholder='Enter City Name' />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <CustomTextField select fullWidth label='STATUS' defaultValue='ACTIVE'>
              <MenuItem value='ACTIVE'>Active</MenuItem>
              <MenuItem value='INACTIVE'>In Active</MenuItem>
            </CustomTextField>
          </Grid>
        </Grid>
        <div className='flex items-end gap-4'>
          <Button variant='contained'>Add List</Button>
        </div>
      </CardContent>
    </Card>
  )
}

export default ProductInformation
