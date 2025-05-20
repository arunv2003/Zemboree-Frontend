'use client'

import {
    Card,
    CardHeader,
    CardContent,
    Divider,
    Typography,
    MenuItem,
    Button,
    Box,
    FormControl,
    InputLabel,
    Select,
    Stack,
    FormHelperText
} from '@mui/material'
import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import classnames from 'classnames'
import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'
import CustomIconButton from '@core/components/mui/IconButton'
import CustomTextField from '@core/components/mui/TextField'
import '@/libs/styles/tiptapEditor.css'

// Import router from Next.js App Router
import { useRouter } from 'next/navigation'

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
        <div className='flex flex-wrap gap-x-3 gap-y-1 pb-6 pe-4 ps-6'>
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
    const [files, setFiles] = useState([])
    const [editorContent, setEditorContent] = useState('')

    // Initialize router
    const router = useRouter()

    const {
        control,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            ticketCode: '',
            subject: '',
            customerMobile: '',
            customerEmail: '',
            cc: '',
            assignTo: '',
            priority: 'high',
            status: 'Open',
            toName: '',
            businessName: '',
            city: '',
            pinCode: '',
            parentId: ''
        }
    })

    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline,
            Placeholder.configure({ placeholder: 'Write something here...' }),
            TextAlign.configure({ types: ['heading', 'paragraph'] })
        ],

        autofocus: true
    })

    useEffect(() => {
        if (editor) {
            editor.on('update', () => {
                setEditorContent(editor.getHTML())
            })
        }
    }, [editor])

    const onSubmit = async data => {
        console.log({ ...data, description: editorContent, files })
    }

    const priorityOptions = [
        { label: 'High', value: 'high' },
        { label: 'Medium', value: 'medium' },
        { label: 'Low', value: 'low' }
    ]

    const statusOptions = [
        { label: 'Open', value: 'Open' },
        { label: 'Close', value: 'Close' }
    ]

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-4'>
            <Card>
                <CardHeader title='New Ticket' />
                <div className='flex flex-col md:flex-row gap-6 p-6'>
                    {/* Left side: Ticket Form */}
                    <div className='w-full md:w-2/3 space-y-6'>
                        <Controller
                            name='ticketCode'
                            control={control}
                            render={({ field }) => <CustomTextField {...field} label='Ticket code*' fullWidth />}
                        />
                        <Controller
                            name='subject'
                            control={control}
                            render={({ field }) => <CustomTextField {...field} label='Subject*' fullWidth />}
                        />
                        <Stack direction='row' spacing={2} alignItems='center'>
                            <Controller
                                name='customerMobile'
                                control={control}
                                render={({ field }) => <CustomTextField {...field} label='Customer Mobile *' fullWidth />}
                            />
                            <Button className='mt-4' type='button' variant='contained' sx={{ color: 'white' }}>
                                OK
                            </Button>
                        </Stack>
                        <Controller
                            name='customerEmail'
                            control={control}
                            render={({ field }) => <CustomTextField {...field} label='Customer Email *' fullWidth />}
                        />
                        <Controller
                            name='cc'
                            control={control}
                            render={({ field }) => <CustomTextField {...field} label='Cc *' fullWidth />}
                        />
                        <Controller
                            name='assignTo'
                            control={control}
                            render={({ field }) => (
                                <FormControl fullWidth>
                                    <label id='assign-select-label'>Assign to employee *</label>
                                    <Select
                                        {...field}
                                        labelId='assign-select-label'
                                        value={field.value || ''}
                                        onChange={e => field.onChange(e.target.value)}
                                    >
                                        <MenuItem value=''>Select an option</MenuItem>
                                        <MenuItem value='option1'>Option 1</MenuItem>
                                        <MenuItem value='option2'>Option 2</MenuItem>
                                        <MenuItem value='option3'>Option 3</MenuItem>
                                    </Select>
                                </FormControl>
                            )}
                        />

                        <div className='flex flex-wrap gap-12'>
                            <Controller
                                name='priority'
                                control={control}
                                rules={{ required: 'Priority is required' }}
                                render={({ field }) => (
                                    <FormControl className='w-[300px]' error={!!errors.priority}>
                                        <InputLabel>Priority</InputLabel>
                                        <Select
                                            {...field}
                                            label='Priority'
                                            onChange={e => field.onChange(e.target.value)}
                                            value={field.value || ''}
                                        >
                                            {priorityOptions.map(option => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        <FormHelperText>{errors.priority?.message}</FormHelperText>
                                    </FormControl>
                                )}
                            />
                            <Controller
                                name='status'
                                control={control}
                                rules={{ required: 'Status is required' }}
                                render={({ field }) => (
                                    <FormControl className='w-[300px]' error={!!errors.status}>
                                        <InputLabel>Status</InputLabel>
                                        <Select
                                            {...field}
                                            label='Status'
                                            onChange={e => field.onChange(e.target.value)}
                                            value={field.value || ''}
                                        >
                                            {statusOptions.map(option => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        <FormHelperText>{errors.status?.message}</FormHelperText>
                                    </FormControl>
                                )}
                            />
                        </div>

                        <Box display='flex' justifyContent='flex-end' mb={2}>
                            <Button
                                variant='contained'
                                color='primary'
                                onClick={() => router.push('/en/apps/custmore-tickets/pre-definend')}
                            >
                                Go to Predefined Replies
                            </Button>
                        </Box>

                        <div>
                            <Typography>
                                Content / Description <span className='text-red-600'>*</span>
                            </Typography>
                            <Card className='p-0 border shadow-none'>
                                <CardContent className='p-0'>
                                    <EditorToolbar editor={editor} />
                                    <Divider />
                                    <EditorContent editor={editor} className='min-h-[135px] overflow-y-auto flex px-6 py-4' />
                                </CardContent>
                            </Card>
                        </div>

                        <Box
                            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', mt: 2 }}
                        >
                            {/* Select File Button & File Name - Left side */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <input
                                    type='file'
                                    id='file-upload'
                                    hidden
                                    onChange={e => {
                                        if (e.target.files.length) {
                                            setFiles([...e.target.files])
                                        }
                                    }}
                                />
                                <label htmlFor='file-upload'>
                                    <Button variant='outlined' component='span'>
                                        Select File
                                    </Button>
                                </label>
                                {files.length > 0 && <Typography variant='body2'>Selected File: {files[0].name}</Typography>}
                            </Box>
                            {/* + Add More Button - Right side */}
                            <label htmlFor='file-upload'>
                                <Button component='span' variant='text'>
                                    + Add More
                                </Button>
                            </label>
                        </Box>
                        <Button className='flex justify-self-end' type='submit' variant='contained' sx={{ color: 'white' }}>
                            Save & Send
                        </Button>
                    </div>
                    {/* Right side: Info Card */}
                    <Box className='w-full md:w-1/3 mt-4'>
                        <Card sx={{ maxWidth: 360, overflow: 'hidden' }} elevation={0}>
                            <CardContent>
                                <Typography variant='h6' color='primary' gutterBottom>
                                    INFO
                                </Typography>
                                <Typography variant='body2' color='text.secondary' mb={3}>
                                    <strong>Name :</strong>
                                </Typography>
                                <Typography variant='body2' color='text.secondary' mb={2}>
                                    <strong>Business name :</strong>
                                </Typography>
                                <Typography variant='body2' color='text.secondary' mb={2}>
                                    <strong>City :</strong>
                                </Typography>
                                <Typography variant='body2' color='text.secondary' mb={2}>
                                    <strong>Pincode :</strong>
                                </Typography>
                                <Typography variant='body2' color='text.secondary' mb={2}>
                                    <strong>Parent Id :</strong>
                                </Typography>
                            </CardContent>
                        </Card>
                    </Box>
                </div>
            </Card>
        </form>
    )
}

export default NewTicket
