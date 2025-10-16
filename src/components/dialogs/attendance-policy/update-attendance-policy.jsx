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
  Checkbox,
  MenuItem
} from '@mui/material'
import DialogCloseButton from '../DialogCloseButton'

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const EditPolicyDialog = ({ open, onClose, initialData, onSave }) => {
  const [group, setGroup] = useState('')
  const [weeklyOff, setWeeklyOff] = useState([])
  const [dayOptions, setDayOptions] = useState({})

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
    const formattedWeeklyOff = weekDays.reduce((acc, day) => {
      acc[day.toLowerCase()] = weeklyOff.includes(day)
      return acc
    }, {})

    onSave({ group, weeklyOff: formattedWeeklyOff })
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth='sm'
      PaperProps={{
        sx: {
          overflow: 'visible',
          borderRadius: 3,
          p: 0
        }
      }}
    >
      <DialogCloseButton onClick={onClose}>
        <i className='tabler-x' />
      </DialogCloseButton>

      <Box p={4}>
        <Typography marginBottom={4} variant='h4'>
          Edit Policy
        </Typography>

        <TextField label='Group' fullWidth value={group} onChange={e => setGroup(e.target.value)} />

        <FormControl fullWidth sx={{ mt: 3 }}>
          <FormLabel sx={{ fontWeight: 'bold' }}>Weekly Off</FormLabel>
          <Box display='flex' flexDirection='column' gap={1.5} mt={1}>
            {weekDays.map(day => (
              <Box
                key={day}
                display='flex'
                alignItems='center'
                justifyContent='space-between'
                sx={{
                  border: '1px solid #e0e0e0',
                  p: 1.5
                }}
              >
                <Typography sx={{ width: '30%' }}>{day}</Typography>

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
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '30%'
                  }}
                />

                <TextField
                  select
                  label='Type'
                  size='small'
                  sx={{ width: '30%' }}
                  value={dayOptions[day] || `All ${day}`}
                  onChange={e => setDayOptions({ ...dayOptions, [day]: e.target.value })}
                >
                  <MenuItem value={`All ${day}`}>All {day}</MenuItem>
                  <MenuItem value={`First and Third ${day}`}>First and Third {day}</MenuItem>
                  <MenuItem value={`Second and Fourth ${day}`}>Second and Fourth {day}</MenuItem>
                </TextField>
              </Box>
            ))}
          </Box>
        </FormControl>

        <Box display='flex' justifyContent='flex-end' marginTop={3}>
          <Button variant='contained' onClick={handleSave}>
            Update
          </Button>
        </Box>
      </Box>
    </Dialog>
  )
}

export default EditPolicyDialog
