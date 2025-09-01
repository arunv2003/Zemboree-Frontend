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
  Menu
} from '@mui/material'

import TuneIcon from '@mui/icons-material/Tune'

import { useReactTable, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, flexRender, createColumnHelper } from '@tanstack/react-table'
import { rankItem } from '@tanstack/match-sorter-utils'
import TablePaginationComponent from '@components/TablePaginationComponent'
import CustomTextField from '@core/components/mui/TextField'
import ChevronRight from '@menu/svg/ChevronRight'
import classnames from 'classnames'
import styles from '@core/styles/table.module.css'

import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

const columnHelper = createColumnHelper()

// fuzzy search
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

// Debounced search input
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

const AttendanceReport = () => {
  const [employee, setEmployee] = useState('Admin')
  const [fromDate, setFromDate] = useState('2025-05-01')
  const [toDate, setToDate] = useState('2025-05-31')

  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])

  // menu state
  const [anchorEl, setAnchorEl] = useState(null)
  const openMenu = Boolean(anchorEl)
  const handleMenuOpen = event => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  

  // Summary Data
  const summary = {

  }

  // Columns
  const columns = useMemo(
    () => [
      columnHelper.accessor('name', { header: 'Employee Name', cell: info => info.getValue() }),
      columnHelper.accessor('date', { header: 'Date', cell: info => info.getValue() }),
      columnHelper.accessor('status', { header: 'Status', cell: info => info.getValue() }),
      columnHelper.accessor('clockIn', { header: 'Clock In', cell: info => info.getValue() }),
      columnHelper.accessor('inLocation', { header: 'In Location', cell: info => info.getValue() }),
      columnHelper.accessor('clockOut', { header: 'Clock Out', cell: info => info.getValue() }),
      columnHelper.accessor('outLocation', { header: 'Out Location', cell: info => info.getValue() }),
      columnHelper.accessor('late', {
        header: 'Late',
        cell: info => <span style={{ color: info.getValue() === 'Yes' ? 'red' : 'inherit' }}>{info.getValue()}</span>
      }),
      columnHelper.accessor('earlyLeaving', { header: 'Early Leaving', cell: info => info.getValue() }),
      columnHelper.accessor('workingTime', { header: 'Working Time', cell: info => info.getValue() })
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

  // ✅ Export functions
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

            {/* Export Menu */}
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
          <Grid item xs={12} sm={3}>
            <Button variant='contained' color='primary' fullWidth>
              Filter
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
            {table.getFilteredRowModel().rows.length === 0 ? (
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
        <Box sx={{ border: '1px solid #ddd', p: 2, width: 200 }}>
          <Typography>Total Working days: {summary.workingDays} Days</Typography>
          <Typography>Total Present: {summary.present} Days</Typography>
          <Typography>Total Absence: {summary.absence} Days</Typography>
          <Typography>Total Leave: {summary.leave} Days</Typography>
          <Typography>Total Late: {summary.late} Days</Typography>
          <Typography fontWeight='bold'>Total Payable Days</Typography>
        </Box>
      </Box>
    </Card>
    
  )
}

export default AttendanceReport
