'use client'
import React, { useEffect, useState } from 'react'

import EntryTable from './EntryTable'
import { useParams } from 'next/navigation'
import EventService from '@/services/event/event_mgmt/event';
import TicketBooking from '../TicketBooking/TicketBooking';
import TicketService from '@/services/event/event_mgmt/ticketService';

function CheckIn() {

    const { id, arrayid } = useParams()
    const [eventData, setEventData] = useState(null)

    useEffect(() => {
        const fetchEvent = async () => {
            const response = await EventService.getbyid(id)
            setEventData(response?.data || null)
        }

        GetBookedUser()
        fetchEvent()
    }, [id])

    const selectedDate =
        eventData?.startDateTime?.[arrayid] &&
        new Date(eventData.startDateTime[arrayid])

    console.log('Selected Date:', selectedDate)


    const [AllTickets, setAllTickets] = useState([]);
    const GetBookedUser = async () => {
        const response = await TicketService.getBookedTicketByEventId(id)
        // console.log(response.data);
        setAllTickets(response?.data);
    }




    return (
        <div>
            <EntryTable eventData={eventData} AllTickets={AllTickets} arrayid={arrayid} />
        </div>
    )
}

export default CheckIn
