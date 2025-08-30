'use client'

import React, { useEffect, useState } from 'react'
import { Grid, TextField, MenuItem } from '@mui/material'
import BranchService from '@/services/employee/Master/BranchService'
import DepartmentService from '@/services/employee/Master/DepartmentService'
import DesignationService from '@/services/employee/Master/DesignationService'
import EmployeeService from '@/services/employee/EmployeeService'

const AttendanceFilters = () => {
  const [branchList, setBranchList] = useState([])
  const [departmentList, setDepartmentList] = useState([])
  const [designationList, setDesignationList] = useState([])
  const [employeeList, setEmployeeList] = useState([])
  const [form, setForm] = useState({
    branch: '',
    department: '',
    designation: '',
    employee: ''
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    BranchService.get().then(res => Array.isArray(res?.data) && setBranchList(res.data))
    DepartmentService.get().then(res => Array.isArray(res?.data) && setDepartmentList(res.data))
    DesignationService.get().then(res => Array.isArray(res?.data) && setDesignationList(res.data))
  }, [])

  const handleChange = async e => {
    const { name, value } = e.target
    const updatedForm = { ...form, [name]: value }
    setForm(updatedForm)

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }

    // Fetch employees when all three filters are selected
    if (updatedForm.branch && updatedForm.department && updatedForm.designation) {
      try {
        const query = {
          branch: updatedForm.branch,
          department: updatedForm.department,
          designation: updatedForm.designation
        }
        const res = await EmployeeService.getSearchEmployee(query)
        setEmployeeList(res?.data || [])
      } catch (err) {
        console.error('Failed to fetch employees', err)
      }
    } else {
      setEmployeeList([])
    }
  }

  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      <Grid item xs={12} md={3}>
        <TextField
          select
          fullWidth
          label='Department'
          name='department'
          value={form.department}
          onChange={handleChange}
        >
          <MenuItem value=''>Select Department</MenuItem>
          {departmentList.map(dep => (
            <MenuItem key={dep._id} value={dep._id}>
              {dep.name}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12} md={3}>
        <TextField
          select
          fullWidth
          label='Branch'
          name='branch'
          value={form.branch}
          onChange={handleChange}
        >
          <MenuItem value=''>Select Branch</MenuItem>
          {branchList.map(branch => (
            <MenuItem key={branch._id} value={branch._id}>
              {branch.name}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12} md={3}>
        <TextField
          select
          fullWidth
          label='Designation'
          name='designation'
          value={form.designation}
          onChange={handleChange}
        >
          <MenuItem value=''>Select Designation</MenuItem>
          {designationList.map(des => (
            <MenuItem key={des._id} value={des._id}>
              {des.name}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12} md={3}>
        <TextField
          select
          fullWidth
          label='Employee'
          name='employee'
          value={form.employee}
          onChange={handleChange}
          disabled={employeeList.length === 0}
        >
          <MenuItem value=''>Select Employee</MenuItem>
          {employeeList.map(emp => (
            <MenuItem key={emp._id} value={emp._id}>
              {emp.name} ({emp.employee_id})
            </MenuItem>
          ))}
        </TextField>
      </Grid>
    </Grid>
  )
}

export default AttendanceFilters
