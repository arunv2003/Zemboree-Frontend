'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import {
    Button,
    Grid,
    DialogContent,
    DialogActions,
    Typography,
    MenuItem
} from '@mui/material'


import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'

// Form Imports
import { useForm, Controller, useWatch } from 'react-hook-form'

// Services
import LeaveMagmentService from '@/services/leave-management/ApplyForLeave'
import EmployeeService from '@/services/employee/EmployeeService'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

// Toast
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'
import leaveManegmentService from '@/services/leave-management/ApplyForLeave'
import manageHolidaysServices from '@/services/leave-management/manageHolidays'


const AddHolidayForm = ({ setModalOpen, holidayData, getAllHolidays }) => {
    const [leaveType, setLeaveType] = useState([])
    const [employees, setEmployees] = useState([])
    const [inputValue, setInputValue] = useState('')
    const [showDropdown, setShowDropdown] = useState(false)




    const [usedLeave, setUsedLeave] = useState();


    const {
        control,
        reset,
        handleSubmit,
        setValue,
        watch,
        formState: { errors }
    } = useForm({
        defaultValues: {
            holidayName: "",
            startDate: null,
            endDate: null,
            status: "ACTIVE",
        }
    });


    const status = watch('status')

    const startDate = useWatch({ control, name: 'startDate' })
    const endDate = useWatch({ control, name: 'endDate' })
    const totalLeave = watch('totalLeave')

    const selectedEmployee = useWatch({ control, name: 'employee' });
    const selectedLeaveType = useWatch({ control, name: 'leaveType' });


    // Autofill details 
      useEffect(() => {
      if (holidayData) {
        reset({
          holidayName: holidayData?.holidayName,
          startDate: holidayData?.startDate
            ? dayjs(holidayData?.startDate).format("YYYY-MM-DD")
            : '',
          endDate: holidayData?.endDate
            ? dayjs(holidayData?.endDate).format("YYYY-MM-DD")
            : '',
          status: holidayData?.status,
        })

        
      }
    }, [holidayData, reset])


    const getLeaveTypes = async () => {
        // try {
        //   const res = await LeaveType.getLeaveType()
        //   setLeaveType(res.data)
        // } catch (error) {
        //   console.error('Failed to fetch leave types:', error)
        //   toast.error('Failed to load leave types.')
        // }
    }


    const handleEmployeeSearch = async (value) => {
        // setInputValue(value)
        // if (value.length > 2) {
        //   try {
        //     const res = await EmployeeService.getEmployeeDetailsByMobile(value)
        //     setEmployees(res.data)
        //     setShowDropdown(true)
        //   } catch (error) {
        //     console.error('Failed to fetch employee data:', error)
        //     setEmployees([])
        //     setShowDropdown(false)
        //   }
        // } else {
        //   setEmployees([])
        //   setShowDropdown(false)
        // }
    }

    const getLeftLeave = async (employeeId, leaveTypeId) => {
        // if (!employeeId || !leaveTypeId) return;

        // try {
        //   const res = await leaveManegmentService.getLeftLeave(employeeId, leaveTypeId);
        //   setUsedLeave(res.data);
        // } catch (err) {
        //   console.error('Failed to fetch leave info:', err);
        //   setUsedLeave(null);
        // }
    }



    //   useEffect(() => {
    //     if (selectedEmployee && selectedLeaveType) {
    //       getLeftLeave(selectedEmployee, selectedLeaveType);
    //     }
    //   }, [selectedEmployee, selectedLeaveType]);




    //   const handleSelectEmployee = (employee) => {
    //     setValue('employee', employee._id)
    //     setInputValue(employee.name)
    //     setShowDropdown(false)
    //     getLeftLeave(employee._id)
    //   }

    //   useEffect(() => {
    //     getLeaveTypes()
    //   }, [])

    //   useEffect(() => {
    //     if (startDate && endDate) {
    //       const diff = dayjs(endDate).diff(dayjs(startDate), 'day') + 1
    //       const total = diff > 0 ? diff : 0
    //       setValue('totalLeave', total)
    //     } else {
    //       setValue('totalLeave', 0)
    //     }
    //   }, [startDate, endDate, setValue])

    const onSubmit = async (data) => {
        console.log(data)
        const formData = {
            holidayName: data.holidayName,
            startDate: data.startDate ? dayjs(data.startDate).format("YYYY-MM-DD") : null,
            endDate: data.endDate ? dayjs(data.endDate).format("YYYY-MM-DD") : null,
            status: data.status,
        }

        try {
            if (holidayData?._id) {
                const id = holidayData._id
                const result = await manageHolidaysServices.updateHoliday(id, formData)
                toast.success(result.message)
            } else {
                const result = await manageHolidaysServices.createHolidays(formData)
                toast.success(result.message)
            }

            getAllHolidays()
            reset()
            setModalOpen(false)
        } catch (error) {
            toast.error('Something went wrong.')
        }
    }



    const leftleave = usedLeave?.leaveType?.allowLeave
        ? usedLeave.leaveType.allowLeave - usedLeave.totalLeave
        : 0;



    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Typography variant="h4" className="mb-4" gutterBottom>
                    {/* {EditSelectedLeaveType?.employee?._id ? "Edit Leave" : "Apply Leave"} */}
                </Typography>
                <DialogContent>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <Controller
                                name='holidayName'
                                control={control}
                                rules={{ required: true }}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        fullWidth
                                        label='Holiday Name'
                                        placeholder='Holiday name'
                                        error={!!errors.holidayName}
                                        helperText={errors.holidayName && 'This field is required.'}
                                    />
                                )}
                            />
                        </Grid>



                        {/* <Grid item xs={12}>
                            {usedLeave && usedLeave.leaveType ? (
                                <Typography className='text-left' sx={{ whiteSpace: 'pre' }}>
                                    {`${usedLeave.leaveType.allowLeave} (Total Leaves)  -  ${usedLeave.totalLeave} (Used Leave)  =  ${leftleave} (Left Leaves)`}
                                </Typography>


                            ) : null}


                        </Grid> */}

                        {/* Start Date */}
                        <Grid item xs={12} sm={6}>
                            <Controller
                                name="startDate"
                                control={control}
                                rules={{ required: 'Start Date is required' }}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        type="date"
                                        fullWidth
                                        label="Start Date"
                                        InputLabelProps={{ shrink: true }}
                                        error={!!errors.startDate}
                                        helperText={errors.startDate?.message}
                                    />
                                )}
                            />
                        </Grid>




                        {/* End Date */}
                        <Grid item xs={12} sm={6}>
                            <Controller
                                name="endDate"
                                control={control}
                                rules={{ required: 'End Date is required' }}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        type="date"
                                        fullWidth
                                        label="End Date"
                                        InputLabelProps={{ shrink: true }}
                                        error={!!errors.endDate}
                                        helperText={errors.endDate?.message}
                                    />
                                )}
                            />
                        </Grid>

                        <Grid item xs={12} sm={5}>
                            <Controller
                                name="status"
                                control={control}
                                rules={{ required: true }}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        select
                                        fullWidth
                                        label="Status"
                                        error={!!errors.status}
                                        helperText={errors.status && 'This field is required.'}
                                        InputProps={{
                                            sx: { textAlign: 'left' },
                                        }}
                                    >
                                        <MenuItem value="" disabled>Select Status</MenuItem>
                                        <MenuItem value="ACTIVE">ACTIVE</MenuItem>
                                        <MenuItem value="INACTIVE">INACTIVE</MenuItem>
                                    </CustomTextField>
                                )}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions>
                    <Button type='submit' variant='contained'>
                        Save
                    </Button>
                    <Button onClick={() => setModalOpen(false)} variant='outlined'>
                        Cancel
                    </Button>
                </DialogActions>
            </form>
        </LocalizationProvider>
    )
}

export default AddHolidayForm
