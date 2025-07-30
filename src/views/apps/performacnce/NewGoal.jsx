'use client'

import React, { useEffect, useState } from 'react'
import {
  Box,
  Grid,
  Card,
  Button,
  TextField,
  MenuItem,
  Typography,
  InputLabel,
  FormControl,
  Select,
  Checkbox,
  List,
  ListItem,
  ListItemText
} from '@mui/material'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Placeholder from '@tiptap/extension-placeholder'
import BranchService from '@/services/employee/Master/BranchService'
import DepartmentService from '@/services/employee/Master/DepartmentService'
import DesignationService from '@/services/employee/Master/DesignationService'
import EmployeeService from '@/services/employee/EmployeeService'
import goalService from '@/services/performance/goal'
import { useRouter } from 'next/navigation'

const goalTypes = [
  'ENROLL_FRESH_BUSINESS',
  'UPDATE_EXISTING_BUSINESS',
  'CONVERT_FREE_BUSINESS_TO_PAID',
  'PAID_BANNER_LISTING',
  'ENROLL_FRESH_TEMPLE',
  'ENROLL_FRESH_MOSQUE',
  'ENROLL_FRESH_GURUDWARA'
]

const goalModels = ['Paid', 'Unpaid']

const NewGoal = () => {
  const router = useRouter()

  const [form, setForm] = useState({
    subject: '',
    goalModel: '',
    goalType: '',
    targetGoalValue: '',
    startDate: '',
    endDate: '',
    branch: '',
    department: '',
    designation: '',
    points: '',
    inactiveAmount: ''
  })

  const [branchList, setBranchList] = useState([])
  const [departmentList, setDepartmentList] = useState([])
  const [designationList, setDesignationList] = useState([])
  const [description, setDescription] = useState('')
  const [employeeList, setEmployeeList] = useState([])
  const [selectedEmployees, setSelectedEmployees] = useState([])
  const [selectAll, setSelectAll] = useState(false)
  const [loading, setLoading] = useState(false)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Placeholder.configure({ placeholder: 'Write your goal description here...' })
    ],
    content: '',
    onUpdate: ({ editor }) => setDescription(editor.getHTML())
  })

  useEffect(() => {
    BranchService.get().then(res => {
      if (Array.isArray(res?.data)) setBranchList(res.data)
    })
    DepartmentService.get().then(res => {
      if (Array.isArray(res?.data)) setDepartmentList(res.data)
    })
    DesignationService.get().then(res => {
      if (Array.isArray(res?.data)) setDesignationList(res.data)
    })
  }, [])

  const handleChange = async e => {
    const { name, value } = e.target
    const updatedForm = { ...form, [name]: value }
    setForm(updatedForm)

    if (
      (name === 'branch' || name === 'department' || name === 'designation') &&
      updatedForm.branch &&
      updatedForm.department &&
      updatedForm.designation
    ) {
      try {
        const query = {
          branch: updatedForm.branch,
          department: updatedForm.department,
          designation: updatedForm.designation
        }
        const res = await EmployeeService.getSearchEmployee(query)
        const employees = res?.data || []
        setEmployeeList(employees)
        setSelectedEmployees([])
        setSelectAll(false)
      } catch (err) {
        console.error('Failed to fetch employees', err)
      }
    }
  }

  const handleToggleEmployee = empId => {
    let updated = []
    if (selectedEmployees.includes(empId)) {
      updated = selectedEmployees.filter(id => id !== empId)
    } else {
      updated = [...selectedEmployees, empId]
    }
    setSelectedEmployees(updated)
    
    // Only update selectAll state if ALL employees are selected, regardless of count
    // This prevents auto-checking "Select All" unless truly all employees are selected
    setSelectAll(updated.length === employeeList.length && updated.length > 0)
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedEmployees([])
      setSelectAll(false)
    } else {
      const allIds = employeeList.map(emp => emp._id)
      setSelectedEmployees(allIds)
      setSelectAll(true)
    }
  }

  const handleSubmit = async () => {
    try {
      setLoading(true)
      const targetGoalValueArray = form.targetGoalValue ? [Number(form.targetGoalValue)] : []

      const payload = {
        subject: form.subject,
        goalModel: form.goalModel,
        goalType: form.goalType,
        targetGoalValue: targetGoalValueArray,
        startDate: form.startDate,
        endDate: form.endDate,
        description,
        branch: form.branch,
        department: form.department,
        designation: form.designation,
        assignedEmployees: selectedEmployees,
        inactiveAmount: form.inactiveAmount,
        points: form.points
      }

      await goalService.createGoal(payload)
      router.push('/en/apps/goal/manage-goal')
    } catch (error) {
      console.error('Error submitting goal', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card sx={{ p: 4, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Typography variant='h4' gutterBottom>
        New Goal
      </Typography>

      <Grid container spacing={4} sx={{ flexGrow: 1 }}>
        {/* LEFT */}
        <Grid item xs={12} md={6}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField fullWidth label='Subject' name='subject' value={form.subject} onChange={handleChange} required />
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Goal Model</InputLabel>
                <Select name='goalModel' value={form.goalModel} onChange={handleChange} label='Goal Model'>
                  {goalModels.map(model => (
                    <MenuItem key={model} value={model}>
                      {model}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Incentive (Amount)'
                name='inactiveAmount'
                value={form.inactiveAmount}
                onChange={handleChange}
                disabled={form.goalModel !== 'Paid'}
              />
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Goal Type</InputLabel>
                <Select name='goalType' value={form.goalType} onChange={handleChange} label='Goal Type'>
                  {goalTypes.map(type => (
                    <MenuItem key={type} value={type}>
                      {type.replaceAll('_', ' ')}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Target Goal Value'
                name='targetGoalValue'
                value={form.targetGoalValue}
                onChange={handleChange}
                placeholder='Enter numbers'
                required
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Start Date'
                type='date'
                name='startDate'
                InputLabelProps={{ shrink: true }}
                value={form.startDate}
                onChange={handleChange}
                required
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label='End Date'
                type='date'
                name='endDate'
                InputLabelProps={{ shrink: true }}
                value={form.endDate}
                onChange={handleChange}
                required
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant='subtitle1'>Description</Typography>
              <Box
                sx={{
                  border: '1px solid #ccc',
                  borderRadius: 2,
                  p: 2,
                  minHeight: '150px',
                  '& .ProseMirror': {
                    outline: 'none',
                    minHeight: '100px'
                  }
                }}
              >
                <EditorContent editor={editor} />
              </Box>
            </Grid>
          </Grid>
        </Grid>

        {/* RIGHT */}
        <Grid item xs={12} md={6}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Target Assign to Branch</InputLabel>
                <Select name='branch' value={form.branch} onChange={handleChange} label='Target Assign to Branch'>
                  {branchList.map(branch => (
                    <MenuItem key={branch._id} value={branch._id}>
                      {branch.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Target Assign to Department</InputLabel>
                <Select name='department' value={form.department} onChange={handleChange} label='Target Assign to Department'>
                  {departmentList.map(dep => (
                    <MenuItem key={dep._id} value={dep._id}>
                      {dep.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth required>
                <InputLabel>Target Assign to Designation</InputLabel>
                <Select name='designation' value={form.designation} onChange={handleChange} label='Target Assign to Designation'>
                  {designationList.map(des => (
                    <MenuItem key={des._id} value={des._id}>
                      {des.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Typography>Points Get On Successfully Goal</Typography>
              <TextField
                fullWidth
                name='points'
                value={form.points}
                onChange={handleChange}
                placeholder='Enter point(s) awarded'
              />
            </Grid>

            {employeeList.length > 0 && (
              <Grid item xs={12}>
                <Typography variant='subtitle1' sx={{ mt: 2, mb: 1 }}>
                  Select Employees
                </Typography>

                <List dense>
                  <ListItem disablePadding key="select-all">
                    <Checkbox
                      edge='start'
                      checked={selectAll}
                      indeterminate={
                        selectedEmployees.length > 0 &&
                        selectedEmployees.length < employeeList.length
                      }
                      onChange={handleSelectAll}
                    />
                    <ListItemText primary='Select All Employees' />
                  </ListItem>

                  {employeeList.map(emp => (
                    <ListItem key={emp._id} disablePadding>
                      <Checkbox
                        edge='start'
                        checked={selectedEmployees.includes(emp._id)}
                        onChange={() => handleToggleEmployee(emp._id)}
                      />
                      <ListItemText primary={`${emp.name} (${emp.employee_id})`} />
                    </ListItem>
                  ))}
                </List>
              </Grid>
            )}
          </Grid>
        </Grid>
      </Grid>

      <Grid item xs={12} textAlign='right' sx={{ mt: 'auto', pt: 4 }}>
        <Box display='flex' gap={2} justifyContent='flex-end'>
          <Button variant='contained' onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating Goal...' : 'Create Goal'}
          </Button>
        </Box>
      </Grid>
    </Card>
  )
}

export default NewGoal
