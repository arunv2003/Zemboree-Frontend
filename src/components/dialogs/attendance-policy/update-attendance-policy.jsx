'use client'

import { useEffect, useState } from 'react'
import {
  Dialog,
  Box,
  Typography,
  TextField,
  Button,
  FormControl,
  FormLabel,
  FormControlLabel,
  Checkbox
} from '@mui/material'
import DialogCloseButton from '../DialogCloseButton'

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const EditPolicyDialog = ({ open, onClose, initialData, onSave }) => {
  const [group, setGroup] = useState('')
  const [weeklyOff, setWeeklyOff] = useState([])

  // ✅ whenever initialData changes, update the state
  useEffect(() => {
    if (initialData) {
      setGroup(initialData.group || '')
      const selectedDays = Object.entries(initialData.weeklyOff || {})
        .filter(([_, value]) => value === true)
        .map(([day]) => day.charAt(0).toUpperCase() + day.slice(1))
      setWeeklyOff(selectedDays)
    }
  }, [initialData])

  const handleSave = () => {
    // convert weeklyOff array back to object before saving
    const formattedWeeklyOff = weekDays.reduce((acc, day) => {
      acc[day.toLowerCase()] = weeklyOff.includes(day)
      return acc
    }, {})

    onSave({ group, weeklyOff: formattedWeeklyOff })
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth='sm'>
      <DialogCloseButton onClick={onClose}>
        <i className='tabler-x' />
      </DialogCloseButton>

      <Box p={4} display='flex' flexDirection='column' gap={3}>
        <Typography variant='h4'>Edit Policy</Typography>

        <TextField
          label='Group'
          fullWidth
          value={group}
          onChange={e => setGroup(e.target.value)}
        />

        <FormControl fullWidth>
          <FormLabel>Weekly Off</FormLabel>
          <Box display='flex' flexDirection='column' gap={1} mt={1}>
            {weekDays.map(day => (
              <Box
                key={day}
                display='flex'
                alignItems='center'
                justifyContent='space-between'
                sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 1.5 }}
              >
                <Typography>{day}</Typography>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={weeklyOff.includes(day)}
                      onChange={e => {
                        if (e.target.checked) {
                          setWeeklyOff([...weeklyOff, day])
                        } else {
                          setWeeklyOff(weeklyOff.filter(d => d !== day))
                        }
                      }}
                    />
                  }
                  label='Closed'
                />
              </Box>
            ))}
          </Box>
        </FormControl>

        <Box display='flex' justifyContent='flex-end'>
          <Button variant='contained' onClick={handleSave}>
            Update
          </Button>
        </Box>
      </Box>
    </Dialog>
  )
}

export default EditPolicyDialog
