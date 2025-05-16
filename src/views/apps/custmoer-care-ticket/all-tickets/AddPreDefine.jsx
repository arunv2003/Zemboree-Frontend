'use client'

import {
    Card,
    CardHeader,
    CardContent,
    Divider,
    Typography,
    Button,
    Box,
} from '@mui/material'

import Grid from '@mui/material/Grid2'

import { useState, useEffect } from 'react'

import classnames from 'classnames'
import { useDropzone } from 'react-dropzone'
import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'

import CustomIconButton from '@core/components/mui/IconButton'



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

const NewTicket = () => {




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


    return (
        <form className='w-full flex gap-4 '>
            <Card className='w-full h-full'>
                <CardHeader title='Add New Predefined Reply' />
                <CardContent >
                    <Grid container spacing={6}>
                        {/* Content */}
                        <Grid size={{ xs: 12 }}>
                            <Typography  >
                                <Button>PREDEFINED REPLY NAME</Button>
                            </Typography>
                            <Card className=' border shadow-none w-full'>
                                <CardContent className='p-0'>
                                    <EditorToolbar editor={editor} />
                                    <Divider />
                                    <EditorContent editor={editor} className=' overflow-y-auto flex px-6 py-4' />
                                </CardContent>
                            </Card>
                        </Grid>



                        {/* Submit Buttons */}
                    </Grid>
                </CardContent>
                <Box className='flex justify-end mb-4 mr-5'>
                    <Button type='submit' variant='contained' sx={{ color: 'white' }}>
                        Save
                    </Button>
                </Box>
            </Card>
        </form>
    )
}

export default NewTicket
