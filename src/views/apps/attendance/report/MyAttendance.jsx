'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Card,
  CardHeader,
  Button,
  Typography,
  Box,
  Grid,
  TextField,
  MenuItem,
  IconButton,
  Menu,
  Tooltip
} from '@mui/material'

import TuneIcon from '@mui/icons-material/Tune'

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
import TablePaginationComponent from '@components/TablePaginationComponent'
import CustomTextField from '@core/components/mui/TextField'
import ChevronRight from '@menu/svg/ChevronRight'
import classnames from 'classnames'
import styles from '@core/styles/table.module.css'
import punchService from '@/services/attendance/punchInOut.service'

import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const columnHelper = createColumnHelper()

// Fuzzy search
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

// Debounced input
const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)
  useEffect(() => setValue(initialValue), [initialValue])
  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, debounce)
    return () => clearTimeout(timeout)
  }, [value])
  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

// Convert decimal hours -> HH:MM
const formatHours = hours => {
  if (!hours || isNaN(hours)) return '00:00'
  const totalMinutes = Math.round(hours * 60)
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

const AttendanceReport = () => {
  const [employee, setEmployee] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [summary, setSummary] = useState({})

  const [anchorEl, setAnchorEl] = useState(null)
  const openMenu = Boolean(anchorEl)
  const handleMenuOpen = event => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  // ✅ fetch function
 
const fetchData = async (params = {}) => {
  try {
    const res = await punchService.getMyAttendance(params)

    const records = (res?.data?.records || []).map(r => ({
      userName: res?.data?.userName || '',
      date: r.date,
      status: r.status,
      clockIn: r.punchIn?.time ? new Date(r.punchIn.time).toLocaleTimeString() : null,
      inLocation: r.punchIn?.address || null,
      clockOut: r.punchOut?.time ? new Date(r.punchOut.time).toLocaleTimeString() : null,
      outLocation: r.punchOut?.address || null,
      late: r.late, // ✅ Use the 'late' field directly from API (it's already "Yes" or "--")
      earlyLeave: r.earlyLeave ? 'Yes' : 'No',
      workingTime: formatHours(r.hours)
    }))

    console.log('Sample record from API:', res?.data?.records[0]) // Debug log
    console.log('Mapped record:', records[0]) // Debug log

    setData(records)
    setSummary(res?.data?.summary || {})
  } catch (err) {
    console.error('Error fetching attendance:', err)
  }
}

  // ✅ initial load
  useEffect(() => {
    fetchData()
  }, [])

  // ✅ filter button
  const handleFilter = () => {
    const params = {}
    if (fromDate) params.fromDate = fromDate
    if (toDate) params.toDate = toDate
    if (employee) params.employee = employee
    fetchData(params)
  }

  const handleReset = () => {
    setFromDate('')
    setToDate('')
    setEmployee('')
    fetchData()
  }

  // Columns
  const columns = useMemo(
    () => [
      columnHelper.accessor('userName', { header: 'Employee Name' }),
      columnHelper.accessor('date', { header: 'Date' }),
      columnHelper.accessor('status', { header: 'Status' }),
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
      columnHelper.accessor('late', {
        header: 'Late',
        // cell: info => <span style={{ color: info.getValue() === 'Yes' ? 'red' : 'inherit' }}>{info.getValue()}</span>
      }),
      columnHelper.accessor('earlyLeave', { header: 'Early Leaving' }),
      columnHelper.accessor('workingTime', { header: 'Working Hours' })
    ],
    []
  )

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
    getPaginationRowModel: getPaginationRowModel()
  })

  // Export & print functions
  const handleDownloadPDF = async () => {
    handleMenuClose()
    const element = document.getElementById('attendance-report')
    if (!element) return
    const canvas = await html2canvas(element)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const imgProps = pdf.getImageProperties(imgData)
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('Attendance_Report.pdf')
  }

  const handleDownloadExcel = () => {
    handleMenuClose()
    const worksheet = XLSX.utils.json_to_sheet(data)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Attendance')
    XLSX.writeFile(workbook, 'Attendance_Report.xlsx')
  }

  const handleImportExcel = e => {
    handleMenuClose()
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = event => {
      const data = new Uint8Array(event.target.result)
      const workbook = XLSX.read(data, { type: 'array' })
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const jsonData = XLSX.utils.sheet_to_json(worksheet)
      setData(jsonData)
    }
    reader.readAsArrayBuffer(file)
  }

  const handlePrint = async () => {
    handleMenuClose()
    const element = document.getElementById('attendance-report')
    if (!element) return
    const canvas = await html2canvas(element)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF('p', 'mm', 'a4')
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.autoPrint()
    pdf.output('dataurlnewwindow')
  }

  return (
    <Card id='attendance-report'>
      <CardHeader
        title={<Typography variant='h4'>My Attendance Report</Typography>}
        action={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Search...'
              sx={{ minWidth: 200, maxWidth: 300 }}
            />
            <IconButton onClick={handleMenuOpen}>
              <TuneIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={openMenu} onClose={handleMenuClose}>
              <MenuItem onClick={handleDownloadPDF}>Download PDF</MenuItem>
              <MenuItem onClick={handleDownloadExcel}>Download Excel</MenuItem>
              <MenuItem>
                <label style={{ cursor: 'pointer' }}>
                  Import Excel
                  <input type='file' accept='.xlsx, .xls' hidden onChange={handleImportExcel} />
                </label>
              </MenuItem>
              <MenuItem onClick={handlePrint}>Print PDF</MenuItem>
            </Menu>
          </Box>
        }
      />

      {/* Filters */}
      <Box p={2}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={3}>
            <TextField select fullWidth label='Employee' value={employee} onChange={e => setEmployee(e.target.value)}>
              <MenuItem value=''>All</MenuItem>
              <MenuItem value='Admin'>Admin</MenuItem>
              <MenuItem value='Employee1'>Employee1</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              type='date'
              label='From Date'
              InputLabelProps={{ shrink: true }}
              value={fromDate}
              onChange={e => setFromDate(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              type='date'
              label='To Date'
              InputLabelProps={{ shrink: true }}
              value={toDate}
              onChange={e => setToDate(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6} sm={1.5}>
            <Button variant='contained' color='primary' fullWidth onClick={handleFilter}>
              Filter
            </Button>
          </Grid>
          <Grid item xs={6} sm={1.5}>
            <Button variant='outlined' color='secondary' fullWidth onClick={handleReset}>
              Reset
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Table */}
      <div className='overflow-x-auto'>
        <table className={styles.table}>
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id}>
                    {header.isPlaceholder ? null : (
                      <div
                        className={classnames({
                          'flex items-center': header.column.getIsSorted(),
                          'cursor-pointer select-none': header.column.getCanSort()
                        })}
                        onClick={header.column.getToggleSortingHandler()}
                      >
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
              <tr>
                <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                  No data available
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <TablePaginationComponent table={table} />

      {/* Summary */}
      <Box display='flex' justifyContent='flex-end' p={2}>
        <Box sx={{ border: '1px solid #ddd', p: 2, width: 250 }}>
          <Typography>Total Working days: {summary.totalDays || 0} Days</Typography>
          <Typography>Total Present: {summary.presentDays || 0} Days</Typography>
          <Typography>Total Absence: {summary.absentDays || 0} Days</Typography>
          <Typography>Total Late: {summary.lateDays || 0} Days</Typography>
          <Typography fontWeight='bold'>
            Total Hours: {formatHours(summary.totalHours || 0)}
          </Typography>
        </Box>
      </Box>
    </Card>
  )
}

export default AttendanceReport
