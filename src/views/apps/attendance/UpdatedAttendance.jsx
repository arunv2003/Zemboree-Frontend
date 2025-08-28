'use client'

import { useState } from 'react'
import { Box, Button, Grid, TextField, Typography, CardHeader } from '@mui/material'

const UpdateAttendance = ({ setAddOpen }) => {
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  const handleGet = () => {

  }

  return (
    <Box>
      <Box marginBottom={"1.5rem"} marginTop={"0.2rem"} display='flex' justifyContent='space-between'>
        <Typography variant='h4'>Update Attendances</Typography>
        <Button variant='contained' onClick={() => setAddOpen(true)}>
          + Add New Attendance
        </Button>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            type='date'
            label='Start Date'
            InputLabelProps={{ shrink: true }}
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            type='date'
            label='End Date'
            InputLabelProps={{ shrink: true }}
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <Button variant='contained' sx={{ mt: 2 }} onClick={handleGet}>
            Get
          </Button>
        </Grid>
      </Grid>
    </Box>
  )
}

export default UpdateAttendance
