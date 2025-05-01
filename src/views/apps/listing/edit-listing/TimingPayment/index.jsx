'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  FormControlLabel,
  Checkbox,
  Button,
  MenuItem,
  Typography,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  TextField,
  Switch,
  Box
} from '@mui/material'
import Grid from '@mui/material/Grid2'

const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const paymentOptions = [
  'Cash',
  'Master Card',
  'Visa Card',
  'Debit Card',
  'Money Orders',
  'Cheques',
  'Credit Card',
  'Travellers Cheque',
  'Financing Available',
  'American Express Card',
  'Diners Club Card'
]

const defaultTimings = {
  open: '09:00',
  close: '21:00',
  isClosed: false,
  is24Hours: false
}

const TimingPayment = () => {
  const [displayHours, setDisplayHours] = useState(true)
  const [timings, setTimings] = useState(
    Object.fromEntries(weekDays.map(day => [day, { ...defaultTimings, isClosed: day === 'Sunday' }]))
  )

  const [payments, setPayments] = useState(['Cash', 'Cheques'])
  const [bankerName, setBankerName] = useState('')

  const handleTimeChange = (day, field, value) => {
    setTimings(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value }
    }))
  }

  const handlePaymentToggle = method => {
    setPayments(prev => (prev.includes(method) ? prev.filter(p => p !== method) : [...prev, method]))
  }

  const handleSave = () => {
    console.log({ displayHours, timings, payments, bankerName })
  }

  return (
    <Card>
      <CardHeader title='Timing & Payment' />
      <CardContent>
        <Grid container spacing={6}>
          {/* Display hours */}
          <Grid size={{ xs: 12 }}>
            <FormControl>
              <FormLabel>Timing</FormLabel>
              <RadioGroup
                row
                value={displayHours ? 'display' : 'nodisplay'}
                onChange={e => setDisplayHours(e.target.value === 'display')}
              >
                <FormControlLabel value='display' control={<Radio />} label='Display hours' />
                <FormControlLabel value='nodisplay' control={<Radio />} label='Do not display hours' />
              </RadioGroup>
            </FormControl>
          </Grid>

          {/* Timing Section Box */}
          <Grid size={{ xs: 12 }}>
            <Box border={1} borderRadius={2} borderColor='grey.300' p={3}>
              <Typography variant='h6' gutterBottom>
                Business Hours
              </Typography>
              {displayHours &&
                weekDays.map(day => (
                  <Grid container spacing={2} alignItems='center' key={day} sx={{ mb: 2 }}>
                    <Grid size={{ xs: 12, sm: 2 }}>
                      <Typography>{day}</Typography>
                    </Grid>

                    <Grid size={{ xs: 6, sm: 2 }}>
                      <TextField
                        type='time'
                        size='small'
                        fullWidth
                        disabled={timings[day].is24Hours || timings[day].isClosed}
                        value={timings[day].open}
                        onChange={e => handleTimeChange(day, 'open', e.target.value)}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 2 }}>
                      <TextField
                        type='time'
                        size='small'
                        fullWidth
                        disabled={timings[day].is24Hours || timings[day].isClosed}
                        value={timings[day].close}
                        onChange={e => handleTimeChange(day, 'close', e.target.value)}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 2 }}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={timings[day].is24Hours}
                            onChange={e => handleTimeChange(day, 'is24Hours', e.target.checked)}
                            disabled={timings[day].isClosed}
                          />
                        }
                        label='Open 24 Hours'
                      />
                    </Grid>

                    <Grid size={{ xs: 4, sm: 2 }}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={timings[day].isClosed}
                            onChange={e => handleTimeChange(day, 'isClosed', e.target.checked)}
                          />
                        }
                        label='Closed'
                      />
                    </Grid>
                  </Grid>
                ))}
            </Box>
          </Grid>

          {/* Payment Section Box */}
          <Grid size={{ xs: 12 }}>
            <Box border={1} borderRadius={2} borderColor='grey.300' p={3}>
              <Typography variant='h6' gutterBottom>
                Payment Options
              </Typography>
              <Grid container spacing={1}>
                {paymentOptions.map(option => (
                  <Grid size={{ xs: 6, sm: 4 }} key={option}>
                    <FormControlLabel
                      control={
                        <Checkbox checked={payments.includes(option)} onChange={() => handlePaymentToggle(option)} />
                      }
                      label={option}
                    />
                  </Grid>
                ))}
              </Grid>

              {/* Banker Name Dropdown */}
            </Box>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField
              label='Banker Name'
              fullWidth
              select
              value={bankerName}
              onChange={e => setBankerName(e.target.value)}
            >
              <MenuItem value='SBI'>SBI</MenuItem>
              <MenuItem value='ICICI'>ICICI</MenuItem>
              <MenuItem value='HDFC'>HDFC</MenuItem>
            </TextField>
          </Grid>

          {/* Buttons */}
          <Grid item xs={12}>
            <Button variant='outlined' color='secondary' sx={{ mr: 2 }}>
              Cancel
            </Button>
            <Button variant='contained' color='primary' onClick={handleSave}>
              Save & Next
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default TimingPayment
