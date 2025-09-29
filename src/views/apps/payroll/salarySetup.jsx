'use client'

import { useEffect, useState } from 'react'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import Stack from '@mui/material/Stack'
import CustomTextField from '@core/components/mui/TextField'
import Autocomplete from '@mui/material/Autocomplete'
import { toast } from 'react-toastify'
import { Checkbox } from '@mui/material'

// Services
import EmployeeService from '@/services/employee/EmployeeService'
import EarningService from '@/services/payroll/earningServices'
import DeductionService from '@/services/payroll/deductionServices'
import salarySetupServices from '@/services/payroll/salarySetupServices'

const SalarySetupPage = () => {
  const [formData, setFormData] = useState({
    employee: '',
    branch: '',
    department: '',
    designation: '',
    basicSalary: '',
    earnings: [],
    deductions: [],
  })

  const [errors, setErrors] = useState({})
  const [employees, setEmployees] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [showDropdown, setShowDropdown] = useState(false)

  // Earnings + Deductions states
  const [earnings, setEarnings] = useState([])
  const [deductions, setDeductions] = useState([])

  // Fetch earnings & deductions
  useEffect(() => {
    const fetchEarningsAndDeductions = async () => {
      try {
        const earnRes = await EarningService.getAllEarnings()
        setEarnings(earnRes.data)

        const dedRes = await DeductionService.getAllDeduction()
        setDeductions(dedRes.data)
      } catch (err) {
        console.error(err)
      }
    }
    fetchEarningsAndDeductions()
  }, [])

  // Employee search
  const handleEmployeeSearch = async (value) => {
    setInputValue(value)
    if (value.length > 2) {
      try {
        const res = await EmployeeService.getEmployeeDetailsByMobile(value)
        setEmployees(res.data)
        setShowDropdown(true)
      } catch (error) {
        console.error(error)
        setEmployees([])
        setShowDropdown(false)
      }
    } else {
      setEmployees([])
      setShowDropdown(false)
    }
  }

  const handleSelectEmployee = (employee) => {
    setFormData(prev => ({
      ...prev,
      employee: employee._id,
      branch: employee.branch._id,
      department: employee.department._id,
      designation: employee.designation._id,
    }));

    setInputValue(employee.name);
    setShowDropdown(false);
  }


  // Validation
  const validateForm = () => {
    const newErrors = {}
    if (!formData.employee) newErrors.employee = 'Employee is required'
    if (!formData.branch) newErrors.branch = 'Branch is required'
    if (!formData.department) newErrors.department = 'Department is required'
    if (!formData.designation) newErrors.designation = 'Designation is required'
    if (!formData.basicSalary) newErrors.basicSalary = 'Basic Salary is required'
    else if (isNaN(Number(formData.basicSalary))) newErrors.basicSalary = 'Only numbers allowed'
    if (formData.earnings.length === 0) newErrors.earnings = 'Select at least one earning'
    if (formData.deductions.length === 0) newErrors.deductions = 'Select at least one deduction'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // 👉 Calculate totals
  const totalEarnings = formData.earnings.reduce((sum, id) => {
    const e = earnings.find(earn => earn._id === id)
    if (!e) return sum
    const isPercentage = e.earningType === 'Percentage on Basic'
    const actualValue = isPercentage
      ? (Number(formData.basicSalary) * Number(e.value)) / 100
      : Number(e.value)
    return sum + actualValue
  }, 0)

  const totalDeductions = formData.deductions.reduce((sum, id) => {
    const d = deductions.find(ded => ded._id === id)
    if (!d) return sum
    const isPercentage = d.deductionType === 'Percentage on Basic'
    const actualValue = isPercentage
      ? (Number(formData.basicSalary) * Number(d.value)) / 100
      : Number(d.value)
    return sum + actualValue
  }, 0)

  const monthlyFinalSalary =
    Number(formData.basicSalary || 0) + totalEarnings - totalDeductions

  const finalCTC = monthlyFinalSalary * 12

  const handleSubmit = async () => {
    if (validateForm()) {
      const payload = {
        ...formData,
        earnings: formData.earnings.map(id => {
          const e = earnings.find(earn => earn._id === id)
          const isPercentage = e.earningType === 'Percentage on Basic'
          return {
            earning: id,
            value: isPercentage
              ? (Number(formData.basicSalary) * Number(e.value)) / 100
              : Number(e.value)
          }
        }),
        deductions: formData.deductions.map(id => {
          const d = deductions.find(ded => ded._id === id)
          const isPercentage = d.deductionType === 'Percentage on Basic'
          return {
            deduction: id,
            value: isPercentage
              ? (Number(formData.basicSalary) * Number(d.value)) / 100
              : Number(d.value)
          }
        }),
        totalEarnings,
        totalDeductions,
        monthlyFinalSalary,
        finalCTC,
      }

      console.log('Salary Setup:', payload)
      await salarySetupServices.createSalarySetup(payload)
      toast.success('Salary setup submitted!')
    } else {
      toast.error('Please fill all required fields correctly.')
    }
  }

  return (
    <Card>
      <CardContent>
        <Typography variant='h4' sx={{ mb: 4 }}>
          Salary Setup
        </Typography>

        <Grid container spacing={8} mb={8}>
          {/* Employee */}
          <Grid size={{ xs: 12, md: 3 }} sx={{ position: 'relative' }}>
            <CustomTextField
              fullWidth
              label='Employee'
              placeholder='Search Employee'
              value={inputValue}
              onChange={(e) => handleEmployeeSearch(e.target.value)}
              error={!!errors.employee}
              helperText={errors.employee}
              onBlur={() => setShowDropdown(false)}
              onFocus={() => { if (employees.length > 0) setShowDropdown(true) }}
            />
            {showDropdown && employees.length > 0 && (
              <Paper sx={{ position: 'absolute', top: '100%', zIndex: 2, left: 0, width: '100%', maxHeight: 200, overflowY: 'auto', mt: 1 }}>
                <List dense>
                  {employees.map(emp => (
                    <ListItem
                      key={emp._id}
                      onMouseDown={() => handleSelectEmployee(emp)}
                      sx={{ cursor: 'pointer' }}
                    >
                      {emp.name} - {emp.employee_id}
                    </ListItem>
                  ))}
                </List>
              </Paper>
            )}
          </Grid>

          {/* Branch */}
          <Grid size={{ xs: 12, md: 3 }}>
            <CustomTextField
              fullWidth
              label='Branch'
              value={employees.find(emp => emp._id === formData.employee)?.branch?.name || ''}
              disabled
            />
          </Grid>

          {/* Department */}
          <Grid size={{ xs: 12, md: 3 }}>
            <CustomTextField
              fullWidth
              label='Department'
              value={employees.find(emp => emp._id === formData.employee)?.department?.name || ''}
              disabled
            />
          </Grid>

          {/* Designation */}
          <Grid size={{ xs: 12, md: 3 }}>
            <CustomTextField
              fullWidth
              label='Designation'
              value={employees.find(emp => emp._id === formData.employee)?.designation?.name || ''}
              disabled
            />
          </Grid>

          {/* Basic Salary */}
          <Grid size={{ xs: 12, md: 3 }}>
            <CustomTextField
              fullWidth
              label='Basic Salary'
              placeholder='Enter Basic Salary'
              value={formData.basicSalary}
              onChange={e => {
                const val = e.target.value.replace(/[^0-9]/g, '')
                setFormData(prev => ({ ...prev, basicSalary: val }))
              }}
              error={!!errors.basicSalary}
              helperText={errors.basicSalary}
            />
          </Grid>
        </Grid>

        <Grid container spacing={10}>
          {/* Earnings */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Autocomplete
              multiple
              disableCloseOnSelect
              limitTags={1}
              options={earnings}
              getOptionLabel={(option) => option.earningName || ''}
              value={earnings.filter(e => formData.earnings.includes(e._id))}
              onChange={(event, newValue) => {
                setFormData(prev => ({
                  ...prev,
                  earnings: newValue.map(n => n._id)
                }))
              }}
              renderOption={(props, option, { selected }) => {
                const { key, ...optionProps } = props
                return (
                  <li key={key} {...optionProps}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.earningName}
                  </li>
                )
              }}
              renderInput={(params) => (
                <CustomTextField
                  {...params}
                  label="Earnings"
                  placeholder="Search earnings"
                  error={!!errors.earnings}
                  helperText={errors.earnings}
                />
              )}
            />

            {formData.earnings.length > 0 && (
              <Stack direction="column" spacing={1} mt={2}>
                {formData.earnings.map(id => {
                  const e = earnings.find(earn => earn._id === id)
                  if (!e) return null

                  const isPercentage = e.earningType === 'Percentage on Basic'
                  const actualValue = isPercentage
                    ? (Number(formData.basicSalary) * Number(e.value)) / 100
                    : e.value

                  return (
                    <Stack key={id} direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {e.earningName}
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {isPercentage ? `${e.value}%` : e.value}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {actualValue.toFixed(2)}
                      </Typography>
                    </Stack>
                  )
                })}

                {/* Total Earnings */}
                <Stack direction="row" justifyContent="space-between" alignItems="center"
                  sx={{ borderTop: '1px solid #ccc', mt: 1, pt: 1 }}>
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>
                    Total Earnings
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>
                    {totalEarnings.toFixed(2)}
                  </Typography>
                </Stack>
              </Stack>
            )}
          </Grid>

          {/* Deductions */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Autocomplete
              multiple
              disableCloseOnSelect
              limitTags={1}
              options={deductions}
              getOptionLabel={(option) => option.deductionName || ''}
              value={deductions.filter(d => formData.deductions.includes(d._id))}
              onChange={(event, newValue) => {
                setFormData(prev => ({
                  ...prev,
                  deductions: newValue.map(n => n._id)
                }))
              }}
              renderOption={(props, option, { selected }) => {
                const { key, ...optionProps } = props
                return (
                  <li key={key} {...optionProps}>
                    <Checkbox style={{ marginRight: 8 }} checked={selected} />
                    {option.deductionName}
                  </li>
                )
              }}
              renderInput={(params) => (
                <CustomTextField
                  {...params}
                  label="Deductions"
                  placeholder="Search deductions"
                  error={!!errors.deductions}
                  helperText={errors.deductions}
                />
              )}
            />

            {formData.deductions.length > 0 && (
              <Stack direction="column" spacing={1} mt={2}>
                {formData.deductions.map(id => {
                  const d = deductions.find(ded => ded._id === id)
                  if (!d) return null

                  const isPercentage = d.deductionType === 'Percentage on Basic'
                  const actualValue = isPercentage
                    ? (Number(formData.basicSalary) * Number(d.value)) / 100
                    : d.value

                  return (
                    <Stack key={id} direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {d.deductionName}
                      </Typography>
                      <Typography variant="body1" sx={{ fontWeight: 500 }}>
                        {isPercentage ? `${d.value}%` : d.value}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {actualValue.toFixed(2)}
                      </Typography>
                    </Stack>
                  )
                })}

                {/* Total Deductions */}
                <Stack direction="row" justifyContent="space-between" alignItems="center"
                  sx={{ borderTop: '1px solid #ccc', mt: 1, pt: 1 }}>
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>
                    Total Deductions
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 700 }}>
                    {totalDeductions.toFixed(2)}
                  </Typography>
                </Stack>
              </Stack>
            )}
          </Grid>
        </Grid>

        {/* Monthly Final Salary & Final CTC */}
        <Grid container spacing={3} mt={10}>
          <Grid item xs={12}>
            <Paper sx={{ boxShadow: 'none' }}> {/* Removes Paper shadow/border */}
              <Stack direction="column" spacing={2}>
                {/* Monthly Final Salary */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Monthly Final Salary
                  </Typography>
                  <Typography variant="h6" color="primary" ml={3} sx={{ fontWeight: 700 }}>
                    {monthlyFinalSalary.toFixed(2)}
                  </Typography>
                </Stack>

                {/* Final CTC */}
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Final CTC (Yearly)
                  </Typography>
                  <Typography variant="h6" color="secondary" sx={{ fontWeight: 700 }}>
                    {finalCTC.toFixed(2)}
                  </Typography>
                </Stack>
              </Stack>
            </Paper>
          </Grid>
        </Grid>


        <Button variant='contained' sx={{ mt: 4 }} onClick={handleSubmit}>
          Submit
        </Button>
      </CardContent>
    </Card>
  )
}

export default SalarySetupPage
