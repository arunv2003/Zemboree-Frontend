'use client'
import { Button } from '@mui/material'
import React from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Grid,
  CircularProgress,
  Stack
} from '@mui/material'
import CheckInTable from './CheckInTable'










// Fake realistic data
const event = {
  title: 'Adventure In The Jungle',
  date: 'Sun 16 Mar 2025, 5:00 PM EDT',
  location: 'The Big New York Theater: 57th Street 10019 New York, NY, United States',
  image: '/images/jungle1.jpg',
  totalAttendees: 1836,
  checkedIn: 100
}




function EntryTable({ eventData, arrayid, AllTickets }) {
  const percentage = Math.round((event.checkedIn / event.totalAttendees) * 100)

  return (


    <div className='shadow p-2'>
      <div className='text-center text-2xl'>Attendees Check In Detail Page</div>

      {[eventData].map((item, i) => {
        return (

          <div key={i} className='flex flex-row justify-between items-center shadow m-2 my-4  p-2 rounded'>


            <div className='mx-2'>
              <img src={item?.thumbnail} alt="" className='w-20 h-20 rounded' />
            </div>
            <div className='flex flex-col mx-2'>
              <p className='text-yellow-300'>{item?.event_title}</p>
              <div><strong>When:</strong> <span>{item?.startDateTime[arrayid]}</span></div>
              <div><strong>Where:</strong> <span>{item?.address}</span></div>
            </div>

            <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
              <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                <CircularProgress
                  variant="determinate"
                  value={percentage}
                  size={120}
                  thickness={5}
                  sx={{
                    color:
                      percentage < 50
                        ? 'error.main'
                        : percentage < 75
                          ? 'warning.main'
                          : 'success.main'
                  }}
                />
                <Box
                  sx={{
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    position: 'absolute',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Typography variant="h6" component="div">
                    {percentage}%
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body2" mt={1}>
                {event.checkedIn} / {event.totalAttendees}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Total attendees check-in
              </Typography>
            </Grid>



          </div>
        )
      })}

      <CheckInTable AllTickets={AllTickets} />

    </div>
  )
}

export default EntryTable
