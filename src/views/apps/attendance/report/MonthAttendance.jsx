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
  IconButton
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
import TablePaginationComponent from '@components/TablePaginationComponent'
import { TablePagination } from '@mui/material'

import DepartmentService from '@/services/employee/Master/DepartmentService'
import DesignationService from '@/services/employee/Master/DesignationService'
import EmployeeService from '@/services/employee/EmployeeService'
import BranchService from '@/services/employee/Master/BranchService'

// Fuzzy search filter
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
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value])
  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

// Day name generator
const getDayName = (year, month, day) => {
  const date = new Date(year, month, day)
  return date.toLocaleDateString('en-US', { weekday: 'short' })
}

// Column Helper
const columnHelper = createColumnHelper()

// Sample data for demonstration
const sampleRows = [
 
]

// ✅ Get current month (YYYY-MM)
const getCurrentMonth = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}`
}

// ✅ Get number of days in a month
const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate()
}

// Generate dynamic columns
const generateColumns = (year, month) => {
  const daysInMonth = getDaysInMonth(year, month)
  const cols = [
   
    columnHelper.accessor('name', { header: 'Employee Name', size: 200 })
  ]
  for (let day = 1; day <= daysInMonth; day++) {
    cols.push(
      columnHelper.accessor(`day${day}`, {
        header: `${day} ${getDayName(year, month, day)}`,
        size: 50,
        cell: info => {
          const value = info.getValue()
          const getStatusColor = (status) => {
            switch (status) {
              case 'P': return '#4caf50' // Green
              case 'A': return '#f44336' // Red  
              case 'L': return '#ff9800' // Orange
              case 'H': return '#2196f3' // Blue
              case 'O': return '#9e9e9e' // Gray
              case 'HD': return '#ffeb3b' // Yellow
              default: return '#9e9e9e'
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

export default function MonthlyAttendanceInfo() {
  const [globalFilter, setGlobalFilter] = useState('')
  const [branch, setBranch] = useState('')
  const [department, setDepartment] = useState('')
  const [designation, setDesignation] = useState('')
  const [month, setMonth] = useState(getCurrentMonth())
  const [data] = useState(sampleRows)
  const [anchorEl, setAnchorEl] = useState(null)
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
  
    useEffect(() => {
      BranchService.get().then(res => Array.isArray(res?.data) && setBranchList(res.data))
      DepartmentService.get().then(res => Array.isArray(res?.data) && setDepartmentList(res.data))
      DesignationService.get().then(res => Array.isArray(res?.data) && setDesignationList(res.data))
    }, [])
  
  const open = Boolean(anchorEl)
  const handleMenuClick = event => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  // Extract year & month
  const [year, monthIndex] = month.split('-').map(Number)
  const columns = useMemo(() => generateColumns(year, monthIndex - 1), [month])

  // React Table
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

  // Export functions - All working now
  const handleExportExcel = () => {
    const exportData = data.map(row => {
      const newRow = { ID: row.id, 'Employee Name': row.name }
      const daysInMonth = getDaysInMonth(year, monthIndex - 1)
      for (let day = 1; day <= daysInMonth; day++) {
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
      const canvas = await html2canvas(element, { 
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      })
      
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('l', 'mm', 'a4')
      
      // Add title
      pdf.setFontSize(16)
      pdf.text('Monthly Attendance Report', 20, 20)
      pdf.setFontSize(12)
      pdf.text(`Month: ${new Date(year, monthIndex - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`, 20, 30)
      
      const pdfWidth = pdf.internal.pageSize.getWidth() - 40
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      
      pdf.addImage(imgData, 'PNG', 20, 40, pdfWidth, pdfHeight)
      pdf.save(`monthly_attendance_${month}.pdf`)
    } catch (error) {
      console.error('PDF export failed:', error)
    }
  }

  const handlePrint = () => {
    const printContent = document.getElementById('monthly-attendance-table')
    
    if (printContent) {
      const printWindow = window.open('', '', 'height=600,width=800')
      
      const legendHTML = `
        <div style="margin-bottom: 20px; padding: 10px; background: #f5f5f5; border-radius: 5px;">
          <strong>Legend:</strong> 
          Present = <span style="color: #4caf50; font-weight: bold;">P</span>, 
          Absent = <span style="color: #f44336; font-weight: bold;">A</span>, 
          Leave = <span style="color: #ff9800; font-weight: bold;">L</span>, 
          Holiday = <span style="color: #2196f3; font-weight: bold;">H</span>,
          Off Day = <span style="color: #9e9e9e; font-weight: bold;">O</span>, 
          Half Day = <span style="color: #ffeb3b; font-weight: bold;">HD</span>
        </div>
      `
      
      const headerHTML = `
        <div style="text-align: center; margin-bottom: 20px;">
          <h2>Monthly Attendance Report</h2>
          <p>Month: ${new Date(year, monthIndex - 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        </div>
      `
      
      printWindow.document.write(`
        <html>
          <head>
            <title>Monthly Attendance Report</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              table { width: 100%; border-collapse: collapse; margin-top: 10px; }
              th, td { border: 1px solid #ddd; padding: 6px; text-align: center; font-size: 10px; }
              th { background-color: #f2f2f2; font-weight: bold; }
              @media print { 
                body { margin: 0; }
                table { font-size: 8px; }
                th, td { padding: 4px; }
              }
            </style>
          </head>
          <body>
            ${headerHTML}
            ${legendHTML}
            ${printContent.outerHTML}
          </body>
        </html>
      `)
      
      printWindow.document.close()
      printWindow.focus()
      printWindow.print()
      printWindow.close()
    }
  }

   const handleChange = async e => {
      const { name, value } = e.target
      const updatedForm = { ...form, [name]: value }
      setForm(updatedForm)
  
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }))
      }
  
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
  const handleGetData = () => {

  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Monthly Attendance</Typography>}
        action={
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: { xs: 1, sm: 1 }, 
            flexWrap: 'wrap',
            justifyContent: { xs: 'center', sm: 'flex-end' }
          }}>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Search employees...'
              sx={{ 
                minWidth: { xs: '100%', sm: 200 }, 
                maxWidth: { xs: '100%', sm: 300 } 
              }}
            />
            <TextField
              type="month"
              value={month}
              onChange={e => setMonth(e.target.value)}
              InputLabelProps={{ shrink: true }}
              size="small"
              sx={{ minWidth: { xs: '100%', sm: 150 } }}
            />
            <Box>
              <CustomTextField
                select
                value={table.getState().pagination.pageSize}
                onChange={e => table.setPageSize(Number(e.target.value))}
                sx={{
                  width: '70px',
                  height: '40px',
                  '& .MuiInputBase-root': {
                    height: '40px',
                    fontSize: '14px',
                    padding: '0 8px'
                  },
                  '& .MuiSelect-select': {
                    display: 'flex',
                    alignItems: 'center'
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderRadius: '8px'
                  }
                }}
              >
                <MenuItem value={10}>10</MenuItem>
                <MenuItem value={25}>25</MenuItem>
                <MenuItem value={50}>50</MenuItem>
              </CustomTextField>
            </Box>

            {/* Export/Print Menu - All options working */}
            <Box>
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
          </Box>
        }
      />

      {/* Filters */}
      <CardContent>
        <Grid container spacing={2} sx={{ mb: 2 }}>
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
          
          <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex', alignItems: 'center' }}>
            <Button variant="contained" onClick={handleGetData}>
              Get Data
            </Button>
          </Grid>
        </Grid>

        {/* Legend */}
        <Typography 
          variant="body2" 
          sx={{ 
            mb: 2, 
            p: 2, 
            bgcolor: 'grey.50', 
            borderRadius: 1,
            fontSize: { xs: '12px', sm: '14px' }
          }}
        >
          <strong>Legend:</strong> Present = <span style={{color: '#4caf50', fontWeight: 'bold'}}>P</span>, 
          Absent = <span style={{color: '#f44336', fontWeight: 'bold'}}>A</span>, 
          Leave = <span style={{color: '#ff9800', fontWeight: 'bold'}}>L</span>, 
          Holiday = <span style={{color: '#2196f3', fontWeight: 'bold'}}>H</span>,
          Off Day = <span style={{color: '#9e9e9e', fontWeight: 'bold'}}>O</span>, 
          Half Day = <span style={{color: '#ffeb3b', fontWeight: 'bold'}}>HD</span>
        </Typography>

        {/* Table */}
        <Box sx={{ 
          overflowX: 'auto',
          '& table': {
            minWidth: { xs: '800px', md: '100%' }
          }
        }}>
          <div id="monthly-attendance-table">
            <table className={styles.table}>
              <thead>
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th key={header.id} style={{ 
                        minWidth: header.column.columnDef.size,
                        fontSize: '12px',
                        padding: '8px 4px'
                      }}>
                        {!header.isPlaceholder && (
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
                      No attendance records found
                    </td>
                  </tr>
                ) : (
                  table.getRowModel().rows.map(row => (
                    <tr key={row.id}>
                      {row.getVisibleCells().map(cell => (
                        <td key={cell.id} style={{ 
                          fontSize: '11px',
                          padding: '6px 4px'
                        }}>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Box>

        {/* Pagination */}
        <Box sx={{ mt: 2 }}>
          <TablePagination
            component={() => <TablePaginationComponent table={table} />}
            count={table.getFilteredRowModel().rows.length}
            rowsPerPage={table.getState().pagination.pageSize}
            page={table.getState().pagination.pageIndex}
            onPageChange={(_, page) => table.setPageIndex(page)}
          />
        </Box>
      </CardContent>
    </Card>
  )
}
