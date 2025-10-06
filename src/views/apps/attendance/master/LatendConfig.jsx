'use client'

import { useState, useEffect } from 'react'
import { Button, Typography, Box, TextField, Card, MenuItem, Grid } from '@mui/material'
import configService from '@/services/attendance/configration.service'
import { useAuth } from '@/contexts/AuthContext'

const WorkConfigurationForm = () => {
  const [formData, setFormData] = useState({
    latesForHalfDay: '',
    lateStatus: 'Active',
    minWorkingHoursForHalfDay: '',
    halfDayStatus: 'Active',
    sundayAbsent: 'Yes'
  })

  
  const { hasPermission } = useAuth()
  const [configExists, setConfigExists] = useState(false)
  const [loading, setLoading] = useState(true)

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  // Fetch existing config on mount
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const ress = await configService.getConfig()
        const existingConfig = ress.data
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
        
      } finally {
        setLoading(false)
      }
    }
    fetchConfig()
  }, [])

  // Update only Late Config
  const handleLateUpdate = async () => {
    try {
      const payload = {
        slNo: 1,
        latesForHalfDay: formData.latesForHalfDay,
        lateStatus: formData.lateStatus
      }

      const ress = configExists
        ? await configService.updateConfig(payload)
        : await configService.addConfig(payload)

      const updatedConfig = ress.data // ✅ fix

      setFormData(prev => ({
        ...prev,
        latesForHalfDay: updatedConfig.latesForHalfDay || prev.latesForHalfDay,
        lateStatus: updatedConfig.lateStatus || prev.lateStatus
      }))

      setConfigExists(true)
   
    } catch (error) {
      
    }
  }

  // Save all configs
  const handleSaveAll = async () => {
    try {
      const payload = {
        ...formData,
        slNo: 1,
        halfDayRecord: '1 Day Record is Half Day'
      }

      const ress = configExists
        ? await configService.updateConfig(payload)
        : await configService.addConfig(payload)

      const savedConfig = ress.data // ✅ fix

      setFormData({
        latesForHalfDay: savedConfig.latesForHalfDay || '',
        lateStatus: savedConfig.lateStatus || 'Active',
        minWorkingHoursForHalfDay: savedConfig.minWorkingHoursForHalfDay || '',
        halfDayStatus: savedConfig.halfDayStatus || 'Active',
        sundayAbsent: savedConfig.sundayAbsent || 'Yes'
      })

      setConfigExists(true)
    
    } catch (error) {
      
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
    <Box>
      <Card sx={{ p: 4 }}>
        <Typography variant='h4' fontWeight={600} gutterBottom>
          Work Configuration
        </Typography>

        {/* Late Config */}
        <Typography variant='h6' fontWeight={500} sx={{ mb: 2 }}>
          Late Config
        </Typography>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={6}>
            <TextField fullWidth label='Sl No' value='1' disabled />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              label='Late in one month'
              value={formData.latesForHalfDay}
              onChange={e => handleChange('latesForHalfDay', e.target.value)}
            />
          </Grid>
        </Grid>

        <Grid container spacing={2} alignItems='center' sx={{ mb: 4 }}>
          <Grid item xs={8}>
            <TextField fullWidth label='Day Record' value='1 Day Record is Half Day' disabled />
          </Grid>
          <Grid item xs={4}>
            <TextField
              select
              fullWidth
              label='Late Status'
              value={formData.lateStatus}
              onChange={e => handleChange('lateStatus', e.target.value)}
            >
              <MenuItem value='Active'>Active</MenuItem>
              <MenuItem value='Inactive'>Inactive</MenuItem>
            </TextField>
          </Grid>
        </Grid>

        <Box display='flex' justifyContent='flex-end' sx={{ mb: 4 }}>
         { hasPermission('attendance_master_config:add') && (
           <Button variant='outlined' onClick={handleLateUpdate}>
             Update
           </Button>
         )}
        </Box>

        {/* Half Day Config */}
        <Typography variant='h6' fontWeight={500} sx={{ mb: 2 }}>
          Half Day Config
        </Typography>
        <Grid container spacing={2} alignItems='center' sx={{ mb: 2 }}>
          <Grid item xs={8}>
            <TextField
              fullWidth
              label='Min working hours in single day'
              value={formData.minWorkingHoursForHalfDay}
              onChange={e => handleChange('minWorkingHoursForHalfDay', e.target.value)}
            />
          </Grid>

          <Grid item xs={4}>
            <TextField
              select
              fullWidth
              label='Half Day Status'
              value={formData.halfDayStatus}
              onChange={e => handleChange('halfDayStatus', e.target.value)}
            >
              <MenuItem value='Active'>Active</MenuItem>
              <MenuItem value='Inactive'>Inactive</MenuItem>
            </TextField>
          </Grid>
        </Grid>

        {/* Sunday Config */}
        <Typography variant='h6' fontWeight={500} sx={{ mb: 2 }}>
          Sunday Config
        </Typography>
        <TextField
          select
          fullWidth
          label='Sunday Absent'
          value={formData.sundayAbsent}
          onChange={e => handleChange('sundayAbsent', e.target.value)}
          sx={{ mb: 4 }}
        >
          <MenuItem value='Yes'>Yes</MenuItem>
          <MenuItem value='No'>No</MenuItem>
        </TextField>

        {/* Save All Button */}
        <Box display='flex' justifyContent='flex-end'>
         {hasPermission('attendance_master_config:add') && (
           <Button variant='contained' onClick={handleSaveAll}>
             Save All
           </Button>
         )}
        </Box>
      </Card>
    </Box>
  )
}


export default WorkConfigurationForm
