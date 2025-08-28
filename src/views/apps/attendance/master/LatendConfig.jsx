'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Card,
  CardHeader,
  TablePagination,
  Button,
  Typography,
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField
} from '@mui/material'
import { useRouter } from 'next/navigation'
import classnames from 'classnames'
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
import styles from '@core/styles/table.module.css'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import DeleteConfirmationDialog from '../../deleteConfirmation'

const columnHelper = createColumnHelper()

// Fuzzy search filter
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

// Debounced search input
const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => {
      onChange(value)
    }, debounce)

    return () => clearTimeout(timeout)
  }, [value])

  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

const LateConfiguration = () => {
  const router = useRouter()

  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [editOpen, setEditOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [selectedShift, setSelectedShift] = useState(null)

  // New shift form state
  const [newShift, setNewShift] = useState({
    workShift: '',
    startDate: '',
    endDate: ''
  })

  const handleAddOpen = () => {
    setNewShift({ workShift: '', startDate: '', endDate: '' })
    setAddOpen(true)
  }

  const handleAddSave = () => {
    // Example: just push to local table data
    const newEntry = {
      _id: Date.now(),
      'sl no': data.length + 1,
      'working shift': newShift.workShift,
      'start date': newShift.startDate,
      'end date': newShift.endDate
    }
    setData([...data, newEntry])
    setAddOpen(false)
  }

  const handleDelete = id => {
    setData(prev => prev.filter(item => item._id !== id))
  }

  const handleEdit = shift => {
    setSelectedShift(shift)
    setEditOpen(true)
  }

  const columns = useMemo(
    () => [
      columnHelper.accessor('sl no', { header: 'S/L', cell: info => info.getValue() }),
      columnHelper.accessor('working shift', { header: 'Late Is One Month', cell: info => info.getValue() }),
      columnHelper.accessor('start date', { header: 'Day Record of Half Day', cell: info => info.getValue() }),
      columnHelper.accessor('end date', { header: 'Status', cell: info => info.getValue() }),
      columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            <Button size='small' onClick={() => handleEdit(row.original)}>
              <i className='tabler-edit' />
            </Button>
          </div>
        )
      })
    ],
    [data]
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
        title={<Typography variant='h4'>Late Configuration</Typography>}
        action={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Search all columns...'
              sx={{ minWidth: 200, maxWidth: 300 }}
            />
            <Button variant='contained' onClick={handleAddOpen} sx={{ color: 'white' }}>
              Add Shift
            </Button>
          </Box>
        }
      />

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

      {/* Add Shift Dialog */}
      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        fullWidth
        maxWidth='sm'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
      >
        <DialogCloseButton onClick={() => setAddOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>

        <Box p={4}>
          {/* Heading */}
          <Typography variant='h4' sx={{ mb: 3 }}>
            Work Configuration
          </Typography>

          <Box display='flex' gap={2} sx={{ mb: 4 }}>
            <TextField
              fullWidth
              label='Half Day Configuration'
              value={newShift.minHours || ''}
              onChange={e => setNewShift({ ...newShift, minHours: e.target.value })}
            />
            <TextField fullWidth label='Status' value='Active' />
          </Box>

          {/* Sunday Config */}

          <TextField
            select
            fullWidth
            label='Configuration'
            value={newShift.sundayAbsent || 'Yes'}
            onChange={e => setNewShift({ ...newShift, sundayAbsent: e.target.value })}
            SelectProps={{ native: true }}
            sx={{ mb: 4 }}
          >
            <option value='Yes'>Yes</option>
            <option value='No'>No</option>
          </TextField>

          {/* Save Button */}
          <Box display='flex' justifyContent='flex-end'>
            <Button variant='contained' onClick={() => handleAddSave(newShift)}>
              Save
            </Button>
          </Box>
        </Box>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog
        fullWidth
        maxWidth='sm'
        scroll='body'
        open={editOpen}
        onClose={() => setEditOpen(false)}
        sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
      >
        <DialogCloseButton onClick={() => setEditOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <Box p={4}>
          <Typography variant='h6'>Edit Shift</Typography>
          <Typography variant='body2' color='text.secondary'>
            {selectedShift ? `Editing: ${selectedShift['working shift']}` : 'No shift selected'}
          </Typography>
        </Box>
      </Dialog>

      <TablePagination
        component={() => <TablePaginationComponent table={table} />}
        count={table.getFilteredRowModel().rows.length}
        rowsPerPage={table.getState().pagination.pageSize}
        page={table.getState().pagination.pageIndex}
        onPageChange={(_, page) => table.setPageIndex(page)}
      />
    </Card>
  )
}

export default LateConfiguration
