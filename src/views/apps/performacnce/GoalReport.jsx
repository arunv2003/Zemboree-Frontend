'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { Box, Grid, Typography, Button, Card, CardContent, Chip } from '@mui/material'

import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  getFilteredRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
} from '@tanstack/react-table'

import goalService from '@/services/performance/goal'
import manageBusinessService from '@/services/business/manageBusiness.service'
import { useRouter } from 'next/navigation'
import tableStyles from '@core/styles/table.module.css'
import classnames from 'classnames'
import TablePaginationComponent from '@components/TablePaginationComponent'
import TablePagination from '@mui/material/TablePagination'
import CustomTextField from '@/@core/components/mui/TextField'
import { toast } from 'react-toastify'
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)

  addMeta({ itemRank })

  return itemRank.passed
}

const columnHelper = createColumnHelper()

const GoalReport = ({ id }) => {
  const router = useRouter()
  const [rowSelection, setRowSelection] = useState({})
  const [globalFilter, setGlobalFilter] = useState('')
  const [form, setForm] = useState({
    subject: '',
    goalType: '',
    startDate: '',
    endDate: '',
    targetGoalValue: '',
    branch: '',
    department: '',
    designation: ''
  })
  console.log(form, 'formformform')

  const [data, setData] = useState([])
  const [assignedEmployees, setAssignedEmployees] = useState([])
  const [selectedEmpIds, setSelectedEmpIds] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const [businessDetails, setBusinessDetails] = useState([])

  const handleEmpSelection = empId => {
    setSelectedEmpIds(prev => {
      const newSelection = prev.includes(empId) ? prev.filter(id => id !== empId) : [...prev, empId]
      if (newSelection.length > 0) {
        const filtered = data.filter(emp => newSelection.includes(emp.employee?.user_id))
        setFilteredData(filtered)
      } else {
        setFilteredData([])
      }
      return newSelection
    })
  }

const statusMap = {
  PENDING: { label: 'Pending', color: 'warning' },
  ACTIVE: { label: 'Active', color: 'success' },
  INACTIVE: { label: 'Inactive', color: 'default' },
  FAILED: { label: 'Failed', color: 'error' }
}

  const columns = useMemo(() => {
    return [
       columnHelper.accessor(row => `${row.createdBy?.firstName || ''} ${row.createdBy?.lastName || ''}`, {
        id: 'createdBy',
        header: 'EMP NAME',
        cell: info => info.getValue()
      }),
      
      columnHelper.accessor('vendorId', {
        header: 'UNIQUE ID',
        cell: info => info.getValue()
      }),
     columnHelper.accessor(row => row.companyInfo?.companyName || '', {
        id: 'companyName',
        header: 'Company Name',
        cell: info => info.getValue()
      }),
      columnHelper.accessor('createdAt', {
        header: 'DATE',
        cell: info => {
          const value = info.getValue()
          return value
            ? new Date(value).toLocaleDateString('en-IN', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })
            : ''
        }
      }),
     columnHelper.accessor('status', {
  header: 'Status',
  cell: info => {
    const status = info.getValue()
    const statusData = statusMap[status] || { label: status, color: 'default' }

    return <Chip label={statusData.label} color={statusData.color} variant="tonal" />
  }
})
    ]
  }, [])


  const table = useReactTable({
    data: businessDetails,
    columns,
    filterFns: { fuzzy: fuzzyFilter },
    state: { rowSelection, globalFilter },
    initialState: { pagination: { pageSize: 10 } },
    enableRowSelection: true,
    globalFilterFn: fuzzyFilter,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues()
  })


  const getGoal = async () => {
    try {
      const res = await goalService.getGoalById(id)
      if (res?.data) {
        const goal = res.data

        setForm({
          subject: goal.subject || '',
          goalType: goal.goalType || '',
          startDate: goal.startDate || '',
          endDate: goal.endDate || '',
          targetGoalValue: goal.targetGoalValue || '',
          branch: goal.branch || '',
          department: goal.department || '',
          designation: goal.designation || ''
        })

        if (Array.isArray(goal.employeeTargets)) {
          setData(goal.employeeTargets)
        }

        if (Array.isArray(goal.assignedEmployees)) {
          setAssignedEmployees(goal.assignedEmployees)
        }
      }
    } catch (error) {
      toast.error('Failed to fetch goal data.')
    }
  }

  useEffect(() => {
    if (id) {
      getGoal()
    }
  }, [id])

  const handleShowReport = async () => {
    const response = await manageBusinessService.getAllBusiness()
    if (selectedEmpIds.length === 0) {
      toast.warning('Please select at least one employee to show report.')
      return
    }

    const filtered = data.filter(emp => selectedEmpIds.includes(emp.employee?.user_id))

    setFilteredData(filtered)

    if (filtered.length === 0) {
      toast.error('No data found for selected employee')
    } else {
      toast.success(`Report generated for ${filtered.length} employee.`)
    }
  }

  const handleSelectedReport = async () => {
    const start = form.startDate
    const end = form.endDate
    const employee = selectedEmpIds

    try {
      const response = await goalService.getFreshBusiness({ start, end, employee })
      if (Array.isArray(response)) {
        setBusinessDetails(response)
      } else {
        setBusinessDetails([response]) // wrap in array if single object
      }
    } catch (error) {
      console.error('Error fetching business data:', error)
    }
  }





  const handleSelectAll = () => {
    const allIds = assignedEmployees.map(emp => emp.user_id)
    setSelectedEmpIds(allIds)

    // Filter data for all employees
    const filtered = data.filter(emp => allIds.includes(emp.employee?.user_id))
    setFilteredData(filtered)
  }

  const handleClearAll = () => {
    setSelectedEmpIds([])
    setFilteredData([])
  }

  const formatDate = dateString => {
    if (!dateString) return ''
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }






  return (
    <Box>
      <Card sx={{ mb: 4 }}>
        <Typography sx={{ p: { xs: 4 } }} variant='h4'>
          Goal Report
        </Typography>
        <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
          <Grid container spacing={3}>
            {/* Left: Goal Details */}
            <Grid item xs={12} md={6}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <CustomTextField
                    fullWidth
                    label='Subject of Target'
                    value={form.subject}
                    InputProps={{ readOnly: true }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant='body1'>
                      <strong>Goal Type:</strong> {form.goalType}
                    </Typography>
                    <Typography variant='body1'>
                      <strong>Target Start Date:</strong> {formatDate(form.startDate)}
                    </Typography>
                    <Typography variant='body1'>
                      <strong>Target End Date:</strong> {formatDate(form.endDate)}
                    </Typography>
                    <Typography variant='body1'>
                      <strong>Target Goal Value:</strong> {form.targetGoalValue}
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant='body1'>
                      <strong>Branch:</strong> {form.branch?.name || form.branch}
                    </Typography>
                    <Typography variant='body1'>
                      <strong>Department:</strong> {form.department?.name || form.department}
                    </Typography>
                    <Typography variant='body1'>
                      <strong>Designation:</strong> {form.designation?.name || form.designation}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant='h6'>Assigned Employees</Typography>
                </Box>

                <Box sx={{ flexGrow: 1, mb: 2, maxHeight: '200px', overflowY: 'auto' }}>
                  {assignedEmployees.length > 0 ? (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {assignedEmployees.map(emp => (
                        <Box
                          key={emp.user_id}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            p: 1,
                            border: '1px solid #ccc'
                          }}
                          onClick={() => handleEmpSelection(emp.user_id)}
                        >
                          <input
                            type='checkbox'
                            checked={selectedEmpIds.includes(emp.user_id)}
                            onClick={e => e.stopPropagation()}
                            onChange={() => handleEmpSelection(emp.user_id)}
                            style={{ marginRight: 8 }}
                          />
                          <Box>
                            <Typography variant='body2' sx={{ fontWeight: 'bold' }}>
                              {emp.name}
                            </Typography>
                            <Typography variant='caption'>ID: {emp.employee_id}</Typography>
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  ) : (
                    <Typography color='text.secondary'>No assigned employees</Typography>
                  )}
                </Box>

                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                  <Button variant='outlined' onClick={() => router.push('/en/apps/goal/manage-goal')}>
                    Back
                  </Button>
                  <Button variant='contained' onClick={() => handleSelectedReport()}>
                    Show Report
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Table Card */}
      <Card>
        <CardContent>
          <Box>
            {filteredData.length > 0 && (
              <Typography variant='body2'>Showing {filteredData.length} record(s)</Typography>
            )}
          </Box>

          <div className='overflow-x-auto max-h-[500px] overflow-y-auto'>
            <table className={tableStyles.table}>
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
                            {header.column.getIsSorted() === 'asc' && <i className='tabler-chevron-up text-xl' />}
                            {header.column.getIsSorted() === 'desc' && <i className='tabler-chevron-down text-xl' />}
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
                      {selectedEmpIds.length === 0}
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

          <TablePagination
            component={() => <TablePaginationComponent table={table} />}
            count={table.getFilteredRowModel().rows.length}
            rowsPerPage={table.getState().pagination.pageSize}
            page={table.getState().pagination.pageIndex}
            onPageChange={(_, page) => table.setPageIndex(page)}
          />
        </CardContent>
      </Card>
    </Box>
  )
}

export default GoalReport
