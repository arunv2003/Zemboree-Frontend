'use client'

import { useState, useEffect } from 'react'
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
  const [currentStep, setCurrentStep] = useState('punchIn') // 'punchIn' | 'punchOut'
  const [attendanceId, setAttendanceId] = useState(null)

  const todayDate = new Date().toISOString().split('T')[0]
  const currentTime = new Date().toTimeString().split(':').slice(0, 2).join(':')

 
  useEffect(() => {
    if (open && employeeId) {
      (async () => {
        try {
          const res = await punchService.getEntry({
            employee_id: employeeId,
            date: todayDate
          })
          const entry = res?.data?.[0] // assuming array return
          if (entry) {
            setAttendanceId(entry._id)
            if (entry.punchIn && !entry.punchOut) {
              setCurrentStep('punchOut')
            } else if (entry.punchIn && entry.punchOut) {
              toast.info('Attendance already completed for today')
              handleClose()
            }
          } else {
            setCurrentStep('punchIn')
          }
          setForm(prev => ({ ...prev, date: todayDate }))
        } catch (err) {
          console.error(err)
          toast.error('Failed to check today attendance')
        }
      })()
    }
  }, [open, employeeId])

  const handleClose = () => {
    setForm(initialForm)
    setCurrentStep('punchIn')
    setAttendanceId(null)
    if (onClose) onClose()
  }

  const handlePunchInSave = async () => {
    try {
      const payload = {
        employee_id: employeeId,
        date: form.date || todayDate,
        punchIn: {
          time: new Date(`${form.date}T${form.inTime}`),
          lat: parseFloat(form.punchInLatitude),
          lng: parseFloat(form.punchInLongitude)
        },
        status: 'Present'
      }
      await punchService.addEntry(payload)
      toast.success('Punch In saved!')
      handleClose() // ✅ close after punch in
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to add punch in')
    }
  }

  const handlePunchOutSave = async () => {
    try {
      const payload = {
        punchOut: {
          time: new Date(`${form.date}T${form.outTime}`),
          lat: parseFloat(form.punchOutLatitude),
          lng: parseFloat(form.punchOutLongitude)
        }
      }
      const res = await punchService.updateEntry(attendanceId, payload)
      toast.success('Punch Out saved!')
      if (onSave) onSave(res.data)
      handleClose()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to add punch out')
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

  const isPunchInDisabled = !form.inTime || !form.punchInLatitude || !form.punchInLongitude
  const isPunchOutDisabled = !form.outTime || !form.punchOutLatitude || !form.punchOutLongitude

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth='md'>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {currentStep === 'punchIn' ? 'Add Punch In' : 'Add Punch Out'}
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              type='date'
              label='Date'
              InputLabelProps={{ shrink: true }}
              value={form.date}
              disabled
            />
          </Grid>

          {currentStep === 'punchIn' && (
            <>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type='time'
                  label='In Time'
                  InputLabelProps={{ shrink: true }}
                  value={form.inTime}
                  onChange={e => setForm({ ...form, inTime: e.target.value })}
                  inputProps={{ min: currentTime }}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography>Punch In Location</Typography>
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
                    <Button fullWidth onClick={() => handleGetLocation('in')}>
                      Get Current Location
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            </>
          )}

          {currentStep === 'punchOut' && (
            <>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type='time'
                  label='Out Time'
                  InputLabelProps={{ shrink: true }}
                  value={form.outTime}
                  onChange={e => setForm({ ...form, outTime: e.target.value })}
                  inputProps={{ min: currentTime }}
                />
              </Grid>
              <Grid item xs={12}>
                <Typography>Punch Out Location</Typography>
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
                    <Button fullWidth onClick={() => handleGetLocation('out')}>
                      Get Current Location
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            </>
          )}
        </Grid>
      </DialogContent>

      <DialogActions>
        {currentStep === 'punchIn' ? (
          <Button variant='contained' onClick={handlePunchInSave} disabled={isPunchInDisabled}>
            Save Punch In
          </Button>
        ) : (
          <Button variant='contained' onClick={handlePunchOutSave} disabled={isPunchOutDisabled}>
            Save Punch Out
          </Button>
        )}
      </DialogActions>
    </Dialog>
  )
}

export default AddAttendanceDialog
