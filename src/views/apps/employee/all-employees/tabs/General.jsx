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
import BasicEmployeeForm from './sections/BasicEmployeeForm'
import SecurityForm from './sections/SecurityForm'
import DocumentTypeForm from './sections/DocumentTypeForm'
import { useEmployeeFormContext } from '@/contexts/EmployeeFormContext'
import BankFormData from './sections/BankFormData'

const GeneralTab = ({ handleAddView }) => {
    // States
    const [value, setValue] = useState('1')

    const handleChange = (event, newValue) => {
        setValue(newValue)
    }
    const { handleSubmit, isEditMode} = useEmployeeFormContext();

    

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
        <Box sx={{ p: 4 }}>

            <TabContext value={value}>
                <div className={isBelowLg ? '' : 'flex'}>
                    <CustomTabList
                        pill='true'
                        orientation={isBelowLg ? 'horizontal' : 'vertical'}
                        variant='scrollable'
                        scrollButtons='auto'
                        onChange={handleChange}
                        aria-label='customized tabs example'
                        sx={{ borderBottom: isBelowLg ? 1 : 0, borderRight: isBelowLg ? 0 : 1, borderColor: 'divider' }}
                    >
                        <Tab value='1' label='Basic' sx={tabSx} />
                        <Tab value='2' label='Security Details' sx={tabSx} />
                        <Tab value='3' label='Document' sx={tabSx} />
                        <Tab value='4' label='Bank Account' sx={tabSx} />
                    </CustomTabList>
                    <TabPanel value='1' sx={{ width: '100%' }}>
                        <BasicEmployeeForm handleCancel={handleAddView} nextHandle={() => setValue('2')} />
                    </TabPanel>
                    <TabPanel value='2' sx={{ width: '100%' }}>
                        <SecurityForm handleCancel={handleAddView} nextHandle={() => setValue('3')} />
                    </TabPanel>
                    <TabPanel value='3' sx={{ width: '100%' }}>
                        <DocumentTypeForm handleCancel={handleAddView} nextHandle={() => setValue('4')} />
                    </TabPanel>
                    <TabPanel value='4' sx={{ width: '100%' }}>
                        <BankFormData handleCancel={handleAddView} nextHandle={() => setValue('5')} />
                    </TabPanel>
                </div>
                {value == '4' &&<Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }}>
                    <Button className='flex justify-end' variant="contained" color="primary" onClick={handleSubmit} sx={{ mt: 5 }} >{isEditMode ? 'Update Employee' : 'Create Employee'}</Button>
                </Box>}
            </TabContext>
        </Box>
    )
}

export default GeneralTab
