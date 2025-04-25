'use client'

// React + MUI imports
import { useState } from 'react'
import Tab from '@mui/material/Tab'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import Grid from '@mui/material/Grid2'

import Meeting from './Meeting' // Adjust the path if needed
import Call from './Call' // Adjust the path if needed

const FollowUpsTab = () => {
  const [subTab, setSubTab] = useState('meeting')

  const handleChange = (event, newValue) => {
    setSubTab(newValue)
  }

  return (
    <TabContext value={subTab}>
      <Grid container spacing={6}>
        <Grid size={{ xs: 12 }}>
          <TabList onChange={handleChange} aria-label="Follow Ups Sub Tabs" variant="scrollable">
            <Tab label='Meeting' icon={<i className='tabler-calendar' />} iconPosition='start' value="meeting" />
            <Tab label="Call" icon={<i className='tabler-phone' />} iconPosition='start' value="call" />
          </TabList>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TabPanel value="meeting">
            <Meeting />
          </TabPanel>
          <TabPanel value="call">
            <Call />
          </TabPanel>
        </Grid>
      </Grid>
    </TabContext>
  )
}

export default FollowUpsTab
