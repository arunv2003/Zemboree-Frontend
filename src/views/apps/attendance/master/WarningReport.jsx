'use client'

import { useState } from 'react'
import warningService from '@/services/attendance/warning.service'
import { Card, CardContent, Typography, Box, Button, TextField } from '@mui/material'

const TotalLate = () => {
  const [formData, setFormData] = useState({
    days: '',
    minutes: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const createWarning = async () => {
    try {
      const res = await warningService.addWarning({
        days: Number(formData.days),
        minutes: Number(formData.minutes),
      })
      setFormData({ days: '', minutes: '' })
    } catch (error) {
    }
  }

  return (
    <Card>
      <CardContent>
        <Typography variant="h5">Total Late Summary</Typography>
        <Box>
          <CustomTextField
            label="Total Late Days"
            name="days"
            value={formData.days}
            onChange={handleChange}
          />
          <CustomTextField
            label="Total Late Minutes"
            name="minutes"
            value={formData.minutes}
            onChange={handleChange}
          />
          <Button variant="contained" onClick={createWarning}>
            Save
          </Button>
        </Box>
      </CardContent>
    </Card>
  )
}

export default TotalLate
