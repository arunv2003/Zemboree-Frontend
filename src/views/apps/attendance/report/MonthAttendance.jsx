'use client'

import React, { useState, useMemo, useEffect } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Typography,
  Box,
  Grid,
  TextField,
  Button,
  Menu,
  MenuItem,
  IconButton,
  TablePagination
} from '@mui/material'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import * as XLSX from 'xlsx'
import TuneIcon from '@mui/icons-material/Tune'
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import { rankItem } from '@tanstack/match-sorter-utils'
import CustomTextField from '@/@core/components/mui/TextField'
import ChevronRight from '@menu/svg/ChevronRight'
import classnames from 'classnames'
import styles from '@core/styles/table.module.css'
import TablePaginationComponent from '@/components/TablePaginationComponent'
import punchService from '@/services/attendance/punchInOut.service'
import DepartmentService from '@/services/employee/Master/DepartmentService'
import DesignationService from '@/services/employee/Master/DesignationService'
import EmployeeService from '@/services/employee/EmployeeService'
import BranchService from '@/services/employee/Master/BranchService'
import manageHolidaysServices from '@/services/leave-management/manageHolidays'
import { toast } from 'react-toastify'

const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)
  useEffect(() => setValue(initialValue), [initialValue])
  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value])
  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

const getDayName = (year, month, day) => {
  const date = new Date(year, month, day)
  return date.toLocaleDateString('en-US', { weekday: 'short' })
}

const columnHelper = createColumnHelper()

const getCurrentMonth = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}
const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate()
}
const generateColumns = (year, month) => {
  const daysInMonth = getDaysInMonth(year, month)
  const cols = [columnHelper.accessor('name', { header: 'Employee Name', size: 200 })]
  for (let day = 1; day <= daysInMonth; day++) {
    cols.push(
      columnHelper.accessor(`day${day}`, {
        header: `${day} ${getDayName(year, month, day)}`,
        size: 50,
        cell: info => {
          const value = info.getValue()
          const getStatusColor = status => {
            switch (status) {
              case 'P':
              case 'PRESENT':
                return '#4caf50'
              case 'A':
              case 'ABSENT':
                return '#f44336'
              case 'L':
              case 'LEAVE':
                return '#ff9800'
              case 'H':
              case 'HOLIDAY':
                return '#2196f3'
              case 'O':
              case 'OFF':
                return '#9e9e9e'
              case 'HD':
              case 'HALFDAY':
                return '#ffeb3b'
              default:
                return '#9e9e9e'
            }
          }
          return (
            <span
              style={{
                color: getStatusColor(value),
                fontWeight: 'bold',
                fontSize: '12px'
              }}
            >
              {value || '-'}
            </span>
          )
        }
      })
    )
  }
  return cols
}

// Apply holidays to month data
const applyHolidaysToMonthData = (data, holidayList, year, monthIndex) => {
  const holidayDays = new Set()
  holidayList.forEach(holiday => {
    if (holiday.status !== 'ACTIVE') return
    const start = new Date(holiday.startDate)
    const end = new Date(holiday.endDate)
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (d.getFullYear() === year && d.getMonth() === monthIndex) {
        holidayDays.add(d.getDate())
      }
    }
  })

  return data.map(emp => {
    const newEmp = { ...emp }
    for (let day = 1; day <= getDaysInMonth(year, monthIndex); day++) {
      if (holidayDays.has(day)) {
        newEmp[`day${day}`] = 'H'
      }
    }
    return newEmp
  })
}

export default function MonthlyAttendanceInfo() {
  const [globalFilter, setGlobalFilter] = useState('')
  const [month, setMonth] = useState(getCurrentMonth())
  const [data, setData] = useState([])
  const [anchorEl, setAnchorEl] = useState(null)
  const [branchList, setBranchList] = useState([])
  const [departmentList, setDepartmentList] = useState([])
  const [designationList, setDesignationList] = useState([])
  const [employeeList, setEmployeeList] = useState([])
  const [form, setForm] = useState({ branch: '', department: '', designation: '', employee: '' })
  const [errors, setErrors] = useState({})
  const [holidayList, setHolidayList] = useState([])

  const monthData = async (opts = {}) => {
    try {
      const nowParts = month.split('-')
      const qMonth = opts.month ?? nowParts[1]
      const qYear = opts.year ?? nowParts[0]

      const query = {
        month: String(qMonth).padStart(2, '0'),
        year: String(qYear),
        branch: opts.branch ?? form.branch ?? '',
        department: opts.department ?? form.department ?? '',
        designation: opts.designation ?? form.designation ?? ''
      }

      const res = await punchService.monthAttendance(query)
      let result = Array.isArray(res) ? res : res?.data ?? []

      if (result.length > 0) {
        const [y, m] = [Number(qYear), Number(qMonth) - 1]
        result = applyHolidaysToMonthData(result, holidayList, y, m)
        setData(result)
        toast.success('Data fetched successfully!')
      } else {
        setData([])
        toast.error('No data found')
      }
    } catch (err) {
      setData([])
      toast.error('Failed to fetch data!')
    }
  }

  useEffect(() => {
    const fetchHolidays = async () => {
      try {
        const res = await manageHolidaysServices.getAllHolidays()
        if (res?.success && Array.isArray(res.message)) setHolidayList(res.message)
        else if (Array.isArray(res?.data)) setHolidayList(res.data)
        else setHolidayList([])
      } catch {
        setHolidayList([])
      }
    }
    fetchHolidays()
  }, [])

  useEffect(() => {
    if (holidayList.length > 0) handleGetData()
  }, [holidayList])

  useEffect(() => {
    BranchService.get().then(res => Array.isArray(res?.data) && setBranchList(res.data))
    DepartmentService.get().then(res => Array.isArray(res?.data) && setDepartmentList(res.data))
    DesignationService.get().then(res => Array.isArray(res?.data) && setDesignationList(res.data))
  }, [])

const attendanceStats = useMemo(() => {
  const [year, monthIndex] = month.split('-').map(Number)
  const daysInMonth = getDaysInMonth(year, monthIndex - 1)

  let totalPresent = 0
  let totalAbsent = 0
  let totalLeave = 0
  let totalHolidays = 0
  let totalOffDays = 0
  let totalHalfDays = 0
  let totalLateDays = 0

  data.forEach(emp => {
    for (let day = 1; day <= daysInMonth; day++) {
      const status = (emp[`day${day}`] || '').toString().toUpperCase()
      switch (status) {
        case 'P':
        case 'PRESENT':
          totalPresent++
          break
        case 'A':
        case 'ABSENT':
          totalAbsent++
          break
        case 'L':
        case 'LEAVE':
          totalLeave++
          break
        case 'H':
        case 'HOLIDAY':
          totalHolidays++
          break
        case 'O':
        case 'OFF':
          totalOffDays++
          break
        case 'HD':
        case 'HALFDAY':
          totalHalfDays++
          break
        case 'LATE': // <-- add this case
          totalLateDays++
          totalPresent++ // count as present too
          break
        default:
          break
      }
    }
  })

  const totalPayableDays = totalPresent + totalHalfDays * 0.5 + totalLeave + totalHolidays + totalOffDays
  const totalWorkingDays = daysInMonth * (data.length || 0)

  return {
    totalWorkingDays,
    totalPresent,
    totalAbsent,
    totalLeave,
    totalHolidays,
    totalOffDays,
    totalHalfDays,
    totalLateDays,
    totalPayableDays: Math.round(totalPayableDays)
  }
}, [data, month])


  const open = Boolean(anchorEl)
  const handleMenuClick = event => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  const [year, monthIndex] = month.split('-').map(Number)
  const columns = useMemo(() => generateColumns(year, monthIndex - 1), [month])

  const table = useReactTable({
    data,
    columns,
    filterFns: { fuzzy: fuzzyFilter },
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: fuzzyFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } }
  })

  const handleExportExcel = () => {
    const exportData = data.map(row => {
      const newRow = { ID: row.id, 'Employee Name': row.name }
      for (let day = 1; day <= getDaysInMonth(year, monthIndex - 1); day++) {
        newRow[`${day} ${getDayName(year, monthIndex - 1, day)}`] = row[`day${day}`] || '-'
      }
      return newRow
    })
    const ws = XLSX.utils.json_to_sheet(exportData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'MonthlyAttendance')
    XLSX.writeFile(wb, `monthly_attendance_${month}.xlsx`)
  }

  const handleExportPDF = async () => {
    const element = document.getElementById('monthly-attendance-table')
    if (!element) return
    try {
      const canvas = await html2canvas(element, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#ffffff' })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('l', 'mm', 'a4')
      pdf.setFontSize(16)
      pdf.text('Monthly Attendance Report', 20, 20)
      pdf.setFontSize(12)
      pdf.text(`Month: ${new Date(year, monthIndex - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`, 20, 30)
      const pdfWidth = pdf.internal.pageSize.getWidth() - 40
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, 'PNG', 20, 40, pdfWidth, pdfHeight)
      pdf.save(`monthly_attendance_${month}.pdf`)
    } catch {}
  }

  const handleChange = async e => {
    const { name, value } = e.target
    const updatedForm = { ...form, [name]: value }
    setForm(updatedForm)
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
    if (updatedForm.branch || updatedForm.department || updatedForm.designation) {
      try {
        const query = { branch: updatedForm.branch, department: updatedForm.department, designation: updatedForm.designation }
        const res = await EmployeeService.getSearchEmployee(query)
        setEmployeeList(res?.data || [])
      } catch {}
    } else setEmployeeList([])
  }

  const handleGetData = async () => {
    const [y, m] = month.split('-')
    await monthData({ month: m, year: y, branch: form.branch, department: form.department, designation: form.designation })
  }

  return (
    <Box>
      {/* Attendance Table Card */}
      <Card>
        <CardHeader
          title={<Typography variant='h4'>Monthly Attendance</Typography>}
          action={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              <DebouncedInput value={globalFilter ?? ''} onChange={v => setGlobalFilter(String(v))} placeholder='Search employees...' sx={{ minWidth: 150, maxWidth: 300 }} />
              <TextField type='month' value={month} onChange={e => setMonth(e.target.value)} InputLabelProps={{ shrink: true }} size='small' sx={{ minWidth: 150 }} />
              <CustomTextField select value={table.getState().pagination.pageSize} onChange={e => table.setPageSize(Number(e.target.value))} sx={{ width: 70, height: 40 }}>
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={50}>50</MenuItem>
              </CustomTextField>
              <IconButton onClick={handleMenuClick}><TuneIcon /></IconButton>
              <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
                <MenuItem onClick={() => { window.print(); handleMenuClose() }}>Print Report</MenuItem>
                <MenuItem onClick={() => { handleExportPDF(); handleMenuClose() }}>Export to PDF</MenuItem>
                <MenuItem onClick={() => { handleExportExcel(); handleMenuClose() }}>Export to Excel</MenuItem>
              </Menu>
            </Box>
          }
        />
        <CardContent>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} md={3}>
              <TextField select fullWidth label='Department' name='department' value={form.department} onChange={handleChange}>
                <MenuItem value=''>Select Department</MenuItem>
                {departmentList.map(dep => <MenuItem key={dep._id} value={dep._id}>{dep.name}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField select fullWidth label='Branch' name='branch' value={form.branch} onChange={handleChange}>
                <MenuItem value=''>Select Branch</MenuItem>
                {branchList.map(branch => <MenuItem key={branch._id} value={branch._id}>{branch.name}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField select fullWidth label='Designation' name='designation' value={form.designation} onChange={handleChange}>
                <MenuItem value=''>Select Designation</MenuItem>
                {designationList.map(des => <MenuItem key={des._id} value={des._id}>{des.name}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', alignItems: 'center' }}>
              <Button variant='contained' onClick={handleGetData}>Get Data</Button>
            </Grid>
          </Grid>

          <Typography variant='body2' sx={{ mb: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
            <strong>Legend:</strong> Present = <span style={{ color: '#4caf50', fontWeight: 'bold' }}>P</span>, Absent = <span style={{ color: '#f44336', fontWeight: 'bold' }}>A</span>, Leave = <span style={{ color: '#ff9800', fontWeight: 'bold' }}>L</span>, Holiday = <span style={{ color: '#2196f3', fontWeight: 'bold' }}>H</span>, Off Day = <span style={{ color: '#9e9e9e', fontWeight: 'bold' }}>O</span>, Half Day = <span style={{ color: '#ffeb3b', fontWeight: 'bold' }}>HD</span>
          </Typography>

          <Box sx={{ overflowX: 'auto' }}>
            <div id='monthly-attendance-table'>
              <table className={styles.table}>
                <thead>
                  {table.getHeaderGroups().map(headerGroup => (
                    <tr key={headerGroup.id}>
                      {headerGroup.headers.map(header => (
                        <th key={header.id} style={{ whiteSpace: 'nowrap' }}>
                          {!header.isPlaceholder && (
                            <div className={classnames({ 'flex items-center': header.column.getIsSorted(), 'cursor-pointer select-none': header.column.getCanSort() })} onClick={header.column.getToggleSortingHandler()}>
                              {flexRender(header.column.columnDef.header, header.getContext())}
                              {header.column.getIsSorted() === 'asc' && <ChevronRight className='-rotate-90' />}
                              {header.column.getIsSorted() === 'desc' && <ChevronRight className='rotate-90' />}
                            </div>
                          )}
                        </th>
                      ))}
                    </tr>
                  ))}
                </thead>
                <tbody>
                  {table.getRowModel().rows.length === 0 ? (
                    <tr><td colSpan={table.getVisibleFlatColumns().length} className='text-center'>No attendance records found</td></tr>
                  ) : (
                    table.getRowModel().rows.map(row => (
                      <tr key={row.id}>
                        {row.getVisibleCells().map(cell => <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Box>

          <Box sx={{ mt: 2 }}>
            <TablePagination component={() => <TablePaginationComponent table={table} />} count={table.getFilteredRowModel().rows.length} rowsPerPage={table.getState().pagination.pageSize} page={table.getState().pagination.pageIndex} onPageChange={(_, page) => table.setPageIndex(page)} />
          </Box>
        </CardContent>
      </Card>

      {/* Attendance Stats */}
      <Card sx={{ mt: 4 }}>
        <CardContent>
          <Grid container>
            {Object.entries(attendanceStats).map(([key, value]) => (
              <Grid item xs={6} sm={3} md={2} key={key}>
                <Typography variant='h6'>{value}</Typography>
                <Typography variant='body2' sx={{ textTransform: 'capitalize' }}>{key.replace(/([A-Z])/g, ' $1')}</Typography>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}
