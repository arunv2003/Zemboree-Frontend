'use client'

import { useEffect, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { Button, Grid, TextField, Paper, List, ListItem, Typography } from '@mui/material'
import { toast } from 'react-toastify'
import dayjs from 'dayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import EmployeeService from '@/services/employee/EmployeeService'
import CustomTextField from '@/@core/components/mui/TextField'
import generateSalaryServices from '@/services/payroll/generateSalaryService'

const GenerateSalaryForm = ({ setModalOpen, getAllGenerateSalary }) => {
  const [employeeOptions, setEmployeeOptions] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)
  const [selectedDate, setSelectedDate] = useState(dayjs())

  const { control, reset, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      employee: '',
      monthYear: dayjs()
    }
  })

  // Autofill if editing
  // useEffect(() => {
  //   if (generateSalaryData) {
  //     reset({
  //       employee: generateSalaryData.employee?._id || '',
  //       monthYear: generateSalaryData.monthYear ? dayjs(generateSalaryData.monthYear) : dayjs()
  //     })
  //     setInputValue(generateSalaryData.employee?.name || '')
  //     setSelectedDate(generateSalaryData.monthYear ? dayjs(generateSalaryData.monthYear) : dayjs())
  //   }
  // }, [generateSalaryData, reset])

  const fetchEmployees = async (search) => {
    if (search.length > 1) {
      try {
        const res = await EmployeeService.getEmployeeDetailsByMobile(search)
        setEmployeeOptions(res.data)
        setShowDropdown(true)
      } catch (error) {
        console.error('Failed to fetch employees:', error)
        setEmployeeOptions([])
        setShowDropdown(false)
      }
    } else {
      setEmployeeOptions([])
      setShowDropdown(false)
    }
  }

  const handleEmployeeSearch = (value) => {
    setInputValue(value)
    fetchEmployees(value)
    setValue('employee', '') // reset selected employee
  }

  const handleSelectEmployee = (employee) => {
    setValue('employee', employee._id)
    setInputValue(employee.name)
    setShowDropdown(false)
  }

  const onSubmit = async (data) => {
    if (!data.employee) {
      toast.error('Employee is required')
      return
    }

    const payload = {
      employee: data.employee,
      month: selectedDate.month() + 1,
      year: selectedDate.year()
    }

    await generateSalaryServices.generateSalary(payload)

    // Call your API service here
    getAllGenerateSalary()
    reset()
    setInputValue('')
    setModalOpen(false)
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <Typography variant="h4" gutterBottom>
          Generate Salary
        </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={8}>
          {/* Employee Input */}
          <Grid item xs={6} sx={{ position: 'relative' }}>
            <Controller
              name="employee"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  placeholder="Employee Name"
                  error={!!errors.employee}
                  helperText={errors.employee && 'This field is required.'}
                  value={inputValue}
                  onChange={(e) => handleEmployeeSearch(e.target.value)}
                  onBlur={() => setTimeout(() => setShowDropdown(false), 100)}
                  onFocus={() => {
                    if (employeeOptions.length > 0) setShowDropdown(true)
                  }}
                />
              )}
            />

            {showDropdown && employeeOptions.length > 0 && (
              <Paper
                elevation={4}
                sx={{
                  position: 'absolute',
                  top: '100%',
                  zIndex: 2,
                  left: 0,
                  width: '100%',
                  maxHeight: 200,
                  overflowY: 'auto',
                  mt: 1,
                  borderRadius: 1,
                }}
              >
                <List id="employee-listbox" dense role="listbox">
                  {employeeOptions.map((employee) => (
                    <ListItem
                      key={employee._id}
                      role="option"
                      onMouseDown={() => handleSelectEmployee(employee)}
                    >
                      <span className='text-sm cursor-pointer'>{employee.name}</span>
                      <span className='text-sm cursor-pointer'>{employee.employee_id}</span>
                    </ListItem>
                  ))}
                </List>
              </Paper>
            )}
          </Grid>

          {/* Month-Year Picker */}
          <Grid item xs={6}>
            <Controller
              name="monthYear"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <DatePicker
                  views={['month', 'year']}
                  value={selectedDate}
                  onChange={(newValue) => {
                    setSelectedDate(newValue)
                    field.onChange(newValue)
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      error={!!errors.monthYear}
                      helperText={errors.monthYear && 'Month & Year is required'}
                    />
                  )}
                />
              )}
            />
          </Grid>
        </Grid>

        <Grid container spacing={2} justifyContent="flex-end" marginTop={2}>
          <Grid item>
            <Button type="submit" variant="contained">
              Generate
            </Button>
          </Grid>
          <Grid item>
            <Button variant="outlined" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
          </Grid>
        </Grid>
      </form>
    </LocalizationProvider>
  )
}

export default GenerateSalaryForm
