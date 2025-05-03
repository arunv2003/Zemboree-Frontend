'use client'
// React Imports

import { useState } from 'react'

// MUI Imports
import Tab from '@mui/material/Tab'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'

// Component Imports
import CustomTabList from '@core/components/mui/TabList'
import { useMediaQuery, useTheme } from '@mui/material'
import BranchTab from './tabs/Branch'
import DesignationTab from './tabs/Destination'
import DepartmentTab from './tabs/Department'
import DocumentTypeTab from './tabs/DocumentType'

const EmployeeMaster = () => {
  // States
  const [value, setValue] = useState('1')

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  // Common styles for tabs
  const tabSx = {
    minWidth: 160,
    textTransform: 'none',
    whiteSpace: 'nowrap',
    textAlign: 'left',
    padding: '6px 16px',
    justifyContent: 'flex-start'
  }

  // ** Hooks
  const theme = useTheme()
  const isBelowLg = useMediaQuery(theme.breakpoints.down('lg'))

  return (
    <TabContext value={value}>
      <div className={isBelowLg ? '' : 'flex'}>
        <CustomTabList
          pill='true'
          orientation={isBelowLg ? 'horizontal' : 'vertical'}
          variant='scrollable'
          scrollButtons='auto'
          onChange={handleChange}
          aria-label='customized tabs example'
        // sx={{ borderBottom: isBelowLg ? 1 : 0, borderRight: isBelowLg ? 0 : 1, borderColor: 'divider' }}
        >
          <Tab value='1' label='Branch' sx={tabSx} />
          <Tab value='2' label='Designation' sx={tabSx} />
          <Tab value='3' label='Department' sx={tabSx} />
          <Tab value='4' label='Document Type' sx={tabSx} />
        </CustomTabList>
        <TabPanel value='1' sx={{ width: '100%' }}>
          <BranchTab />
        </TabPanel>
        <TabPanel value='2' sx={{ width: '100%' }}>
          <DesignationTab />
        </TabPanel>
        <TabPanel value='3' sx={{ width: '100%' }}>
          <DepartmentTab />
        </TabPanel>
        <TabPanel value='4' sx={{ width: '100%' }}>
          <DocumentTypeTab />
        </TabPanel>
      </div>
    </TabContext>
  )
}

export default EmployeeMaster
