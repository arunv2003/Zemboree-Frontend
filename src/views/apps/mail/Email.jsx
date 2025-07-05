'use client'

import {
    Avatar,
    Box,
    Checkbox,
    IconButton,
    Typography,
    Grid,
    Button,
    TextField
} from '@mui/material'
import { Star, StarBorder, Close } from '@mui/icons-material'
import React, { useState } from 'react'
import CustomTextField from '@/@core/components/mui/TextField'
import { InboxIcon, MenuIcon } from 'lucide-react'
import DraftsIcon from '@mui/icons-material/Drafts'
import ReportIcon from '@mui/icons-material/Report'
import { email } from 'valibot'

const Dot = ({ color }) => (
    <Box
        sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            bgcolor: color,
            mx: 0.5
        }}
    />
)

const emails = [
    {
        name: 'Tressa Gass',
        subject: 'Please find attached the latest Company Report',
        time: '01:25 PM',
        avatar: '/avatars/1.png',
        dot: ['red', 'blue'],
        starred: true
    },
    {
        name: 'Bobbie Posvner',
        subject: 'Your opinion matters to us. Tell us how you feel!',
        time: '05:25 PM',
        avatar: '/avatars/2.png',
        dot: ['red'],
        starred: true
    },
    {
        name: 'Waldemar Mannering',
        subject: 'Refer friends. Get rewards.',
        time: '04:32 PM',
        avatar: '/avatars/3.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Penni Cuzen',
        subject: 'Meet your new banker.',
        time: '09:46 AM',
        avatar: '/avatars/2.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Lockwood Kubicek',
        subject: 'Finally Start Running',
        time: '10:44 AM',
        avatar: '/avatars/4.png',
        dot: ['red'],
        starred: false
    },
    {
        name: 'Peter Williamson',
        subject: 'Meeting with the client',
        time: '01:16 PM',
        avatar: '/avatars/5.png',
        dot: ['red'],
        starred: true
    }
]

function Email({ handleClickOpen }) {
    const [mobileOpen, setMobileOpen] = useState(false)

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen)
    }

    return (
        <div className='flex flex-row relative h-screen overflow-hidden'>
            {/* Mobile Sidebar */}
            <div className={`md:hidden absolute left-0 top-0 h-full z-20 transition-all duration-300 ease-in-out ${mobileOpen ? 'w-64' : 'w-0 overflow-hidden'}`}>
                {mobileOpen && (
                    <div className='h- flex flex-col bg-backgroundPaper shadow-lg rounded'>
                        <div className='flex justify-end p-2'>
                            <IconButton onClick={handleDrawerToggle}>
                                <Close />
                            </IconButton>
                        </div>
                        <div className='m-2'>
                            <Button variant='contained' className='w-full' onClick={handleClickOpen}>Compose</Button>
                        </div>

                        <div className='m-2 justify-center flex gap-2 flex-col'>
                            <Button variant='tonal'>Inbox</Button>
                            <Button variant='tonal' endIcon={<i className='tabler-send' />}>Send</Button>
                            <Button variant='tonal'>Draft</Button>
                            <Button variant='tonal'>Spam</Button>
                            <Button variant='tonal' endIcon={<i className='tabler-trash' />}>Trash</Button>
                        </div>

                        <div className='m-2 mt-4'>
                            <p className='opacity-40 text-2xl'>Labels</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                <p className="m-0">Private</p>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                                <p className="m-0">Company</p>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                                <p className="m-0">Important</p>
                            </div>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                <p className="m-0">Personal</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Desktop Sidebar */}
            <div className='hidden md:block w-2/12 h-full overflow-auto border-r rounded p-2 bg-backgroundPaper'>
                <div className='m-2'>
                    <Button variant='contained' className='w-full' onClick={handleClickOpen}>Compose</Button>
                </div>

                <div className='m-2 flex gap-2 flex-col'>
                    <Button className='flex justify-start w-full' startIcon={<InboxIcon />}>
                        Inbox
                    </Button>

                    <Button className='flex justify-start w-full' startIcon={<i className='tabler-send' />}>Send</Button>
                    <Button className='flex justify-start w-full' startIcon={<DraftsIcon />}>
                        Draft
                    </Button>

                    <Button className='flex justify-start w-full' startIcon={<ReportIcon />}>
                        Spam
                    </Button>

                    <Button className='flex justify-start w-full' startIcon={<i className='tabler-trash' />}>Trash</Button>
                </div>

                <div className='m-2 mt-4'>
                    <p className='opacity-70 text-xl'>Labels</p>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        <p className="m-0">Private</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                        <p className="m-0">Company</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        <p className="m-0">Important</p>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <p className="m-0">Personal</p>
                    </div>
                </div>
            </div>

            {/* Right Content Area */}
            <div className='w-full md:w-10/12 h-full flex overflow-auto flex-col'>
                <div className='md:hidden p-2'>
                    <IconButton onClick={handleDrawerToggle}>
                        <MenuIcon />
                    </IconButton>
                </div>

                <div className='my-1'>
                    <TextField id="outlined-search" fullWidth label="Search Email" type="search" />
                </div>
                {emails.map((item, i) => {
                    return (
                        <div
                            key={i}
                            className='border-b flex flex-wrap sm:flex-nowrap items-center p-3 hover:bg-backgroundPaper'
                        >
                            <span className='mx-2'>
                                <Checkbox />
                            </span>

                            <span className='mx-2'>
                                {item.starred ? <Star color='warning' /> : <StarBorder />}
                            </span>

                            <div className='flex items-center gap-4 mx-2'>
                                <Avatar src={item.avatar} alt='avatar' />
                            </div>

                            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center flex-1 min-w-0 gap-1 sm:gap-4 mx-2'>
                                <p className='font-medium text-sm truncate w-full sm:w-1/4'>{item.name}</p>
                                <p className='text-sm text-gray-500 truncate w-full sm:w-2/4'>{item.subject}</p>
                                <div className='flex gap-1 items-center'>
                                    {item.dot.map((color, i) => (
                                        <Dot key={i} color={color} />
                                    ))}
                                    <p className='text-xs text-gray-400 whitespace-nowrap'>{item.time}</p>
                                </div>
                            </div>
                        </div>
                    )
                })}




            </div>
        </div>
    )
}

export default Email
