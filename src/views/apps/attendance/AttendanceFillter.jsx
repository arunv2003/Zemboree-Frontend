// 'use client'

// import React, { useEffect, useState } from 'react'
// import { Grid,  MenuItem, CardHeader, Typography, Button, Card, CardContent } from '@mui/material'
// import BranchService from '@/services/employee/Master/BranchService'
// import DepartmentService from '@/services/employee/Master/DepartmentService'
// import DesignationService from '@/services/employee/Master/DesignationService'
// import EmployeeService from '@/services/employee/EmployeeService'
// import AddAttendanceDialog from './AddAttendanceDialog'
// import AttendanceTable from './AttendanceTable'
// import CustomTextField from '@core/components/mui/TextField'
// import punchService from '@/services/attendance/punchInOut.service'
// import { useAuth } from '@/contexts/AuthContext'

// const AttendanceFilters = () => {
//   const [branchList, setBranchList] = useState([])
//   const [departmentList, setDepartmentList] = useState([])
//   const [designationList, setDesignationList] = useState([])
//   const [employeeList, setEmployeeList] = useState([])
//     const { hasPermission } = useAuth()

//   const [attendanceData, setAttendanceData] = useState([])
//   const [addOpen, setAddOpen] = useState(false)
//   const [data, setData] = useState([])

//   const [form, setForm] = useState({
//     branch: '',
//     department: '',
//     designation: '',
//     employee: ''
//   })

//   const getAttendance = async () => {
//     const res = await punchService.getEntry()
//     setData(res.data)
//   }

//   useEffect(() => {
//     getAttendance()
//   }, [])

//   useEffect(() => {
//     BranchService.get().then(res => Array.isArray(res?.data) && setBranchList(res.data))
//     DepartmentService.get().then(res => Array.isArray(res?.data) && setDepartmentList(res.data))
//     DesignationService.get().then(res => Array.isArray(res?.data) && setDesignationList(res.data))
//   }, [])

//   const handleChange = async e => {
//     const { name, value } = e.target
//     const updatedForm = { ...form, [name]: value }
//     setForm(updatedForm)

//     if (updatedForm.branch && updatedForm.department && updatedForm.designation) {
//       try {
//         const query = {
//           branch: updatedForm.branch,
//           department: updatedForm.department,
//           designation: updatedForm.designation
//         }
//         const res = await EmployeeService.getSearchEmployee(query)
//         setEmployeeList(res?.data || [])
//       } catch (err) { }
//     } else {
//       setEmployeeList([])
//     }
//   }

//   const handleClose = () => {
//     getAttendance(); 
//     setForm({
//       branch: '',
//       department: '',
//       designation: '',
//       employee: ''
//     }); setAddOpen(false)
//   }

//   return (
//     <>
//       <Card>
//         <CardHeader
//           title={<Typography variant='h4'>Attendances</Typography>}
//           action={
//             hasPermission('attendance_attendance_filter:add') && (
//               <Button variant="contained" onClick={() => setAddOpen(true)}>
//                 Add Attendance
//               </Button>
//             )
//           }
//         />

//         <CardContent>
//           <Grid container spacing={2}>
//             {/* Department */}
//             <Grid item xs={12} md={3}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label='Department'
//                 name='department'
//                 value={form.department}
//                 onChange={handleChange}
//               >
//                 <MenuItem value=''>Select Department</MenuItem>
//                 {departmentList.map(dep => (
//                   <MenuItem key={dep._id} value={dep._id}>
//                     {dep.name}
//                   </MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>

//             {/* Branch */}
//             <Grid item xs={12} md={3}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label='Branch'
//                 name='branch'
//                 value={form.branch}
//                 onChange={handleChange}
//               >
//                 <MenuItem value=''>Select Branch</MenuItem>
//                 {branchList.map(branch => (
//                   <MenuItem key={branch._id} value={branch._id}>
//                     {branch.name}
//                   </MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>

//             {/* Designation */}
//             <Grid item xs={12} md={3}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label='Designation'
//                 name='designation'
//                 value={form.designation}
//                 onChange={handleChange}
//               >
//                 <MenuItem value=''>Select Designation</MenuItem>
//                 {designationList.map(des => (
//                   <MenuItem key={des._id} value={des._id}>
//                     {des.name}
//                   </MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>

//             {/* Employee */}
//             <Grid item xs={12} md={3}>
//               <CustomTextField
//                 select
//                 fullWidth
//                 label='Employee'
//                 name='employee'
//                 value={form.employee}
//                 onChange={handleChange}
//                 disabled={employeeList.length === 0}
//               >
//                 <MenuItem value=''>Select Employee</MenuItem>
//                 {employeeList.map(emp => (
//                   <MenuItem key={emp._id} value={emp._id}>
//                     {emp.name} ({emp.employee_id})
//                   </MenuItem>
//                 ))}
//               </CustomTextField>
//             </Grid>
//           </Grid>
//         </CardContent>
//         <AttendanceTable data={data} setData={setData} />
//       </Card>

//       <AddAttendanceDialog
//         open={addOpen}
//         onClose={() => setAddOpen(false)}
//         onSave={() => handleClose()}
//         employeeId={form.employee}
//       />
//     </>
//   )
// }

// export default AttendanceFilters
