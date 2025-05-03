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
import { Box, Button } from '@mui/material'

const AddListing = ({ tabContentList }) => {
  // States
  const [activeTab, setActiveTab] = useState('companyDetail')

  const tabOrder = [
    'companyDetail',
    'personalizedUrl',
    'locationInfo',
    'timingPayment',
    'keywords',
    'images',
    'googleMap',
    'socialLinks',
    'security'
  ]

  const handleNext = () => {
    const currentIndex = tabOrder.indexOf(activeTab)
    if (currentIndex < tabOrder.length - 1) {
      setActiveTab(tabOrder[currentIndex + 1])
    }
  }

  const handlePrev = () => {
    const currentIndex = tabOrder.indexOf(activeTab)
    if (currentIndex > 0) {
      setActiveTab(tabOrder[currentIndex - 1])
    }
  }

  const isFirstTab = activeTab === tabOrder[0]
  const isLastTab = activeTab === tabOrder[tabOrder.length - 1]

  const handleChange = (event, value) => {
    setActiveTab(value)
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
            <Tab
              label='Location Info'
              icon={<i className='tabler-current-location' />}
              iconPosition='start'
              value='locationInfo'
            />
            <Tab
              label='Timing & Payment'
              icon={<i className='tabler-building-bank' />}
              iconPosition='start'
              value='timingPayment'
            />
            <Tab label='Keywords' icon={<i className='tabler-building-bank' />} iconPosition='start' value='keywords' />
            <Tab label='Images' icon={<i className='tabler-photo' />} iconPosition='start' value='images' />
            <Tab label='Google Map' icon={<i className='tabler-gps' />} iconPosition='start' value='googleMap' />
            <Tab label='Social Links' icon={<i className='tabler-share' />} iconPosition='start' value='socialLinks' />
            <Tab label='Security' icon={<i className='tabler-info-circle' />} iconPosition='start' value='security' />
          </CustomTabList>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TabPanel value={activeTab} className='p-0'>
            {tabContentList[activeTab]}
          </TabPanel>
        </Grid>
        {/* <Grid item xs={12}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              variant='contained'
              color='secondary'
              onClick={handlePrev}
              disabled={isFirstTab}
              sx={{ minWidth: 120 }}
            >
              Previous
            </Button>
            <Button
              variant='contained'
              onClick={handleNext}
              sx={{ minWidth: 120 }}
            >
              {isLastTab ? 'Submit' : 'Next'}
            </Button>
          </Box>
        </Grid> */}
      </Grid>
    </TabContext>
  )
}

export default AddListing
