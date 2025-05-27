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
    FormHelperText,
    TextField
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
import { useRouter } from 'next/navigation'
import allTicketService from '@/services/custmore-care-ticket/allTicketService'
import { toast } from 'react-toastify'
import { useWatch } from 'react-hook-form'
import CustomAutocomplete from '@/@core/components/mui/Autocomplete'
import manageBusinessService from '@/services/business/manageBusiness.service.js'
import userRegister from "@/services/customers/createService.js"
import getEmployeeDetailsByMobile from "@/services/employee/EmployeeService"





import Image from '@/services/imageService'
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
    const [attachment, setAttachment] = useState([])
    const [editorContent, setEditorContent] = useState('')
    const router = useRouter()

    const {
        control,
        handleSubmit,
        reset,
        setValue,
        formState: { errors }
    } = useForm({
        defaultValues: {
            ticketCode: '',
            subject: '',
            customerMobile: '',
            customerEmail: '',
            cc: '',
            assignTo: '',
            priority: 'High',
            status: 'Open'
        }
    })

    useEffect(() => {
        setValue('ticketCode', 'TIC-')
    }, [setValue])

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
        if (!editor) return
        const updateContent = () => setEditorContent(editor.getHTML())
        editor.on('update', updateContent)
        return () => {
            editor.off('update', updateContent)
            editor.destroy()
        }
    }, [editor])

    const [imageUploaded, setImageUploaded] = useState(false)
    const [attachmentUploaded, setAttachmentUploaded] = useState(false)

    const uploadImage = async filesArray => {
        setImageUploaded(true)
        try {
            const formData = new FormData()
            formData.append('image', filesArray[0])
            const res = await Image.uploadImage(formData)
            setFiles(res.data.url)
            setImageUploaded(false)
        } catch (error) {
            toast.error('Failed to upload image')
            throw error
        }
    }

    const AttachFile = async filesArray => {
        setAttachmentUploaded(true)
        try {
            const formData = new FormData()
            formData.append('image', filesArray[0])
            const res = await Image.uploadImage(formData)
            setAttachment(res.data.url)
            setAttachmentUploaded(false)
        } catch (error) {
            toast.error('Failed to upload image')
            throw error
        }
    }
    const handleSend = () => {
        router.push(`/en/apps/custmore-tickets/tickets-card`)
    }

    const onSubmit = async data => {
        try {
            const payload = {
                ticketCode: data.ticketCode,
                subject: data.subject,
                customerMobile: data.customerMobile,
                customerEmail: data.customerEmail,
                cc: data.cc,
                assignTo: data.assignTo,
                priority: data.priority,
                status: data.status,
                description: editorContent
            }
            if (files) {
                payload.image = files
            }


            if (attachment) {
                payload.attachment = attachment
            }

            const response = await allTicketService.newTicketsCreate(payload)
            handleSend()
            toast.success(response.message)
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Something went wrong!')
        }
    }

    const priorityOptions = ['High', 'Medium', 'Low']
    const statusOptions = ['Open', 'Close']






    const handelSubmit = () => {
        // Api Calling
    }

    const top100Films = [
        { title: 'The Shawshank Redemption', year: 1994 },
        { title: 'The Godfather', year: 1972 },
        { title: 'The Dark Knight', year: 2008 },
        { title: '12 Angry Men', year: 1957 },
        { title: "Schindler's List", year: 1993 }
    ]
    return (
        <form onSubmit={handleSubmit(onSubmit)} className='w-full flex flex-col gap-4'>
            <Card>
                <CardHeader title='New Ticket' />
                <div className='flex flex-col md:flex-row gap-6 p-6'>
                    <div className='w-full md:w-2/3 space-y-3'>
                        {/* ticketCode Start */}
                        <Controller
                            name='ticketCode'
                            control={control}
                            rules={{ required: 'Ticket code is required' }}
                            render={({ field }) => (
                                <CustomTextField
                                    {...field}
                                    label='Ticket code*'
                                    fullWidth
                                    error={!!errors.ticketCode}
                                    helperText={errors.ticketCode?.message}
                                    InputProps={{ readOnly: true }}
                                />
                            )}
                        />
                        {/* subject Start */}
                        <Controller
                            name='subject'
                            control={control}
                            rules={{ required: 'Subject is required' }}
                            render={({ field }) => (
                                <CustomTextField
                                    {...field}
                                    label='Subject*'
                                    fullWidth
                                    error={!!errors.subject}
                                    helperText={errors.subject?.message}
                                />
                            )}
                        />
                        {/* subject Start */}

                        <Controller
                            name='requesterType'
                            control={control}
                            rules={{ required: 'Requestor type is required' }}
                            render={({ field, fieldState: { error } }) => (
                                <TextField
                                    {...field}
                                    select
                                    label='Requestor type'
                                    fullWidth
                                    error={!!error}
                                    helperText={error?.message}
                                >
                                    <MenuItem value='Vendor'>Vendor</MenuItem>
                                    <MenuItem value='Customer'>Customer</MenuItem>
                                    <MenuItem value='Employee'>Employee</MenuItem>
                                    <MenuItem value='Other'>Other</MenuItem>
                                </TextField>
                            )}
                        />

                        {/* Watch for changes in requesterType */}
                        {useWatch({ control, name: 'requesterType' }) === 'Other' && (
                            <Controller
                                name='customRequesterType'
                                control={control}
                                rules={{ required: 'Please specify the requester type' }}
                                render={({ field, fieldState: { error } }) => (
                                    <Box mt={2}>
                                        <TextField
                                            {...field}
                                            label='Specify Requestor Type'
                                            fullWidth
                                            error={!!error}
                                            helperText={error?.message}
                                        />
                                    </Box>
                                )}
                            />
                        )}

                        {/* customerMobile start */}
                        <Stack direction='row' spacing={2} alignItems='center'>
                            <Controller
                                name='customerMobile'
                                control={control}
                                rules={{
                                    required: 'Mobile number is required',
                                    pattern: {
                                        value: /^\d{10,15}$/,
                                        message: 'Enter a valid mobile number (10 digits)'
                                    }
                                }}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        label='Customer Mobile *'
                                        fullWidth
                                        error={!!errors.customerMobile}
                                        helperText={errors.customerMobile?.message}
                                    />
                                )}
                            />

                            <Button onClick={handelSubmit} className='mt-4' type='button' variant='contained' sx={{ color: 'white' }}>
                                OK
                            </Button>
                        </Stack>
                        {/* customerEmail Start */}
                        <Controller
                            name='customerEmail'
                            control={control}
                            rules={{
                                required: 'Email is required',
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: 'Enter a valid email address'
                                }
                            }}
                            render={({ field }) => (
                                <CustomTextField
                                    {...field}
                                    label='Customer Email *'
                                    fullWidth
                                    error={!!errors.customerEmail}
                                    helperText={errors.customerEmail?.message}
                                />
                            )}
                        />
                        {/* CC start */}
                        <Controller
                            name='cc'
                            control={control}
                            rules={{
                                required: 'Cc email is required',
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: 'Enter a valid email address'
                                }
                            }}
                            render={({ field }) => (
                                <CustomTextField
                                    {...field}
                                    label='Cc *'
                                    fullWidth
                                    error={!!errors.cc}
                                    helperText={errors.cc?.message}
                                />
                            )}
                        />
                        {/* Assign to start */}
                        <Controller
                            name='assignTo'
                            control={control}
                            defaultValue=''
                            render={({ field }) => {
                                const selectedOption = top100Films.find(option => option.title === field.value) || null

                                return (
                                    <CustomAutocomplete
                                        fullWidth
                                        options={top100Films}
                                        getOptionLabel={option => option?.title || ''}
                                        isOptionEqualToValue={(option, value) => option.title === value.title}
                                        onChange={(_, value) => field.onChange(value ? value.title : '')} // store title only
                                        value={selectedOption}
                                        renderInput={params => <CustomTextField {...params} label='Assign To' placeholder='Placeholder' />}
                                    />
                                )
                            }}
                        />
                        {/* Priority start */}
                        <div className='flex flex-wrap gap-12'>
                            <Controller
                                name='priority'
                                control={control}
                                rules={{ required: 'Priority is required' }}
                                render={({ field }) => (
                                    <FormControl className='w-[300px]' error={!!errors.priority}>
                                        <InputLabel>Priority</InputLabel>
                                        <Select {...field} label='Priority'>
                                            {priorityOptions.map(option => (
                                                <MenuItem key={option} value={option}>
                                                    {option}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        <FormHelperText>{errors.priority?.message}</FormHelperText>
                                    </FormControl>
                                )}
                            />
                            {/* Starts Start */}
                            <Controller
                                name='status'
                                control={control}
                                rules={{ required: 'Status is required' }}
                                render={({ field }) => (
                                    <FormControl className='w-[300px]' error={!!errors.status}>
                                        <InputLabel>Status</InputLabel>
                                        <Select {...field} label='Status'>
                                            {statusOptions.map(option => (
                                                <MenuItem key={option} value={option}>
                                                    {option}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                        <FormHelperText>{errors.status?.message}</FormHelperText>
                                    </FormControl>
                                )}
                            />
                        </div>
                        {/* Predefined reply start  */}
                        <Box display='flex' justifyContent='flex-end' mb={2}>
                            <Button
                                variant='contained'
                                color='primary'
                                onClick={() => router.push('/en/apps/custmore-tickets/pre-definend')}
                            >
                                Go to Predefined Replies
                            </Button>
                        </Box>
                        {/* content start  */}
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
                        {/* Select file code  */}
                        <Box
                            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', mt: 2 }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <input
                                    type='file'
                                    id='file-upload'
                                    hidden
                                    onChange={e => {
                                        const filesArray = Array.from(e.target.files || [])
                                        if (filesArray.length) {
                                            uploadImage(filesArray)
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
                            <label htmlFor='attachment-upload'>
                                <input
                                    type='file'
                                    id='attachment-upload'
                                    hidden
                                    onChange={e => {
                                        const filesArray = Array.from(e.target.files || [])
                                        if (filesArray.length) {
                                            AttachFile(filesArray)
                                        }
                                    }}
                                />
                                <Button component='span' variant='text'>
                                    + Attachment File
                                </Button>
                            </label>
                        </Box>
                        {/* Save BUtton */}
                        <Box display='flex' justifyContent='flex-end' mb={2}>
                            <Button
                                type='submit'
                                disabled={imageUploaded || attachmentUploaded}
                                variant='contained'
                                sx={{ color: 'white' }}
                            >
                                Save & Send
                            </Button>
                        </Box>
                    </div>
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
        </form >
    )
}

export default NewTicket
