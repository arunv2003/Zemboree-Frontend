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
  Tooltip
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

// Column Helper
const columnHelper = createColumnHelper()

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

const DailyAttendance = () => {
  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [selectedDate, setSelectedDate] = useState(null)
  const [isLoading,setIsLoading] = useState()

  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  const handleMenuClick = event => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

 // Fetch all shifts
  const fetchShifts = async () => {
    try {
      setIsLoading(true)
      const response = await workShiftService.getWorkShift()
      console.log(response,"sdvfgh");
      
      setData(response.data)
    } catch (error) {
      setData([])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchShifts()
  }, [])

  // Export PDF
  const handleExportPDF = async () => {
    const input = document.getElementById('report-table-only')
    if (!input) return
    try {
      const canvas = await html2canvas(input, { scale: 2, useCORS: true, allowTaint: true })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width

      const reportTitle = 'Daily Attendance Report'
      pdf.setFontSize(16)
      pdf.text(reportTitle, 20, 20)
      pdf.addImage(imgData, 'PNG', 10, 30, pdfWidth - 20, pdfHeight)
      pdf.save('attendance-report.pdf')
    } catch (error) {
      console.error('Failed to generate PDF', error)
    }
  }

  useEffect(() => {
    const fetchDailyAttendance = async () => {
      try {
        const res = await punchService.dailyAttendance()
        console.log(res, 'Daily Attendance Response')
        setData(res.data)
        setFilteredData(res.data)
      } catch (error) {
        console.error('Error fetching daily attendance:', error)
      }
    }

    fetchDailyAttendance()
  }, [])

  // Handle date filtering
  useEffect(() => {
    if (selectedDate && data.length > 0) {
      const formattedDate = dayjs(selectedDate).format('YYYY-MM-DD')
      setFilteredData(data.filter(row => row.date === formattedDate))
    } else {
      setFilteredData(data)
    }
  }, [selectedDate, data])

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

  // Print
  const handlePrint = () => window.print()

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Card>
        <CardHeader
          title={<Typography variant='h4'>Daily Attendance</Typography>}
          action={
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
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

              {/* Export/Print Menu */}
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

        {/* Table */}
        <div id='report-table-only' className='overflow-x-auto'>
          <table className={styles.table}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id}>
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
                    No attendance records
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
