import { ProtectedRoute } from '@/utils/ProtectedRoute'
import Booking from '@/views/apps/event/EventBooking/Booking'
import React from 'react'

function page() {
  return (
    <div>
        <ProtectedRoute permission={"event_event_booking:view"} >
            <Booking />
        </ProtectedRoute>
    </div>
  )
}

export default page
