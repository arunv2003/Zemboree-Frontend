'use client'
// React Imports

import { useState } from 'react'

// MUI Imports
import Tab from '@mui/material/Tab'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'

// Component Imports
import CustomTabList from '@core/components/mui/TabList'
import { Box, Button, useMediaQuery, useTheme } from '@mui/material'
import { TabList } from '@mui/lab'
import GeneralTab from './tabs/Overview'
import { EmployeeFormProvider, useEmployeeFormContext } from '@/contexts/EmployeeFormContext'
import Timing from './tabs/Timing'
import SocialMedia from './tabs/SocialMedia'
import Overview from './tabs/Overview'
import Gallery from './tabs/Gallery'
import DonationList from './tabs/DonationList'
import Security from './tabs/Security'
// import BasicEmployeeForm from './BasicEmployeeForm'

const AddTemple = ({ handleAddView }) => {
    // States
    const [value, setValue] = useState('1')

    const handleChange = (event, newValue) => {
        setValue(newValue)
    }

    // Common styles for tabs
    const tabSx = {
        // minWidth: 160,
        // textTransform: 'none',
        // whiteSpace: 'nowrap',
        // textAlign: 'left',
        // padding: '6px 16px',
        // justifyContent: 'flex-start'
    }

    // ** Hooks
    const theme = useTheme()
    const isBelowLg = useMediaQuery(theme.breakpoints.down('lg'))

    return (
            <TabContext value={value}>
                <TabList
                    variant='scrollable'
                    scrollButtons='auto'
                    onChange={handleChange}
                    aria-label='customized tabs example'
                >
                    <Tab value='1' label='Overview' sx={tabSx} />
                    <Tab value='2' label='Timings' sx={tabSx} />
                    <Tab value='3' label='Social Media' sx={tabSx} />
                    <Tab value='4' label='Gallery' sx={tabSx} />
                    <Tab value='5' label='Donation' sx={tabSx} />
                    <Tab value='6' label='Security' sx={tabSx} />
                </TabList>
                <TabPanel value='1' sx={{ width: '100%' }}>
                    <Overview handleCancel={handleAddView} nextHandle={() => setValue('2')} />
                </TabPanel>
                <TabPanel value='2' sx={{ width: '100%' }}>
                    <Timing handleCancel={handleAddView} nextHandle={() => setValue('3')} />
                </TabPanel>
                <TabPanel value='3' sx={{ width: '100%' }}>
                    <SocialMedia handleCancel={handleAddView} nextHandle={() => setValue('4')} />
                </TabPanel>
                <TabPanel value='4' sx={{ width: '100%' }}>
                    <Gallery handleCancel={handleAddView} nextHandle={() => setValue('5')} />
                </TabPanel>
                <TabPanel value='5' sx={{ width: '100%' }}>
                    <DonationList handleCancel={handleAddView} nextHandle={() => setValue('6')} />
                </TabPanel>
                <TabPanel value='6' sx={{ width: '100%' }}>
                    <Security handleCancel={handleAddView} nextHandle={() => setValue('7')} />
                </TabPanel>
            </TabContext>

    )
}

export default AddTemple
