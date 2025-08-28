'use client'

import { useState } from 'react'
import { Card, CardHeader, CardContent, Typography, Button, Box } from '@mui/material'
import AttendanceFilters from './AttendanceFillter'
import AddAttendanceDialog from './AddAttendanceDialog'
import UpdateAttendance from './UpdatedAttendance'
import AttendanceTable from './AttendanceTable'

const AttendancePage = () => {
  const [data, setData] = useState([])
  const [addOpen, setAddOpen] = useState(false)

  const handleAdd = newEntry => {
    setData(prev => [...prev, { id: Date.now(), ...newEntry }])
  }

  const handleDelete = id => {
    setData(prev => prev.filter(item => item.id !== id))
  }

  return (
    <>
      {/* Filters Card */}
      <Card>
        <CardHeader title={<Typography variant='h4'>Attendances</Typography>} />
        <CardContent>
          <AttendanceFilters />
        </CardContent>
      </Card>

      {/* Add & Update Attendance Card */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          {/* Top Right Add Button */}
          {/* <Box display='flex' justifyContent='flex-end'> */}
            {/* <Button variant='contained' onClick={() => setAddOpen(true)}>
              + Add New Attendance
            </Button> */}
          {/* </Box> */}
          <UpdateAttendance setAddOpen={setAddOpen} />

        </CardContent>
      </Card>

      <AddAttendanceDialog open={addOpen} onClose={() => setAddOpen(false)} onSave={handleAdd} />

      {/* Table Card */}
      <Card sx={{ mt: 3 }}>
        <CardContent>
          <AttendanceTable data={data} onDelete={handleDelete} />
        </CardContent>
      </Card>
    </>
  )
}

export default AttendancePage
