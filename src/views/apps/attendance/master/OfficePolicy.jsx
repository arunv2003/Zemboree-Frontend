'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Card,
  CardHeader,
  Button,
  Typography,
  Box,
  Dialog,
  TextField,
  FormControl,
  FormControlLabel,
  FormLabel,
  Checkbox,
  MenuItem
} from '@mui/material'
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
import classnames from 'classnames'
import CustomTextField from '@core/components/mui/TextField'
import ChevronRight from '@menu/svg/ChevronRight'
import styles from '@core/styles/table.module.css'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import DeleteConfirmationDialog from '../../deleteConfirmation'
import TablePaginationComponent from '@/components/TablePaginationComponent'
import officePolicyService from '@/services/attendance/officePolicy.service'
import EditPolicyDialog from '@/components/dialogs/attendance-policy/update-attendance-policy'
import { toast } from 'react-toastify'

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
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value])
  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

const OfficePolicy = () => {
  const [globalFilter, setGlobalFilter] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [group, setGroup] = useState('')
  const [weeklyOff, setWeeklyOff] = useState([])
  const [data, setData] = useState([])
  const [dayOptions, setDayOptions] = useState({})

  const [selectedPolicy, setSelectedPolicy] = useState(null)
  const [editOpen, setEditOpen] = useState(false)

  const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  // Fetch policies
  const fetchPolicies = async () => {
    setIsLoading(true)
    try {
      const res = await officePolicyService.getPolicy()
      if (res.data) setData(res.data)
    } catch (err) {
      console.error(err)
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchPolicies()
  }, [])

  // Create Policy
  const createPolicy = async ({ group, weeklyOff }) => {
    try {
      await officePolicyService.addPolicy({ group, weeklyOff })
      setAddOpen(false)
      setGroup('')
      setWeeklyOff([])
      toast.success('Policy added successfully')
      fetchPolicies()
    } catch (err) {
      toast.error('Failed to add policy')
    }
  }

  // Delete Policy
  const handleDelete = async _id => {
    try {
      const res = await officePolicyService.deletePolicy(_id)
      setData(prev => prev.filter(item => item._id !== _id))
      toast.success(res.message || 'Policy deleted successfully')
    } catch (error) {
      toast.error(error?.message || 'Failed to delete policy')
    }
  }

  // Open Edit Dialog
  const handleEditClick = policy => {
    setSelectedPolicy(policy)
    setEditOpen(true)
  }

  const handleUpdatePolicy = async updatedData => {
    try {
      await officePolicyService.updatePolicy(selectedPolicy._id, updatedData)
      toast.success('Policy updated successfully')
      setEditOpen(false)
      fetchPolicies()
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to update policy')
    }
  }

  // Table columns
  const columns = useMemo(
    () => [
      columnHelper.accessor('group', { header: 'Group', cell: info => info.getValue() }),
      columnHelper.accessor('weeklyOff', {
        header: 'Weekly Off',
        cell: info => {
          const weeklyOff = info.getValue()
          const trueDays = Object.entries(weeklyOff)
            .filter(([_, value]) => value === true)
            .map(([key]) => key.charAt(0).toUpperCase() + key.slice(1))
          return trueDays.length > 0 ? trueDays.join(', ') : '—'
        }
      }),
      columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            <Button size='small' onClick={() => handleEditClick(row.original)}>
              <i className='tabler-edit' />
            </Button>
            <DeleteConfirmationDialog
              itemName='Office Policy'
              onConfirm={() => handleDelete(row.original._id)}
              icon={<i className='tabler-trash text-2xl text-error' />}
            />
          </div>
        )
      })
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

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Office Policy</Typography>}
        action={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Search all columns...'
              sx={{ minWidth: 200, maxWidth: 300 }}
            />
            <Button variant='contained' onClick={() => setAddOpen(true)}>
              Add Policy
            </Button>
          </Box>
        }
      />

      <div>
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
                  {isLoading ? 'Loading...' : 'No data available'}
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

      {/* Add Policy Dialog */}
      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        fullWidth
        maxWidth='sm'
        PaperProps={{ sx: { overflow: 'visible' } }}
      >
        <DialogCloseButton onClick={() => setAddOpen(false)}>
          <i className='tabler-x' />
        </DialogCloseButton>

        <Box p={4}>
          <Typography marginBottom={4} variant='h4'>
            Add New Policy
          </Typography>

          <TextField label='Group' fullWidth value={group} onChange={e => setGroup(e.target.value)} />
          <FormControl fullWidth sx={{ mt: 2 }}>
            <FormLabel sx={{ fontWeight: 'bold' }}>Weekly Off</FormLabel>
            <Box display='flex' flexDirection='column' gap={1} mt={1}>
              {weekDays.map(day => (
                <Box
                  key={day}
                  display='flex'
                  alignItems='center'
                  justifyContent='space-between'
                  sx={{ border: '1px solid #e0e0e0', borderRadius: 1, p: 1.5 }}
                >
                  <Typography sx={{ width: '30%' }}>{day}</Typography>

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={weeklyOff.includes(day)}
                        onChange={e => {
                          if (e.target.checked) {
                            setWeeklyOff([...weeklyOff, day])
                          } else {
                            setWeeklyOff(weeklyOff.filter(d => d !== day))
                          }
                        }}
                      />
                    }
                    label='Closed'
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '30%'
                    }}
                  />

                  <TextField
                    select
                    label='Type'
                    size='small'
                    sx={{ width: '30%' }}
                    value={dayOptions[day] || `All ${day}`}
                    onChange={e => setDayOptions({ ...dayOptions, [day]: e.target.value })}
                  >
                    <MenuItem value={`All ${day}`}>All {day}</MenuItem>
                    <MenuItem value={`First and Third ${day}`}>First and Third {day}</MenuItem>
                    <MenuItem value={`Second and Fourth ${day}`}>Second and Fourth {day}</MenuItem>
                  </TextField>
                </Box>
              ))}
            </Box>
          </FormControl>

          <Box display='flex' justifyContent='flex-end' marginTop={2}>
            <Button variant='contained' onClick={() => createPolicy({ group, weeklyOff })}>
              Save
            </Button>
          </Box>
        </Box>
      </Dialog>

      {/* Edit Policy Dialog */}
      <EditPolicyDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        initialData={selectedPolicy}
        onSave={handleUpdatePolicy}
      />

      <TablePaginationComponent table={table} />
    </Card>
  )
}

export default OfficePolicy
