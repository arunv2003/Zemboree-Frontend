'use client'

import { useEffect, useState } from 'react'
import warningService from '@/services/attendance/warning.service'
import { Card, CardContent, Typography, Box, Button, TextField } from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import { Grid } from '@mui/system'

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
      getWarning()
      setFormData({ days: '', minutes: '' })
    } catch (error) {
    }
  }
  const getWarning = async () => {
    try {
      const res = await warningService.getWarning()
      setFormData({ days: res?.data[0].days, minutes: res?.data[0].minutes })
    } catch (error) {
    }
  }
  useEffect(() => {
    getWarning()
  }, [])

  return (
  <>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <CustomTextField
            label="Total Late Days"
            name="days"
            placeholder="Total Late Days"
            value={formData.days}
            onChange={handleChange}
          />
        </Grid>
        <Grid item xs={6}>
          <CustomTextField
            label="Total Late Minutes"
            name="minutes"
            placeholder="Total Late Minutes"
            value={formData.minutes}
            onChange={handleChange}
          />
        </Grid>
        <Grid>
          <Button variant="contained" onClick={createWarning} className='mt-5'>
            Save
          </Button>
        </Grid>
      </Grid>

    </>

  )
}

export default TotalLate
