'use client'

import React from 'react'
import {
    Box,

    Card,
    CardContent,
    Avatar,

    Stack,
    Divider
} from '@mui/material'
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline'

import { useEffect, useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import EventService from '@/services/event/event_mgmt/event'





const events = [
    {
        title: 'Adventure In The Jungle',
        date: 'Sun 16 Mar 2025, 5:00 PM EDT',
        location: 'The Big New York Theater: 57th Street 10019 New York, NY, United States',
        image: '/images/jungle1.jpg'
    },
    {
        title: 'Adventure In The Jungle',
        date: 'Mon 17 Mar 2025, 1:00 PM EDT',
        location: 'The Big New York Theater: 57th Street 10019 New York, NY, United States',
        image: '/images/jungle2.jpg'
    },
    {
        title: 'Adventure In The Jungle',
        date: 'Sun 23 Mar 2025, 4:00 PM EDT',
        location: 'Le Grand Hotel: Broadway 10013 New York, NY, United States',
        image: '/images/jungle3.jpg'
    },
    {
        title: 'SuperPower',
        date: 'Fri 28 Mar 2025, 9:00 PM EDT',
        location: 'The Perl Terrace: 46th St 10036 New York, NY, United States',
        image: '/images/superpower.jpg'
    },
    {
        title: 'Gun Man',
        date: 'Mon 28 Apr 2025, 9:00 PM EDT',
        location: 'Online',
        image: '/images/gunman.jpg'
    }
]


const AttendeesModal = ({ open, handleClose, Eventid }) => {

    console.log(Eventid, "attendess")
    const [eventdata, seteventdata] = useState([]);
    const Event = async () => {
        const response = await EventService.getbyid(Eventid);
        console.log(response.data, "sbjhjhs");
        seteventdata(response?.data || []);
    }

    useEffect(() => {
        if (Eventid) {
            Event()

        }
    }, [])



    return (
        <>

            <Dialog
                onClose={handleClose}
                aria-labelledby='customized-dialog-title'
                open={open}
                fullScreen
                closeAfterTransition={false}
                PaperProps={{ sx: { overflow: 'visible' } }}
            >
                <DialogTitle id='customized-dialog-title'>
                    <Typography variant='h5' component='span'>
                        Attendees Check In
                    </Typography>
                    <DialogCloseButton onClick={handleClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>

                    <Box maxWidth={900} mx='auto' mt={4}>
                        {eventdata.map((item, index) => (
                            // <EventCard event={event} key={index} />
                            <Card key={index}
                                variant='outlined'
                                sx={{
                                    borderRadius: 3,
                                    px: 2,
                                    py: 2,
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: 2,
                                    mb: 2,
                                    boxShadow: 1,
                                    backgroundColor: 'black'
                                }}
                            >
                                <Avatar
                                    src={event.image}
                                    variant='rounded'
                                    sx={{ width: 64, height: 64, borderRadius: 2 }}
                                />
                                <CardContent sx={{ p: 0, flexGrow: 1 }}>
                                    <Typography variant='subtitle1' fontWeight={600} color='primary'>
                                        {item?.event_title}
                                    </Typography>
                                    <Typography variant='body2' mt={0.5}>
                                        <strong>When</strong> {event.date}
                                    </Typography>
                                    <Typography variant='body2'>
                                        <strong>Where</strong> {event.location}
                                    </Typography>
                                </CardContent>
                                <Button
                                    variant='outlined'
                                    startIcon={<CheckCircleOutlineIcon />}
                                    sx={{
                                        textTransform: 'none',
                                        borderRadius: 99,
                                        fontWeight: 600,
                                        whiteSpace: 'nowrap'
                                    }}
                                >
                                    Check In Attendees For This Event Date
                                </Button>
                            </Card>
                        ))}
                    </Box>




                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                    <Button onClick={handleClose} variant='contained'>
                        Save changes
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default AttendeesModal
