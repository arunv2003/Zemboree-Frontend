'use client'

import { useState, useEffect } from 'react'
import { Box, Button, Card, CardContent, Grid, Divider } from '@mui/material'
import { toast } from 'react-toastify'
import predefinedService from '@/services/custmore-care-ticket/predefinedService'
import { EditorContent, useEditor } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Underline } from 'lucide-react'
import Placeholder from '@tiptap/extension-placeholder'
import TextAlign from '@tiptap/extension-text-align'
import CustomIconButton from '@/@core/components/mui/IconButton'
import classNames from 'classnames'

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
                    <i className={classNames(btn.icon, { 'text-textSecondary': !btn.active })} />
                </CustomIconButton>
            ))}
        </div>
    )
}

const EditPreDefine = ({ data, setOpenPreDefine, fetchReplies }) => {
    const [message, setMessage] = useState('')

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
        if (!message || message === '<p></p>') {
            toast.error('Message cannot be empty')
            return
        }

        try {
            const id = data._id
            const res = await predefinedService.updateReply(id, message)

            if (res) {
                toast.success('Reply updated successfully')
                setOpenPreDefine(false)
                fetchReplies()
            } else {
                toast.error('Failed to update reply')
            }
        } catch (error) {
            toast.error('Update failed: ' + (error?.message || 'Unknown error'))
        }
    }

    return (
        <Card className='w-full h-full' sx={{ border: 'none' }}>

            <Grid container spacing={6}>
                <Grid item xs={12}>
                    <Card className='w-full' sx={{ border: 'none', boxShadow: 'none' }}>
                        <CardContent className='p-0'>
                            <EditorToolbar editor={editor} />
                            <Divider />
                            <EditorContent editor={editor} className='min-h-[135px] flex px-6 py-4' />
                        </CardContent>

                        {/* Buttons aligned left with gap */}
                        <Box className='px-6 pb-4' sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                            <Button onClick={handleSubmit} variant='contained' sx={{ color: 'white' }}>
                                Save
                            </Button>
                            <Button variant='outlined' onClick={() => setOpenPreDefine(false)}>
                                Cancel
                            </Button>
                        </Box>
                    </Card>

                </Grid>
            </Grid>


        </Card>
    )
}

export default EditPreDefine
