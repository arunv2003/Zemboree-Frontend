'use client'

import { useEffect, useState, useMemo } from 'react'
import { Card, CardHeader, Typography, Box, Menu, MenuItem, IconButton, Tooltip, Grid, Button } from '@mui/material'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import { rankItem } from '@tanstack/match-sorter-utils'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import TuneIcon from '@mui/icons-material/Tune'
import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@components/TablePaginationComponent'
import punchService from '@/services/attendance/punchInOut.service'
import BranchService from '@/services/employee/Master/BranchService'
import DepartmentService from '@/services/employee/Master/DepartmentService'
import DesignationService from '@/services/employee/Master/DesignationService'
import { toast } from 'react-toastify'
import styles from '@core/styles/table.module.css'
import { useAuth } from '@/contexts/AuthContext'

// Column Helper
const columnHelper = createColumnHelper()

// Fuzzy search filter
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

// Debounced Input
const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)
  useEffect(() => setValue(initialValue), [initialValue])
  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value])
  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

const DailyAttendance = () => {
  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [selectedDate, setSelectedDate] = useState(dayjs()) 
  const { hasPermission } = useAuth()

  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const [branchList, setBranchList] = useState([])
  const [departmentList, setDepartmentList] = useState([])
  const [designationList, setDesignationList] = useState([])
  const [form, setForm] = useState({ branch: '', department: '', designation: '' })

  // Menu handlers
  const handleMenuClick = event => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Fetch Master Data once
  useEffect(() => {
    BranchService.get().then(res => Array.isArray(res?.data) && setBranchList(res.data))
    DepartmentService.get().then(res => Array.isArray(res?.data) && setDepartmentList(res.data))
    DesignationService.get().then(res => Array.isArray(res?.data) && setDesignationList(res.data))
  }, [])

  // Fetch attendance only when all fields + date are selected
  const handleGetData = () => {
    if (!form.branch || !form.department || !form.designation || !selectedDate) {
      toast.error('Please select Branch, Department, Designation, and Date')
      return
    }

    // Format date for API call: YYYY-MM-DD
    const formattedDate = dayjs(selectedDate).format('YYYY-MM-DD')

    punchService
      .dailyAttendance({
        branch_id: form.branch,
        department_id: form.department,
        designation_id: form.designation,
        date: formattedDate
      })
      .then(res => {
        if (!res.data || res.data.length === 0) {
          toast.error(`No attendance found for ${dayjs(selectedDate).format('DD/MM/YYYY')}`)
          setData([])
          setFilteredData([])
          return
        }

        // Format date for table display: DD/MM/YYYY
        const formattedData = res.data.map(item => ({
          ...item,
          date: dayjs(item.date).format('DD/MM/YYYY')
        }))

        setData(formattedData)
        setFilteredData(formattedData)
      })
      .catch(() => {
        toast.error('Eattendance data not found')
        setData([])
        setFilteredData([])
      })
  }

  // Columns definition
  const columns = useMemo(
    () => [
      columnHelper.accessor('employeeName', { header: 'Employee Name' }),
      columnHelper.accessor('date', { header: 'Date' }),
      columnHelper.accessor('clockIn', { header: 'Clock In' }),
      columnHelper.accessor('inLocation', {
        header: 'In Location',
        cell: info => {
          const value = info.getValue()
          return (
            <Tooltip title={value || ''}>
              <span
                style={{
                  display: 'inline-block',
                  maxWidth: '150px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  verticalAlign: 'bottom',
                  cursor: 'pointer'
                }}
              >
                {value}
              </span>
            </Tooltip>
          )
        }
      }),
      columnHelper.accessor('late', { header: 'Late' }),
      columnHelper.accessor('clockOut', { header: 'Clock Out' }),
      columnHelper.accessor('outLocation', {
        header: 'Out Location',
        cell: info => {
          const value = info.getValue()
          return (
            <Tooltip title={value || ''}>
              <span
                style={{
                  display: 'inline-block',
                  maxWidth: '150px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  verticalAlign: 'bottom',
                  cursor: 'pointer'
                }}
              >
                {value}
              </span>
            </Tooltip>
          )
        }
      }),
      columnHelper.accessor('earlyLeave', { header: 'Early Leave' }),
      columnHelper.accessor('workingHours', { header: 'Working Hours' })
    ],
    []
  )

  // Table setup
  const table = useReactTable({
    data: filteredData,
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

  // Export Excel
  const handleExportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Attendance')
    XLSX.writeFile(wb, 'attendance.xlsx')
  }

  // Export PDF
  const handleExportPDF = () => {
    const input = document.getElementById('report-table-only')
    if (!input) return

    html2canvas(input, { scale: 2, useCORS: true, allowTaint: true })
      .then(canvas => {
        const imgData = canvas.toDataURL('image/png')
        const pdf = new jsPDF('p', 'mm', 'a4')
        const pdfWidth = pdf.internal.pageSize.getWidth()
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width

        pdf.setFontSize(16)
        pdf.text('Daily Attendance Report', 20, 20)
        pdf.addImage(imgData, 'PNG', 10, 30, pdfWidth - 20, pdfHeight)
        pdf.save('attendance-report.pdf')
      })
  }

  const handlePrint = () => window.print()

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Card>
        <CardHeader
          title={<Typography variant='h4'>Daily Attendance</Typography>}
          action={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder='Search employees...'
                sx={{ minWidth: 100, maxWidth: 200, height: '20px' }}
              />
              <DatePicker
                label='Select Date'
                value={selectedDate} // Dayjs object
                onChange={newValue => setSelectedDate(newValue)}
                format='DD/MM/YYYY'
                sx={{ height: '20px' }}
                slotProps={{ textField: { size: 'small' } }}
              />

              <CustomTextField
                select
                value={table.getState().pagination.pageSize}
                onChange={e => table.setPageSize(Number(e.target.value))}
                sx={{ width: '70px', height: '20px' }}
              >
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={50}>50</MenuItem>
              </CustomTextField>
              <IconButton onClick={handleMenuClick}>
                <TuneIcon />
              </IconButton>
              <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
                <MenuItem
                  onClick={() => {
                    handlePrint()
                    handleMenuClose()
                  }}
                >
                  Print Report
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    handleExportPDF()
                    handleMenuClose()
                  }}
                >
                  Export to PDF
                </MenuItem>
                <MenuItem
                  onClick={() => {
                    handleExportExcel()
                    handleMenuClose()
                  }}
                >
                  Export to Excel
                </MenuItem>
              </Menu>
            </Box>
          }
        />
        <Box sx={{ p: 3 }}>
          <Grid container spacing={2} alignItems='center'>
            <Grid item xs={12} md={3}>
              <CustomTextField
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
              </CustomTextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <CustomTextField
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
              </CustomTextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <CustomTextField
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
              </CustomTextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3} mt={4}>
              {hasPermission('attendance_daily_Attendance:add') && (
                <Button variant='contained' color='primary' onClick={handleGetData}>
                  Get Data
                </Button>
              )}
            </Grid>
          </Grid>
        </Box>

        <div className='overflow-x-auto ' id='report-table-only'>
          <table className={styles.table}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <TablePaginationComponent table={table} />
      </Card>
    </LocalizationProvider>
  )
}

export default DailyAttendance
