'use client'

// MUI Imports
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { useState } from 'react'
import { Autocomplete, TextField, FormControl, FormControlLabel, Radio, RadioGroup } from '@mui/material'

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
// ProductInformation
const AddBlog = () => {
  const [category, setCategory] = useState('')
  const [tag, setTag] = useState('')
  const [productKeywords, setProductKeywords] = useState([])
  const [seoKeywords, setSeoKeywords] = useState([])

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
    content: `<p>Write here...</p>`,
    autofocus: true
  })

  return (
    <div className='flex gap-4'>
      <Card className='w-[86%]'>
        <CardHeader title='Add Blog' />
        <CardContent>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12 }}>
              <CustomTextField fullWidth label='Blog Title' />
            </Grid>

            <Grid item xs={6} sm={6} className="flex items-center gap-4">
  {/* File input */}
  <CustomTextField
    className="w-[117px]"
    type="file"
  />

  {/* Dropdown select */}
  <select
    value={category}
    onChange={e => setCategory(e.target.value)}
    className="w-36 border border-gray-300 bg-[#bfcbf5] rounded px-3 py-2 focus:outline-none text-sm"
  >
    <option value="">Choose One</option>
    <option value="ge">General</option>
    <option value="tech">Technology</option> 
    <option value="life">Lifestyle</option>
  </select>
</Grid>



            <Grid size={{ xs: 12 }}>
              <Typography className='mbe-1'>Content / Description</Typography>
              <Card className='p-0 border shadow-none'>
                <CardContent className='p-0'>
                  <EditorToolbar editor={editor} />
                  <Divider className='mli-6' />
                  <EditorContent editor={editor} className='bs-[135px] overflow-y-auto flex' />
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomTextField fullWidth label='Author Name' />
            </Grid>

            {/* ✅ UPDATED KEYWORDS FIELD */}
            <Grid size={{ xs: 12 }}>
              <Autocomplete
                multiple
                freeSolo
                disableCloseOnSelect
                options={[]} // No predefined options
                value={productKeywords}
                onChange={(event, newValue) => {
                  const lastInput = newValue[newValue.length - 1]
                  if (typeof lastInput === 'string' && lastInput.includes(',')) {
                    const split = lastInput.split(',').map(item => item.trim()).filter(Boolean)
                    setProductKeywords(Array.from(new Set([...newValue.slice(0, -1), ...split])))
                  } else {
                    setProductKeywords(newValue)
                  }
                }}
                filterOptions={(options, params) => {
                  const filtered = [...options]
                  const input = params.inputValue
                  if (input.includes(',')) {
                    const split = input.split(',').map(item => item.trim()).filter(Boolean)
                    return [...new Set([...filtered, ...split])]
                  }
                  return filtered
                }}
                renderInput={(params) => (
                  <CustomTextField
                    {...params}
                    fullWidth
                    label='Product Keywords'
                    placeholder='Fashion, Trending, Summer'
                  />
                )}
              />

            </Grid>

            <Grid size={{ xs: 6 }} sm={6}>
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

            {/* Buttons */}
            <Grid size={{ xs: 12 }} className='flex justify-between gap-4 mt-6'>
              <Grid>
                <p>Employee Id/Name</p>
              </Grid>
              <Grid className='flex gap-5'>

              <button
                  type='submit'
                  className='h-[38px] px-6 rounded bg-[#a88935] text-white text-sm cursor-pointer font-medium hover:bg-[#e60000]'
                >
                  Save
                </button>
                <button
                  type='button'
                  className='h-[38px] px-4 rounded border  border-gray-400 text-sm cursor-pointer text-black'
                >
                  Cancel
                </button>
                
              </Grid>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card className='w-[44%]'>
        <CardHeader title='SEO Setting' />
        <CardContent>
          <Grid container spacing={6}>
            

            <Grid size={{ xs: 12 }}>
              <CustomTextField fullWidth label='Meta Title' placeholder='Meta Title' />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Autocomplete
                multiple
                freeSolo
                disableCloseOnSelect
                options={[]} // No predefined options
                value={seoKeywords}
                onChange={(event, newValue) => {
                  const lastInput = newValue[newValue.length - 1]
                  if (typeof lastInput === 'string' && lastInput.includes(',')) {
                    const split = lastInput.split(',').map(item => item.trim()).filter(Boolean)
                    setSeoKeywords(Array.from(new Set([...newValue.slice(0, -1), ...split])))
                  } else {
                    setSeoKeywords(newValue)
                  }
                }}
                filterOptions={(options, params) => {
                  const filtered = [...options]
                  const input = params.inputValue
                  if (input.includes(',')) {
                    const split = input.split(',').map(item => item.trim()).filter(Boolean)
                    return [...new Set([...filtered, ...split])]
                  }
                  return filtered
                }}
                renderInput={(params) => (
                  <CustomTextField
                    {...params}
                    fullWidth
                    label='SEO Keywords'
                    placeholder='Fashion, Trending, Summer'
                  />
                )}
              />

            </Grid>

            <Grid item size={{ xs: 12 }}>
              <CustomTextField multiline fullWidth label='Meta Description' placeholder='Meta Description' rows={6} />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </div>
  )
}

export default AddBlog
