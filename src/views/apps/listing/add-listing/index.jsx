'use client'

// React Imports
import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabPanel from '@mui/lab/TabPanel'
import { Box, Button } from '@mui/material'

// Component Imports
import CustomTabList from '@core/components/mui/TabList'
import { useAddListingFormContext } from '@/hooks/useAddListingForm'

const AddListing = ({ tabContentList }) => {
  // Context
  const {
    validateCompany,
    validateUrl,
    validateTiming,
    validateKeywords,
    validateImages,
    validateGoogleMap,
    // add other validations as you have them
  } = useAddListingFormContext();

  // States
  const [activeTab, setActiveTab] = useState('companyDetail')

  // Tab Order
  const tabOrder = [
    'companyDetail',
    'personalizedUrl',
    // 'locationInfo',
    'timingPayment',
    'keywords',
    'images',
    'googleMap',
    'socialLinks',
    // 'security'
  ]

  // Validation dispatcher
  const validateCurrentTab = () => {
    switch (activeTab) {
      case 'companyDetail':
        return validateCompany();
      case 'personalizedUrl':
        return validateUrl();
      case 'timingPayment':
        return validateTiming();
      case 'keywords':
        return validateKeywords();
      case 'images':
        return validateImages();
      case 'googleMap':
        return validateGoogleMap();
      // add more cases as needed
      default:
        return true;
    }
  };

  // Handle tab change via clicks
  const handleChange = (event, value) => {
    if (!validateCurrentTab()) {
      return;
    }
    setActiveTab(value);
  };

  // Handle Next button click
  const handleNext = () => {
    if (!validateCurrentTab()) {
      return;
    }

    const currentIndex = tabOrder.indexOf(activeTab);
    if (currentIndex < tabOrder.length - 1) {
      const nextTab = tabOrder[currentIndex + 1];
      setActiveTab(nextTab);
    }
  };

  const isLastTab = tabOrder.indexOf(activeTab) === tabOrder.length - 1;

  return (
    <TabContext value={activeTab}>
      <Grid container spacing={6}>
        <Grid size={{ xs: 12 }}>
          <CustomTabList onChange={handleChange} variant='scrollable' pill='true'>
            <Tab label='Company Detail' icon={<i className='tabler-users' />} iconPosition='start' value='companyDetail' />
            <Tab label='Personalized Url' icon={<i className='tabler-link' />} iconPosition='start' value='personalizedUrl' />
            {/* <Tab label='Location Info' icon={<i className='tabler-current-location' />} iconPosition='start' value='locationInfo' /> */}
            <Tab label='Timing & Payment' icon={<i className='tabler-building-bank' />} iconPosition='start' value='timingPayment' />
            <Tab label='Keywords' icon={<i className='tabler-building-bank' />} iconPosition='start' value='keywords' />
            <Tab label='Images' icon={<i className='tabler-photo' />} iconPosition='start' value='images' />
            <Tab label='Google Map' icon={<i className='tabler-gps' />} iconPosition='start' value='googleMap' />
            <Tab label='Social Links' icon={<i className='tabler-share' />} iconPosition='start' value='socialLinks' />
          </CustomTabList>
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TabPanel value={activeTab} className='p-0'>
            {tabContentList[activeTab]}
          </TabPanel>
        </Grid>
        <Grid >
          <Box display="flex" justifyContent="flex-end" mt={2}>
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={isLastTab}
            >
              Save & Next
            </Button>
          </Box>
        </Grid>
      </Grid>
    </TabContext>
  )
}

export default AddListing
