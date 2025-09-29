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

const EditAttendanceDialog = ({ open, onClose, onSave, attendance }) => {
  const [form, setForm] = useState({
    date: '',
    inTime: '',
    outTime: ''
  })

  useEffect(() => {
    if (open && attendance) {
      setForm({
        date: attendance.date?.split('T')[0] || '',
        inTime: attendance?.punchIn?.time
          ? new Date(attendance.punchIn.time).toTimeString().slice(0, 5)
          : '',
        outTime: attendance?.punchOut?.time
          ? new Date(attendance.punchOut.time).toTimeString().slice(0, 5)
          : ''
      })
    }
  }, [open, attendance])

  const handleClose = () => {
    setForm({ date: '', inTime: '', outTime: '' })
    if (onClose) onClose()
  }

  const handleSave = async () => {
    try {
      const payload = {
        ...(form.inTime && {
          punchIn: {
            time: new Date(`${form.date}T${form.inTime}`)
          }
        }),
        ...(form.outTime && {
          punchOut: {
            time: new Date(`${form.date}T${form.outTime}`)
          }
        })
      }

      const res = await punchService.updateEntry(attendance._id, payload)
      toast.success('Attendance updated successfully!')
      if (onSave) onSave(res.data)
      handleClose()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update attendance')
    }
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth='sm'>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between' }}>
        Edit Attendance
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

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type='time'
              label='In Time'
              InputLabelProps={{ shrink: true }}
              value={form.inTime}
              onChange={e => setForm({ ...form, inTime: e.target.value })}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              type='time'
              label='Out Time'
              InputLabelProps={{ shrink: true }}
              value={form.outTime}
              onChange={e => setForm({ ...form, outTime: e.target.value })}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button variant='contained' onClick={handleSave} disabled={!form.inTime && !form.outTime}>
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditAttendanceDialog
