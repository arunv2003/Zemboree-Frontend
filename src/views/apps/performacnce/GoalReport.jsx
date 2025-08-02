'use client'

import React, { useEffect, useMemo, useState } from 'react'
import { Box, Grid, Typography, Button, Card, CardContent, Chip } from '@mui/material'

import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'

import goalService from '@/services/performance/goal'
import { useRouter } from 'next/navigation'
import tableStyles from '@core/styles/table.module.css'
import classnames from 'classnames'
import TablePaginationComponent from '@components/TablePaginationComponent'
import TablePagination from '@mui/material/TablePagination'
import CustomTextField from '@/@core/components/mui/TextField'

const columnHelper = createColumnHelper()

const GoalReport = ({ id }) => {
  const router = useRouter()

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

  const [data, setData] = useState([])
  const [assignedEmployees, setAssignedEmployees] = useState([])
  const [selectedEmpIds, setSelectedEmpIds] = useState([])
  const [filteredData, setFilteredData] = useState([])

  const handleEmpSelection = empId => {
    setSelectedEmpIds(prev => (prev.includes(empId) ? prev.filter(id => id !== empId) : [...prev, empId]))
  }

  const columns = useMemo(
    () => [
      columnHelper.accessor(row => row.employee?.name || '', {
        id: 'name',
        header: 'EMP NAME'
      }),
      columnHelper.accessor(row => row.employee?._id || '', {
        id: 'empId',
        header: 'UNIQUE ID'
      }),
      columnHelper.accessor('subject', {
        header: 'UNIQUE ID NAME'
      }),
      columnHelper.accessor('startDate', {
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
        header: 'STATUS',
        cell: info => (
          <Chip label={info.getValue() || 'Unknown'} color={info.getValue() === 'Confirmed' ? 'success' : 'default'} />
        )
      })
    ],
    []
  )

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 9 } }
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
      console.error('Failed to fetch goal:', error)
    }
  }

  useEffect(() => {
    if (id) {
      getGoal()
    }
  }, [id])

  const handleShowReport = () => {
    const filtered = data.filter(emp => selectedEmpIds.includes(emp.employee?._id))
    setFilteredData(filtered)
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
            <Grid item xs={12} md={6}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <CustomTextField
                    fullWidth
                    label='Subject of Target'
                    value={form.subject}
                    InputProps={{
                      readOnly: true
                    }}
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
                      <strong>Branch:</strong> {form.branch?.name}
                    </Typography>
                    <Typography variant='body1'>
                      <strong>Department:</strong> {form.department?.name}
                    </Typography>
                    <Typography variant='body1'>
                      <strong>Designation:</strong> {form.designation?.name}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Grid>

            {/* Right: Employee Selection */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Typography variant='h6' sx={{ mb: 2 }}>
                  Assigned Employees
                </Typography>

                {/* Employee List - Takes up available space */}
                <Box sx={{ flexGrow: 1, mb: 2 }}>
                  {assignedEmployees.length > 0 ? (
                    <Box
                      sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 3,
                        alignItems: 'flex-start'
                      }}
                    >
                      {assignedEmployees.map(emp => (
                        <Box
                          key={emp._id}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            minWidth: 'fit-content'
                          }}
                        >
                          <input
                            type='checkbox'
                            checked={selectedEmpIds.includes(emp._id)}
                            onChange={() => handleEmpSelection(emp._id)}
                            style={{ marginRight: 8 }}
                          />
                          <Typography variant='body2' sx={{ whiteSpace: 'nowrap' }}>
                            {emp.name} ({emp.employee_id})
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  ) : (
                    <Typography color='text.secondary'>No assigned employees</Typography>
                  )}
                </Box>

                {/* Buttons - Positioned at bottom right */}
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                  <Button variant='outlined' onClick={() => router.push('/en/apps/goal/manage-goal')}>
                    Back
                  </Button>
                  <Button variant='contained' onClick={handleShowReport}>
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
                    No employee data found.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map(row => (
                  <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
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
      </Card>
    </Box>
  )
}

export default GoalReport
