'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'

// Component Imports
import CustomTabList from '@core/components/mui/TabList'


const EditListing = ({ tabContentList }) => {
  // States
  const [activeTab, setActiveTab] = useState('companyDetail')
  const [followUpSubTab, setFollowUpSubTab] = useState('meeting')

  const handleChange = (event, value) => {
    setActiveTab(value)
  }

  const handleFollowUpChange = (event, value) => {
    setFollowUpSubTab(value)
  }


  return (
    <TabContext value={activeTab}>
      <Grid container spacing={6}>
        <Grid size={{ xs: 12 }}>
          <CustomTabList onChange={handleChange} variant='scrollable' pill='true'>
            <Tab
              label='Company Detail'
              icon={<i className='tabler-users' />}
              iconPosition='start'
              value='companyDetail'
            />
            <Tab
              label='Personalized Url'
              icon={<i className='tabler-link' />}
              iconPosition='start'
              value='personalizedUrl'
            />
            {/* <Tab
              label='Location Info'
              icon={<i className='tabler-current-location' />}
              iconPosition='start'
              value='locationInfo'
            /> */}
            <Tab
              label='Review And Rating'
              icon={<i className='tabler-star' />}
              iconPosition='start'
              value='reviewRating'
            />
            <Tab
              label='Followed'
              icon={<i className='tabler-bookmark' />}
              iconPosition='start'
              value='following'
            />
            <Tab
              label='Timing & Payment'
              icon={<i className='tabler-building-bank' />}
              iconPosition='start'
              value='timingPayment'
            />
            <Tab label='Keywords' icon={<i className='tabler-tags' />} iconPosition='start' value='keywords' />
            <Tab label='Images' icon={<i className='tabler-photo' />} iconPosition='start' value='images' />
            <Tab label='Google Map' icon={<i className='tabler-gps' />} iconPosition='start' value='googleMap' />
            <Tab label='Social Links' icon={<i className='tabler-world' />} iconPosition='start' value='socialLinks' />
            <Tab label='Follow Ups' icon={<i className='tabler-share' />} iconPosition='start' value='followUps' />
            <Tab label='Enquiries' icon={<i className='tabler-message-circle' />} iconPosition='start' value='enquiries' />
            <Tab label='Security' icon={<i className='tabler-info-circle' />} iconPosition='start' value='security' />
          </CustomTabList>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TabPanel value={activeTab} className='p-0'>
            {tabContentList[activeTab]}
          </TabPanel>
        </Grid>
      </Grid>
    </TabContext>
  )
}

export default EditListing
