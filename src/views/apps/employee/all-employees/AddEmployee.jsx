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
import GeneralTab from './tabs/General'
import { EmployeeFormProvider, useEmployeeFormContext } from '@/contexts/EmployeeFormContext'
// import BasicEmployeeForm from './BasicEmployeeForm'

const AddEmployee = ({ handleAddView }) => {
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
        <EmployeeFormProvider onSuccess={handleAddView} >
            <TabContext value={value}>
                {/* <div className={isBelowLg ? '' : 'flex'}> */}
                <TabList
                    //   pill='true'
                    //   orientation={isBelowLg ? 'horizontal' : 'vertical'}
                    variant='scrollable'
                    scrollButtons='auto'
                    onChange={handleChange}
                    aria-label='customized tabs example'
                // sx={{ borderBottom: isBelowLg ? 1 : 0, borderRight: isBelowLg ? 0 : 1, borderColor: 'divider' }}
                >
                    <Tab value='1' label='General' sx={tabSx} />
                    <Tab value='2' label='Profile' sx={tabSx} />
                    <Tab value='3' label='Set Salary' sx={tabSx} />
                    <Tab value='4' label='Leave' sx={tabSx} />
                    <Tab value='5' label='Core HR' sx={tabSx} />
                    <Tab value='6' label='Pay Slip' sx={tabSx} />
                    <Tab value='7' label='Remaining Leave' sx={tabSx} />
                </TabList>
                <TabPanel value='1' sx={{ width: '100%' }}>
                    <GeneralTab handleAddView={handleAddView} />
                </TabPanel>
                <TabPanel value='2' sx={{ width: '100%' }}>
                    <h1>tab 1</h1>
                </TabPanel>
                <TabPanel value='3' sx={{ width: '100%' }}>
                    <h1>tab 2</h1>
                </TabPanel>
                <TabPanel value='4' sx={{ width: '100%' }}>
                    <h1>tab 3</h1>
                </TabPanel>
                <TabPanel value='5' sx={{ width: '100%' }}>
                    <h1>tab 4</h1>
                </TabPanel>
                <TabPanel value='6' sx={{ width: '100%' }}>
                    <h1>tab 5</h1>
                </TabPanel>
                <TabPanel value='7' sx={{ width: '100%' }}>
                    <h1>tab 6</h1>
                </TabPanel>
                {/* </div> */}
            </TabContext>
        </EmployeeFormProvider>

    )
}

export default AddEmployee
