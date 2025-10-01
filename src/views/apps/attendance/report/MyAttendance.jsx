'use client'

import { useEffect, useMemo, useState } from 'react'
import { Card, Button, Typography, Box, Grid, MenuItem, IconButton, Menu, Tooltip, CardContent } from '@mui/material'
import TuneIcon from '@mui/icons-material/Tune'
import { useReactTable, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, flexRender, createColumnHelper } from '@tanstack/react-table'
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
import workShiftService from '@/services/attendance/workShift.service'
import EmployeeService from '@/services/employee/EmployeeService'
import { useAuth } from '@/contexts/AuthContext'
import dayjs from 'dayjs'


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
  const [empList, setEmpList] = useState([])
  const { user } = useAuth()
  const [anchorEl, setAnchorEl] = useState(null)
  const openMenu = Boolean(anchorEl)
  const handleMenuOpen = event => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  const getShift = async () => {
    const response = await workShiftService.getWorkShift()
  }
  getShift()

  const fetchEmpList = async () => {
    const response = await EmployeeService.getList()

    setEmpList(response)
  }
  useEffect(() => {
    fetchEmpList()
  }, [])

  const formatDate = dateString => {
    if (!dateString) return ''
    const d = new Date(dateString)
    const day = String(d.getDate()).padStart(2, '0')
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const year = d.getFullYear()
    return `${day}-${month}-${year}`
  }

  const handleFilter = async () => {
    const id = employee || user?.userId?._id

    const data = {
      fromDate: fromDate,
      toDate: toDate
    }
    const result = await punchService.EmployAttendance(id, data)

    setData(result?.data || [])
    setSummary(result?.data?.summary || {})
  }

  const handleReset = () => {
    setFromDate('')
    setToDate('')
    setEmployee('')
    fetchData()
  }

  // Columns
  const columns = useMemo(() => {
    const columnHelper = createColumnHelper()

    return [
      columnHelper.accessor('employee_id', {
        header: 'Employee Name',
        cell: ({ row, table }) => {
          // Try to get the current row's name
          const currentName = row.original?.employee_id?.name;

          // If not found, look for the first available name in the table rows
          const fallbackName = table
            .getRowModel()
            .rows
            .map(r => r.original?.employee_id?.name)
            .find(name => !!name); // first non-empty name

          return (
            <Typography>
              {currentName || fallbackName || ''}
            </Typography>
          );
        },
      }),

      columnHelper.accessor('date', {
        header: 'Date',
        cell: ({ row }) => <Typography>{dayjs(row.original.date).format('DD MMM YYYY')}</Typography>
      }),

      columnHelper.accessor('status', {
        header: 'Status',
        cell: ({ row }) => <Typography>{row.original.status}</Typography>
      }),

      columnHelper.accessor('punchIn', {
        header: 'Clock In',
        cell: ({ row }) => {
          const time = row.original?.punchIn?.time;
          console.log(time, 'time');

          return (
            <Typography>
              {time ? dayjs(time).format('hh:mm A') : 'N/A'}
            </Typography>
          );
        }
      }),



      columnHelper.accessor('punchIn', {
        header: 'In Location',
        cell: ({ row }) => {
          const value = row.original.punchIn?.address || ''
          return (
            <Tooltip title={value}>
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


      columnHelper.accessor('punchOut', {
        header: 'Clock Out',
        cell: ({ row }) => {
          const time = row.original?.punchOut?.time;
          console.log(time, 'time');

          return (
            <Typography>
              {time ? dayjs(time).format('hh:mm A') : 'N/A'}
            </Typography>
          );
        }
      }),

      columnHelper.accessor('punchOut', {
        header: 'Out Location',
        cell: ({ row }) => {
          const value = row.original.punchOut?.address || ''
          return (
            <Tooltip title={value}>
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

      columnHelper.accessor('isLate', {
        header: 'Late',
        cell: ({ row }) => <Typography>{row.original.isLate ? 'Yes' : 'No'}</Typography>
      }),

      columnHelper.accessor('notes', {
        header: 'Early Leaving',
        cell: ({ row }) => <Typography>{row.original.notes ? 'Yes' : 'No'}</Typography>
      }),

      // columnHelper.accessor('totalMinutes', {
      //   header: 'Working Time',
      //   cell: ({ row }) => {
      //     const hours = Math.floor(row.original.totalMinutes / 60)
      //     const minutes = row.original.totalMinutes % 60
      //     return <Typography>{`${hours}h ${minutes}m`||"N/A"}</Typography>
      //   }
      // })
      columnHelper.accessor('totalMinutes', {
        header: 'Working Time',
        cell: ({ row }) => {
          const total = row.original.totalMinutes;

          if (total == null) {
            // if totalMinutes is null or undefined
            return <Typography>00h:00m</Typography>;
          }

          const hours = Math.floor(total / 60);
          const minutes = total % 60;

          return <Typography>{`${hours}h ${minutes}m`}</Typography>;
        }
      }),

    ]
  }, [])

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
    <Card>
      <CardContent>
        <Typography variant='h4'>My Attendance Report</Typography>
      </CardContent>

      <Box p={2}>
        <Grid container spacing={2} alignItems='center'>
          {/* Employee */}
          <Grid item xs={12} sm={2}>
            {user?.userType === 'ADMIN' ? (
              <CustomTextField
                select
                fullWidth
                label='Employee'
                value={employee}
                onChange={e => {
                  setEmployee(e.target.value);  // select ki value set ho
                  setData("");                  // data blank ho jaye
                }}
              >
                {empList?.data?.map(emp => (
                  <MenuItem key={emp._id} value={emp._id}>
                    {emp.name}
                  </MenuItem>
                ))}
              </CustomTextField>
            ) : (
              <CustomTextField
                fullWidth
                label='Employee'
                value={employee || `${user?.firstName} ${user?.lastName}`}
                disabled
                onChange={e => {
                  setEmployee(user?._id)
                  setData("")  // yaha pe bhi blank karna
                }}
              />
            )}
          </Grid>


          {/* From Date */}
          <Grid item xs={12} sm={3}>
            <CustomTextField
              type='date'
              label='From Date'
              InputLabelProps={{ shrink: true }}
              value={fromDate}
              onChange={e => setFromDate(e.target.value)}
               inputProps={{
                max: new Date().toISOString().split('T')[0]
              }}
              fullWidth
            />
          </Grid>

          {/* To Date */}
          <Grid item xs={12} sm={3}>
            <CustomTextField
              type='date'
              label='To Date'
              InputLabelProps={{ shrink: true }}
              value={toDate}
              onChange={e => setToDate(e.target.value)}
              inputProps={{
                max: new Date().toISOString().split('T')[0]
              }}
              fullWidth
            />
          </Grid>

          {/* Search */}
          <Grid item xs={12} sm={2} mt={5}>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Search...'

            />
          </Grid>

          {/* Filter + Tune Icon (same line) */}
          <Grid item xs={12} sm={2} mt={5}>
            <Box display='flex' alignItems='center' gap={1}>
              <Button variant='contained' onClick={handleFilter}>
                Filter
              </Button>
              <IconButton onClick={handleMenuOpen}>
                <TuneIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Export Menu */}
        <Menu anchorEl={anchorEl} open={openMenu} onClose={handleMenuClose}>
          <MenuItem onClick={handleDownloadPDF}>Download PDF</MenuItem>
          <MenuItem onClick={handleDownloadExcel}>Download Excel</MenuItem>
          <MenuItem onClick={handlePrint}>Print PDF</MenuItem>
        </Menu>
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
          <Typography fontWeight='bold'>Total Hours: {formatHours(summary.totalHours || 0)}</Typography>
        </Box>
      </Box>
    </Card>
  )
}

export default AttendanceReport
