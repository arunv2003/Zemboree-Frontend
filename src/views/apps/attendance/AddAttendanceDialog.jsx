'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
  Button,
  Typography,
  IconButton
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { toast } from 'react-toastify'
import punchService from '@/services/attendance/punchInOut.service'

const initialForm = {
  date: '',
  inTime: '',
  outTime: '',
  punchInLongitude: '',
  punchInLatitude: '',
  punchOutLongitude: '',
  punchOutLatitude: ''
}

const AddAttendanceDialog = ({ open, onClose, onSave, employeeId }) => {
  const [form, setForm] = useState(initialForm)

  const handleClose = () => {
    setForm(initialForm)
    if (onClose) onClose()
  }

  
  const buildPayload = () => {
    return {
      employee_id: employeeId, 
      date: form.date ? new Date(form.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      punchIn: form.inTime
        ? {
            time: new Date(`${form.date}T${form.inTime}`),
            lat: parseFloat(form.punchInLatitude),
            lng: parseFloat(form.punchInLongitude)
          }
        : null,
      punchOut: form.outTime
        ? {
            time: new Date(`${form.date}T${form.outTime}`),
            lat: parseFloat(form.punchOutLatitude),
            lng: parseFloat(form.punchOutLongitude)
          }
        : null,
      status: 'Present',
      notes: ''
    }
  }

  const handleSave = async () => {
    try {
      const payload = buildPayload()
      const res = await punchService.addEntry(payload)
      toast.success('Attendance added successfully!')
      if (onSave) onSave(res.data)
      handleClose()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to add attendance')
    }
  }

  const handleGetLocation = type => {
    if (!navigator.geolocation) {
      toast.error('Geolocation not supported')
      return
    }

    navigator.geolocation.getCurrentPosition(
      pos => {
        const lat = pos.coords.latitude?.toFixed(6)
        const lng = pos.coords.longitude?.toFixed(6)

        if (!lat || !lng) {
          toast.error('Unable to fetch location')
          return
        }

        if (type === 'in') {
          setForm(prev => ({ ...prev, punchInLatitude: lat, punchInLongitude: lng }))
          toast.success('Punch In location fetched!')
        } else {
          setForm(prev => ({ ...prev, punchOutLatitude: lat, punchOutLongitude: lng }))
          toast.success('Punch Out location fetched!')
        }
      },
      () => toast.error('Please allow location access')
    )
  }

  const isDisabled = !form.date || !form.inTime || !form.outTime

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth='md'>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Add Attendance
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          {/* Date */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              type='date'
              label='Date'
              InputLabelProps={{ shrink: true }}
              value={form.date}
              onChange={e => setForm({ ...form, date: e.target.value })}
            />
          </Grid>

          {/* In & Out Time */}
          <Grid item xs={6}>
            <TextField
              fullWidth
              type='time'
              label='In Time'
              InputLabelProps={{ shrink: true }}
              value={form.inTime}
              onChange={e => setForm({ ...form, inTime: e.target.value })}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              fullWidth
              type='time'
              label='Out Time'
              InputLabelProps={{ shrink: true }}
              value={form.outTime}
              onChange={e => setForm({ ...form, outTime: e.target.value })}
            />
          </Grid>

          {/* Punch In */}
          <Grid item xs={6}>
            <Typography variant='subtitle1' sx={{ mb: 1 }}>
              Punch In
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label='Longitude'
                  value={form.punchInLongitude}
                  onChange={e => setForm({ ...form, punchInLongitude: e.target.value })}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label='Latitude'
                  value={form.punchInLatitude}
                  onChange={e => setForm({ ...form, punchInLatitude: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <Button fullWidth variant='outlined' onClick={() => handleGetLocation('in')}>
                  Get Location
                </Button>
              </Grid>
            </Grid>
          </Grid>

          {/* Punch Out */}
          <Grid item xs={6}>
            <Typography variant='subtitle1' sx={{ mb: 1 }}>
              Punch Out
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label='Longitude'
                  value={form.punchOutLongitude}
                  onChange={e => setForm({ ...form, punchOutLongitude: e.target.value })}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label='Latitude'
                  value={form.punchOutLatitude}
                  onChange={e => setForm({ ...form, punchOutLatitude: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <Button fullWidth variant='outlined' onClick={() => handleGetLocation('out')}>
                  Get Location
                </Button>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button variant='contained' onClick={handleSave} disabled={isDisabled}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default AddAttendanceDialog
