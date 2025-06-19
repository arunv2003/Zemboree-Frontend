'use client'
import React, { useEffect, useState } from 'react'
import AllBookingTable from './AllBookingTable'
import EventService from '@/services/event/event_mgmt/event'

function Booking() {

  const [data, setData] = useState([]);
  const getdata = async () => {
    // Fetch data from API or any other source
    const response = await EventService.Get();
    setData(response.data || []);
  }
  useEffect(() => {
    getdata();
  }, []);

  return (
    <div>
      <AllBookingTable quizType={data} />
    </div>
  )
}

export default Booking
