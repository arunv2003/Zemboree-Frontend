'use client'

import { Grid, TextField, MenuItem } from '@mui/material'

const AttendanceFilters = () => {
  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      <Grid item xs={12} md={3}>
        <TextField fullWidth label='Department' />
      </Grid>
      <Grid item xs={12} md={3}>
        <TextField fullWidth label='Branch' />
      </Grid>
      <Grid item xs={12} md={3}>
        <TextField fullWidth label='Designation' select defaultValue=''>
          <MenuItem value=''>Select</MenuItem>
          <MenuItem value='Manager'>Manager</MenuItem>
          <MenuItem value='Staff'>Staff</MenuItem>
        </TextField>
      </Grid>
      <Grid item xs={12} md={3}>
        <TextField fullWidth label='Employee' select defaultValue=''>
          <MenuItem value=''>Select Employee...</MenuItem>
          <MenuItem value='John'>John</MenuItem>
          <MenuItem value='Jane'>Jane</MenuItem>
        </TextField>
      </Grid>
    </Grid>
  )
}

export default AttendanceFilters
