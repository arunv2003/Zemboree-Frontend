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

const AddAttendanceDialog = ({ open, onClose, onSave }) => {
  const [form, setForm] = useState({
    date: '',
    inTime: '',
    outTime: '',
    punchInLongitude: '',
    punchInLatitude: '',
    punchOutLongitude: '',
    punchOutLatitude: ''
  })

  const handleGetLocation = type => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        const { latitude, longitude } = position.coords
        if (type === 'in') {
          setForm(prev => ({
            ...prev,
            punchInLongitude: longitude,
            punchInLatitude: latitude
          }))
        } else {
          setForm(prev => ({
            ...prev,
            punchOutLongitude: longitude,
            punchOutLatitude: latitude
          }))
        }
      })
    }
  }

  const handleSave = () => {
    if (onSave) onSave(form)
    setForm({
      date: '',
      inTime: '',
      outTime: '',
      punchInLongitude: '',
      punchInLatitude: '',
      punchOutLongitude: '',
      punchOutLatitude: ''
    })
    onClose()
  }

  // Disable Add button if any lat/lng is missing
  const isDisabled =
    !form.punchInLatitude ||
    !form.punchInLongitude ||
    !form.punchOutLatitude ||
    !form.punchOutLongitude

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='md'>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        Add Attendance
        <IconButton onClick={onClose}>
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
