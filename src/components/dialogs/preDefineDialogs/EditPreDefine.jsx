'use client'

import { useEffect, useState } from 'react'
import { Box, Button, Card, CardHeader, Divider, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { toast } from 'react-toastify'
import predefinedService from '@/services/custmore-care-ticket/predefinedService'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'
import CustomIconButton from '@/@core/components/mui/IconButton'
import classNames from 'classnames'

import '@/libs/styles/tiptapEditor.css'

// ✅ Editor Toolbar Component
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
    <div className='flex flex-wrap gap-x-3 gap-y-1 p-4'>
      {buttons.map((btn, idx) => (
        <CustomIconButton
          key={idx}
          {...(btn.active && { color: 'primary' })}
          variant='tonal'
          size='small'
          onClick={btn.action}
        >
          <i className={classNames(btn.icon, { 'text-textSecondary': !btn.active })} />
        </CustomIconButton>
      ))}
    </div>
  )
}

// ✅ Main Component
const EditPreDefine = ({ data, setOpenPreDefine, fetchReplies }) => {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({ placeholder: 'Write something here...' }),
      TextAlign.configure({ types: ['heading', 'paragraph'] })
    ],
    content: '',
    onUpdate: ({ editor }) => {
      setMessage(editor.getHTML())
    }
  })

  useEffect(() => {
    if (data?.name && editor) {
      editor.commands.setContent(data.name)
      setMessage(data.name)
    }
  }, [data, editor])

  const handleSubmit = async () => {
    const rawHTML = editor?.getHTML() || ''
    const cleanedHTML = rawHTML.replace(/<\/?p>/g, '')

    if (!cleanedHTML.trim()) {
      toast.error('Message cannot be empty')
      return
    }

    setLoading(true)
    try {
      const res = await predefinedService.updateReply(data._id, cleanedHTML)

      if (res) {
        toast.success('Reply updated successfully')
        fetchReplies()
        setOpenPreDefine(false)
      } else {
        toast.error('Failed to update reply')
      }
    } catch (error) {
      toast.error('Update failed: ' + (error?.message || 'Unknown error'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ width: '100%', maxWidth: '100%', position: 'relative' }}>
      <IconButton
        onClick={() => setOpenPreDefine(false)}
        sx={{
          position: 'absolute',
    
          right: 8,
        }}
      >
        <CloseIcon />
      </IconButton>

      <CardHeader title='Edit Predefined Reply' />
      <Card
        sx={{
          p: 0,
          border: 'none',
          borderRadius: 0,
          width: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        <EditorToolbar editor={editor} />
        <Divider />
        <Box
          sx={{
            flex: 1,
            px: 4,
            py: 3,
            '& .ProseMirror': {
              outline: 'none',
              width: '100%',
              padding: '10px',
              fontSize: '1rem',
              minHeight: '250px'
            }
          }}
        >
          <EditorContent editor={editor} />
        </Box>
      </Card>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
        <Button
          onClick={handleSubmit}
          variant='contained'
          sx={{ color: 'white' }}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save'}
        </Button>
      </Box>
    </Box>
  )
}

export default EditPreDefine
