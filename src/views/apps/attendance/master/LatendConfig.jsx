'use client'

import { useState, useEffect } from 'react'
import {
  Button,
  Typography,
  Box,
  TextField,
  Divider,
  Card,
  MenuItem,
  Grid
} from '@mui/material'
import configService from '@/services/attendance/configration.service'

export default function WorkConfigurationForm() {
  const [formData, setFormData] = useState({
    latesForHalfDay: '',
    lateStatus: 'Active',
    minWorkingHoursForHalfDay: '',
    halfDayStatus: 'Active',
    sundayAbsent: 'Yes'
  })
  const [configExists, setConfigExists] = useState(false)
  const [loading, setLoading] = useState(true)

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Fetch existing config on mount
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const existingConfig = await configService.getConfig()
        if (existingConfig) {
          setFormData({
            latesForHalfDay: existingConfig.latesForHalfDay || '',
            lateStatus: existingConfig.lateStatus || 'Active',
            minWorkingHoursForHalfDay: existingConfig.minWorkingHoursForHalfDay || '',
            halfDayStatus: existingConfig.halfDayStatus || 'Active',
            sundayAbsent: existingConfig.sundayAbsent || 'Yes'
          })
          setConfigExists(true)
        }
      } catch (error) {
        console.error('Error fetching config:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchConfig()
  }, [])

  const handleLateUpdate = () => {
    console.log('Late Config Updated:', {
      slNo: 1,
      latesForHalfDay: formData.latesForHalfDay,
      halfDayRecord: '1 Day Record is Half Day',
      lateStatus: formData.lateStatus
    })
  }

  const handleSaveAll = async () => {
    try {
      const payload = {
        ...formData,
        slNo: 1,
        halfDayRecord: '1 Day Record is Half Day'
      }

      const response = configExists
        ? await configService.updateConfig(payload)
        : await configService.addConfig(payload)

      // Update UI immediately with response from API
      setFormData({
        latesForHalfDay: response.latesForHalfDay || '',
        lateStatus: response.lateStatus || 'Active',
        minWorkingHoursForHalfDay: response.minWorkingHoursForHalfDay || '',
        halfDayStatus: response.halfDayStatus || 'Active',
        sundayAbsent: response.sundayAbsent || 'Yes'
      })
      setConfigExists(true)
      console.log('Config saved successfully:', response)
    } catch (error) {
      console.error('Error saving config:', error)
    }
  }

  if (loading) {
    return (
      <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
        <Typography>Loading...</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
      <Card sx={{ p: 4, width: 600 }}>
        <Typography variant="h4" fontWeight={600} gutterBottom>
          Work Configuration
        </Typography>

        {/* Late Config */}
        <Typography variant="h6" fontWeight={500} sx={{ mb: 2 }}>
          Late Config
        </Typography>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={6}>
            <TextField fullWidth label="Sl No" value="1" disabled />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label="Late in one month"
              value={formData.latesForHalfDay}
              onChange={e => handleChange('latesForHalfDay', e.target.value)}
            />
          </Grid>
        </Grid>

        <Grid container spacing={2} alignItems="center" sx={{ mb: 4 }}>
          <Grid item xs={8}>
            <TextField
              fullWidth
              label="Day Record"
              value="1 Day Record is Half Day"
              disabled
            />
          </Grid>
          <Grid item xs={4}>
            <TextField
              select
              fullWidth
              label="Late Status"
              value={formData.lateStatus}
              onChange={e => handleChange('lateStatus', e.target.value)}
            >
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </TextField>
          </Grid>
        </Grid>

        <Box display="flex" justifyContent="flex-end" sx={{ mb: 4 }}>
          <Button variant="outlined" onClick={handleLateUpdate}>
            Update
          </Button>
        </Box>

        <Divider sx={{ mb: 4 }} />

        {/* Half Day Config */}
        <Typography variant="h6" fontWeight={500} sx={{ mb: 2 }}>
          Half Day Config
        </Typography>
        <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={8}>
            <TextField
              fullWidth
              label="Min working hours in single day"
              value={formData.minWorkingHoursForHalfDay}
              onChange={e => handleChange('minWorkingHoursForHalfDay', e.target.value)}
            />
          </Grid>
          <Grid item xs={4}>
            <Button
              fullWidth
              variant={formData.halfDayStatus === 'Active' ? 'contained' : 'outlined'}
              color={formData.halfDayStatus === 'Active' ? 'success' : 'error'}
              onClick={() =>
                handleChange(
                  'halfDayStatus',
                  formData.halfDayStatus === 'Active' ? 'Inactive' : 'Active'
                )
              }
              sx={{ borderRadius: 2 }}
            >
              {formData.halfDayStatus}
            </Button>
          </Grid>
        </Grid>

        <Divider sx={{ mb: 4 }} />

        {/* Sunday Config */}
        <Typography variant="h6" fontWeight={500} sx={{ mb: 2 }}>
          Sunday Config
        </Typography>
        <TextField
          select
          fullWidth
          label="Sunday Absent"
          value={formData.sundayAbsent}
          onChange={e => handleChange('sundayAbsent', e.target.value)}
          sx={{ mb: 4 }}
        >
          <MenuItem value="Yes">Yes</MenuItem>
          <MenuItem value="No">No</MenuItem>
        </TextField>

        {/* Save All Button */}
        <Box display="flex" justifyContent="flex-end">
          <Button variant="contained" onClick={handleSaveAll} sx={{ borderRadius: 2 }}>
            Save All
          </Button>
        </Box>
      </Card>
    </Box>
  )
}
