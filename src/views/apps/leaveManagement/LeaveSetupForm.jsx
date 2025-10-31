'use client'

import { useEffect, useState } from 'react'
import {
  Button, Grid, DialogContent, DialogActions, Typography, Paper, Stack,
  RadioGroup, FormControlLabel, Radio, Checkbox, MenuItem
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import CustomTextField from '@/@core/components/mui/TextField'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import leaveNameService from '@/services/leave-management/leaveName'
import leaveSetupService from '@/services/leave-management/leaveSetup'
import { useRouter } from 'next/navigation'

const LeaveSetupForm = ({ id }) => {
  const router = useRouter()
  const { control, handleSubmit, formState: { errors }, setValue } = useForm()

  const [formData, setFormData] = useState({
    from: null,
    to: null,
    grade: '',
    defaultLeaves: [],
    fetchedLeaves: []
  })

  console.log(formData, "formdata")

  // Fetch leave types for "Create Mode"
  const getLeave = async () => {
    try {
      // Define your default leaves
      const defaultLeaves = [
        {
          code: 'CL',
          name: 'Casual Leave',
          mode: 'Calculate',
          maxLeaves: '',
          per: 'per Month',
          workedDays: '',
          earnedDays: '',
          cfNextMonth: false,
          nextYear: 'Lapse'
        },
        {
          code: 'EL',
          name: 'Earned Leave',
          mode: 'Calculate',
          maxLeaves: '',
          per: 'per Month',
          workedDays: '',
          earnedDays: '',
          cfNextMonth: false,
          nextYear: 'Lapse'
        },
        {
          code: 'SL',
          name: 'Sick Leave',
          mode: 'Calculate',
          maxLeaves: '',
          per: 'per Month',
          workedDays: '',
          earnedDays: '',
          cfNextMonth: false,
          nextYear: 'Lapse'
        },
        {
          code: 'ML',
          name: 'Maternity Leave',
          mode: 'Calculate',
          maxLeaves: '',
          per: 'per Month',
          workedDays: '',
          earnedDays: '',
          cfNextMonth: false,
          nextYear: 'Lapse'
        },
        {
          code: 'PL',
          name: 'Paternity Leave',
          mode: 'Calculate',
          maxLeaves: '',
          per: 'per Month',
          workedDays: '',
          earnedDays: '',
          cfNextMonth: false,
          nextYear: 'Lapse'
        },
        {
          code: 'LWP',
          name: 'Leave Without Pay',
          mode: 'Calculate',
          maxLeaves: '',
          per: 'per Month',
          workedDays: '',
          earnedDays: '',
          cfNextMonth: false,
          nextYear: 'Lapse'
        },
        {
          code: 'AL',
          name: 'Annual Leave',
          mode: 'Calculate',
          maxLeaves: '',
          per: 'per Month',
          workedDays: '',
          earnedDays: '',
          cfNextMonth: false,
          nextYear: 'Lapse'
        },
        {
          code: 'FL',
          name: 'Flexi Leave',
          mode: 'Calculate',
          maxLeaves: '',
          per: 'per Month',
          workedDays: '',
          earnedDays: '',
          cfNextMonth: false,
          nextYear: 'Lapse'
        }
      ]

      //  Step 2: Fetch dynamic leaves from master
      const res = await leaveNameService.getLeaveName()
      console.log(res.data, "Fetched leave names")

      const fetchedLeaves = res.data.map(item => ({
        code: item.code,
        name: item.name,
        mode: 'Calculate',
        maxLeaves: '',
        per: 'per Month',
        workedDays: '',
        earnedDays: '',
        cfNextMonth: false,
        nextYear: 'Lapse'
      }))

      //  Step 3: Merge both sets
      // const combinedLeaves = [...defaultLeaves, ...fetchedLeaves]

      //  Step 4: Update formData
      setFormData(prev => ({ ...prev, defaultLeaves: defaultLeaves, fetchedLeaves: fetchedLeaves }))
    } catch (err) {
      console.error(err)
      toast.error('Failed to fetch leave types')
    }
  }


  //  Fetch existing data for "Edit Mode"
  const fetchLeaveSetupById = async () => {
    try {
      const res = await leaveSetupService.getLeaveSetupById(id)
      const data = res.data

      // Prefill fields
      setFormData(prev => ({
        ...prev,
        from: new Date(data.from),
        to: new Date(data.to),
        grade: data.grade,
        defaultLeaves: data.defaultLeaves || [],
        fetchedLeaves: data.fetchedLeaves || []
      }))


      // Update react-hook-form values for validation sync
      setValue('from', new Date(data.from))
      setValue('to', new Date(data.to))
      setValue('grade', data.grade)
    } catch (error) {
      console.error('Error fetching leave setup:', error)
    }
  }

  //  Load on mount
  useEffect(() => {
    if (id) fetchLeaveSetupById()
    else getLeave()
  }, [id])

  //  Handle leave field changes
  const handleLeaveChange = (index, field, value, type = 'default') => {
    const key = type === 'default' ? 'defaultLeaves' : 'fetchedLeaves'
    const updated = [...formData[key]]

    updated[index][field] = value

    // Reset when mode changes
    if (field === 'mode' && value === 'Fixed') {
      updated[index].workedDays = ''
      updated[index].earnedDays = ''
    }

    // Auto reset next year when carry-forward unchecked
    if (field === 'cfNextMonth' && value === false) {
      updated[index].nextYear = 'Lapse'
    }

    setFormData({ ...formData, [key]: updated })
  }



  //  Submit handler (handles both create + update)
  const onSubmit = async () => {
    try {
      const fromDate = new Date(formData.from)
      fromDate.setDate(1)
      const toDate = new Date(formData.to)
      toDate.setMonth(toDate.getMonth() + 1)
      toDate.setDate(0)

      const payload = {
        from: fromDate.toISOString(),
        to: toDate.toISOString(),
        grade: formData.grade,
        defaultLeaves: formData.defaultLeaves,
        fetchedLeaves: formData.fetchedLeaves
      }

      const response = id
        ? await leaveSetupService.updateLeaveSetup(id, payload)
        : await leaveSetupService.createLeaveSetup(payload)

      console.log('Saved leave setup:', response.data)
      router.push('/en/apps/leave-management/leave-setup')
    } catch (error) {
      console.error('Error submitting leave setup:', error)
    }
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent>
        {/* Title */}
        <Typography variant="h4" mb={4} align="center" sx={{ fontWeight: 600, color: 'primary.main' }}>
          Leave Setup
        </Typography>

        {/* Basic Info */}
        <Grid container spacing={6} mb={6}>
          <Grid item xs={12} md={3}>
            <Controller
              name="grade"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  fullWidth
                  label="Grade"
                  placeholder="Enter Grade"
                  value={formData.grade}
                  onChange={e => {
                    field.onChange(e.target.value)
                    setFormData({ ...formData, grade: e.target.value })
                  }}
                  error={!!errors.grade}
                  helperText={errors.grade && 'Grade is required'}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <Controller
              name="from"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <AppReactDatepicker
                  selected={field.value}
                  showMonthYearPicker
                  dateFormat="MM/yyyy"
                  onChange={date => {
                    field.onChange(date)
                    setFormData({ ...formData, from: date })
                  }}
                  customInput={
                    <CustomTextField
                      label="From"
                      fullWidth
                      error={!!errors.from}
                      helperText={errors.from && 'From Month is required'}
                    />
                  }
                />
              )}
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <Controller
              name="to"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <AppReactDatepicker
                  selected={field.value}
                  showMonthYearPicker
                  dateFormat="MM/yyyy"
                  onChange={date => {
                    field.onChange(date)
                    setFormData({ ...formData, to: date })
                  }}
                  customInput={
                    <CustomTextField
                      label="To"
                      fullWidth
                      error={!!errors.to}
                      helperText={errors.to && 'To Month is required'}
                    />
                  }
                />
              )}
            />
          </Grid>
        </Grid>

        {/* Leave Type Table */}
        <div style={{ overflowX: 'auto', width: '100%' }}>
          <Paper variant="outlined" sx={{ p: 3,  minWidth: 1150 }}>
          {/* Table Header */}
          <Grid container spacing={4} sx={{ mb: 3 }}>
            <Grid item xs={2}><Typography fontWeight={600}>Leave</Typography></Grid>
            <Grid item xs={2.2}><Typography fontWeight={600} align="center">Leave Type</Typography></Grid>
            <Grid item xs={2.5}><Typography fontWeight={600} align="center">Leaves Allotted</Typography></Grid>
            <Grid item xs={1}><Typography fontWeight={600} align="center">Days Worked</Typography></Grid>
            <Grid item xs={1}><Typography fontWeight={600} align="center">Leave Earned</Typography></Grid>
            <Grid item xs={2.8}>
              <Typography fontWeight={600} align="center" mb={2}>Balance Leaves</Typography>
              <Grid container>
                <Grid item xs={6}><Typography fontWeight={600} align="right">CF Next Month</Typography></Grid>
                <Grid item xs={6}><Typography fontWeight={600} align="center">To Next Year</Typography></Grid>
              </Grid>
            </Grid>
          </Grid>

          {/* Data Rows */}
          {formData.defaultLeaves.map((leave, index) => (
            <Grid container spacing={4} key={leave.code} sx={{ mb: 2, pb: 2 }}>
              <Grid item xs={2} display="flex" gap={2} mt={2}>
                <Typography variant="h6">{leave.name}</Typography>
                <Typography variant="h6" color="text.secondary">{leave.code}</Typography>
              </Grid>

              <Grid item xs={2.2}>
                <RadioGroup
                  row
                  value={leave.mode}
                  onChange={e => handleLeaveChange(index, 'mode', e.target.value, 'default')}
                >
                  <FormControlLabel value="Fixed" control={<Radio />} label="Fixed" />
                  <FormControlLabel value="Calculate" control={<Radio />} label="Calculate" />
                </RadioGroup>
              </Grid>

              <Grid item xs={2.5}>
                <Stack direction="row" spacing={2}>
                  <CustomTextField
                    sx={{ width: '60%' }}
                    type="number"
                    inputProps={{ min: 0 }}
                    value={leave.maxLeaves}
                    onChange={e => handleLeaveChange(index, 'maxLeaves', e.target.value ? e.target.value.replace(/[^0-9]/g, '') : '', 'default')}
                    placeholder="0"
                  />
                  <CustomTextField
                    select
                    value={leave.per}
                    onChange={e => handleLeaveChange(index, 'per', e.target.value, 'default')}
                    sx={{ width: '110%' }}
                  >
                    <MenuItem value="per Month">Monthly</MenuItem>
                    <MenuItem value="per Year">Yearly</MenuItem>
                    <MenuItem value="per Half Year">Half Yearly</MenuItem>
                    <MenuItem value="per Quater">Quaterly</MenuItem>
                  </CustomTextField>
                </Stack>
              </Grid>

              <Grid item xs={1}>
                <CustomTextField
                  fullWidth
                  type="number"
                  inputProps={{ min: 0 }}
                  value={leave.workedDays}
                  onChange={e => handleLeaveChange(index, 'workedDays', e.target.value ? e.target.value.replace(/[^0-9]/g, '') : '', 'default')}
                  disabled={leave.mode === 'Fixed'}
                  placeholder="0"
                />
              </Grid>

              <Grid item xs={1}>
                <CustomTextField
                  fullWidth
                  type="number"
                  inputProps={{ min: 0 }}
                  value={leave.earnedDays}
                  onChange={e => handleLeaveChange(index, 'earnedDays', e.target.value ? e.target.value.replace(/[^0-9]/g, '') : '', 'default')}
                  disabled={leave.mode === 'Fixed'}
                  placeholder="0"
                />
              </Grid>

              <Grid item xs={1}>
                <Stack alignItems="center">
                  <Checkbox
                    checked={leave.cfNextMonth}
                    onChange={e => handleLeaveChange(index, 'cfNextMonth', e.target.checked, 'default')}
                  />
                </Stack>
              </Grid>

              <Grid item xs={1.8}>
                <CustomTextField
                  select
                  fullWidth
                  value={leave.nextYear}
                  onChange={e => handleLeaveChange(index, 'nextYear', e.target.value, 'default')}
                  disabled={leave.cfNextMonth === false}
                >
                  <MenuItem value="Lapse">Lapse</MenuItem>
                  <MenuItem value="Carry Forward">Carry Forward</MenuItem>
                </CustomTextField>
              </Grid>
            </Grid>
          ))}
        </Paper>
        </div>

        <div style={{ overflowX: 'auto', width: '100%' }}>
          <Paper variant="outlined" sx={{ p: 3, mt:12,  minWidth: 1150 }}>
          {/* Table Header */}
          <Grid container spacing={4} sx={{ mb: 3 }}>
            <Grid item xs={2}><Typography fontWeight={600}>Leave</Typography></Grid>
            <Grid item xs={2.2}><Typography fontWeight={600} align="center">Leave Type</Typography></Grid>
            <Grid item xs={2.5}><Typography fontWeight={600} align="center">Leaves Allotted</Typography></Grid>
            <Grid item xs={1}><Typography fontWeight={600} align="center">Days Worked</Typography></Grid>
            <Grid item xs={1}><Typography fontWeight={600} align="center">Leave Earned</Typography></Grid>
            <Grid item xs={2.8}>
              <Typography fontWeight={600} align="center" mb={2}>Balance Leaves</Typography>
              <Grid container>
                <Grid item xs={6}><Typography fontWeight={600} align="right">CF Next Month</Typography></Grid>
                <Grid item xs={6}><Typography fontWeight={600} align="center">To Next Year</Typography></Grid>
              </Grid>
            </Grid>
          </Grid>

          {/* Data Rows */}
          {formData.fetchedLeaves.map((leave, index) => (
            <Grid container spacing={4} key={leave.code} sx={{ mb: 2, pb: 2 }}>
              <Grid item xs={2} display="flex" gap={2} mt={2}>
                <Typography variant="h6">{leave.name}</Typography>
                <Typography variant="h6" color="text.secondary">{leave.code}</Typography>
              </Grid>

              <Grid item xs={2.2}>
                <RadioGroup
                  row
                  value={leave.mode}
                  onChange={e => handleLeaveChange(index, 'mode', e.target.value, 'fetched')}
                >
                  <FormControlLabel value="Fixed" control={<Radio />} label="Fixed" />
                  <FormControlLabel value="Calculate" control={<Radio />} label="Calculate" />
                </RadioGroup>
              </Grid>

              <Grid item xs={2.5}>
                <Stack direction="row" spacing={2}>
                  <CustomTextField
                    sx={{ width: '60%' }}
                    type="number"
                    inputProps={{ min: 0 }}
                    value={leave.maxLeaves}
                    onChange={e => handleLeaveChange(index, 'maxLeaves', e.target.value ? e.target.value.replace(/[^0-9]/g, '') : '', 'fetched')}
                    placeholder="0"
                  />
                  <CustomTextField
                    select
                    value={leave.per}
                    onChange={e => handleLeaveChange(index, 'per', e.target.value, 'fetched')}
                    sx={{ width: '110%' }}
                  >
                    <MenuItem value="per Month">Monthly</MenuItem>
                    <MenuItem value="per Year">Yearly</MenuItem>
                    <MenuItem value="per Half Year">Half Yearly</MenuItem>
                    <MenuItem value="per Quater">Quaterly</MenuItem>
                  </CustomTextField>
                </Stack>
              </Grid>

              <Grid item xs={1}>
                <CustomTextField
                  fullWidth
                  type="number"
                  inputProps={{ min: 0 }}
                  value={leave.workedDays}
                  onChange={e => handleLeaveChange(index, 'workedDays', e.target.value ? e.target.value.replace(/[^0-9]/g, '') : '', 'fetched')}
                  disabled={leave.mode === 'Fixed'}
                  placeholder="0"
                />
              </Grid>

              <Grid item xs={1}>
                <CustomTextField
                  fullWidth
                  type="number"
                  inputProps={{ min: 0 }}
                  value={leave.earnedDays}
                  onChange={e => handleLeaveChange(index, 'earnedDays', e.target.value ? e.target.value.replace(/[^0-9]/g, '') : '', 'fetched')}
                  disabled={leave.mode === 'Fixed'}
                  placeholder="0"
                />
              </Grid>

              <Grid item xs={1}>
                <Stack alignItems="center">
                  <Checkbox
                    checked={leave.cfNextMonth}
                    onChange={e => handleLeaveChange(index, 'cfNextMonth', e.target.checked, 'fetched')}
                  />
                </Stack>
              </Grid>

              <Grid item xs={1.8}>
                <CustomTextField
                  select
                  fullWidth
                  value={leave.nextYear}
                  onChange={e => handleLeaveChange(index, 'nextYear', e.target.value, 'fetched')}
                  disabled={leave.cfNextMonth === false}
                >
                  <MenuItem value="Lapse">Lapse</MenuItem>
                  <MenuItem value="Carry Forward">Carry Forward</MenuItem>
                </CustomTextField>
              </Grid>
            </Grid>
          ))}
        </Paper>
        </div>
      </DialogContent>

      <DialogActions sx={{ pb: 3 }}>
        <Stack direction="row" spacing={2}>
          <Button type="submit" variant="contained">Save</Button>
          <Button
            variant="outlined"
            onClick={() => router.push('/en/apps/leave-management/leave-setup')}
          >
            Cancel
          </Button>

        </Stack>
      </DialogActions>
    </form>
  )
}

export default LeaveSetupForm
