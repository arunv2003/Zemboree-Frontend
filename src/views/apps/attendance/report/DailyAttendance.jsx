'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Card,
  CardHeader,
  Typography,
  Box,
  TablePagination,
  Menu,
  MenuItem,
  IconButton,
  Tooltip,
  Grid,
  TextField,
  Button
} from '@mui/material'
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
import ChevronRight from '@menu/svg/ChevronRight'
import classnames from 'classnames'
import styles from '@core/styles/table.module.css'
import TablePaginationComponent from '@components/TablePaginationComponent'
import punchService from '@/services/attendance/punchInOut.service'
import workShiftService from '@/services/attendance/workShift.service'

// 👉 Extra Services
import BranchService from '@/services/employee/Master/BranchService'
import DepartmentService from '@/services/employee/Master/DepartmentService'
import DesignationService from '@/services/employee/Master/DesignationService'

const columnHelper = createColumnHelper()

// fuzzy filter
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

const DailyAttendance = () => {
  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [selectedDate, setSelectedDate] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // 👉 Branch / Dept / Designation
  const [branchList, setBranchList] = useState([])
  const [departmentList, setDepartmentList] = useState([])
  const [designationList, setDesignationList] = useState([])
  const [form, setForm] = useState({ branch: '', department: '', designation: '' })

  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const handleMenuClick = event => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  // Load dropdowns
  useEffect(() => {
    BranchService.get().then(res => Array.isArray(res?.data) && setBranchList(res.data))
    DepartmentService.get().then(res => Array.isArray(res?.data) && setDepartmentList(res.data))
    DesignationService.get().then(res => Array.isArray(res?.data) && setDesignationList(res.data))
  }, [])

  // Fetch attendance
  const fetchDailyAttendance = async (filters = {}) => {
    try {
      setIsLoading(true)
      const res = await punchService.dailyAttendance({
        date: selectedDate ? dayjs(selectedDate).format('YYYY-MM-DD') : undefined,
        branch: filters.branch ?? form.branch,
        department: filters.department ?? form.department,
        designation: filters.designation ?? form.designation
      })

      setData(res?.data || [])
      setFilteredData(res?.data || [])
    } catch (error) {
      setData([])
      setFilteredData([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchDailyAttendance()
  }, [])

  // Handle date filter
  useEffect(() => {
    if (selectedDate && data.length > 0) {
      const formattedDate = dayjs(selectedDate).format('YYYY-MM-DD')
      setFilteredData(data.filter(row => row.date === formattedDate))
    } else {
      setFilteredData(data)
    }
  }, [selectedDate, data])

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleGetData = () => {
    fetchDailyAttendance(form)
  }

  // Table Columns
  const columns = useMemo(
    () => [
      columnHelper.accessor('employeeName', { header: 'Employee Name' }),
      columnHelper.accessor('date', { header: 'Date' }),
      columnHelper.accessor('clockIn', { header: 'Clock In' }),
      columnHelper.accessor('clockOut', { header: 'Clock Out' }),
      columnHelper.accessor('workingHours', { header: 'Working Hours' })
    ],
    []
  )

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
  const handleExportPDF = async () => {
    const input = document.getElementById('report-table-only')
    if (!input) return
    const canvas = await html2canvas(input, { scale: 2, useCORS: true, allowTaint: true })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width
    pdf.setFontSize(16)
    pdf.text('Daily Attendance Report', 20, 20)
    pdf.addImage(imgData, 'PNG', 10, 30, pdfWidth - 20, pdfHeight)
    pdf.save('daily_attendance.pdf')
  }

  const handlePrint = () => window.print()

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Card>
       <Typography variant='h4'>Daily Attendance</Typography>
         {/* 🔽 Search + Date + PageSize + Export Menu */}
        <Box  sx={{
    display: 'flex',
    alignItems: 'center',
    gap: 2,
    p: 2,
    mt: 4,
    ml: 'auto',            // push to right
    flexWrap: 'wrap',      // allow wrapping on small screens
    justifyContent: {
      xs: 'center',        // small screens: center
      sm: 'flex-end',      // medium and up: right
    },
  }}
>
          <DebouncedInput
            value={globalFilter ?? ''}
            onChange={value => setGlobalFilter(String(value))}
            placeholder='Search employees...'
            sx={{ minWidth: 200, maxWidth: 300 }}
          />
          <DatePicker
            label='Select Date'
            value={selectedDate}
            onChange={newValue => setSelectedDate(newValue)}
            slotProps={{ textField: { size: 'small' } }}
          />
          <CustomTextField
            select
            value={table.getState().pagination.pageSize}
            onChange={e => table.setPageSize(Number(e.target.value))}
            sx={{ width: '70px', height: '40px' }}
          >
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={25}>25</MenuItem>
            <MenuItem value={50}>50</MenuItem>
          </CustomTextField>

          {/* Export Menu */}
          <IconButton onClick={handleMenuClick}>
            <TuneIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
            <MenuItem onClick={() => { handlePrint(); handleMenuClose() }}>Print Report</MenuItem>
            <MenuItem onClick={() => { handleExportPDF(); handleMenuClose() }}>Export to PDF</MenuItem>
            <MenuItem onClick={() => { handleExportExcel(); handleMenuClose() }}>Export to Excel</MenuItem>
          </Menu>
        </Box>


        {/* 🔽 Filters Section (copied from monthly) */}
        <Box sx={{ p: 2 }}>
          <Grid container spacing={2}>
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
            <Grid item xs={12} md={3} sx={{ display: 'flex', alignItems: 'center' }}>
              <Button variant='contained' onClick={handleGetData}>
                Get Data
              </Button>
            </Grid>
          </Grid>
        </Box>

       
        {/* Table */}
        <div id='report-table-only' className='overflow-x-auto'>
          <table className={styles.table}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id}>
                      {!header.isPlaceholder &&
                        flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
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

        {/* Pagination */}
        <TablePagination
          component={() => <TablePaginationComponent table={table} />}
          count={table.getFilteredRowModel().rows.length}
          rowsPerPage={table.getState().pagination.pageSize}
          page={table.getState().pagination.pageIndex}
          onPageChange={(_, page) => table.setPageIndex(page)}
        />
      </Card>
    </LocalizationProvider>
  )
}

export default DailyAttendance
