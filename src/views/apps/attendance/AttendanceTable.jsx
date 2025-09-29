'use client'

import { useEffect, useState } from 'react'
import { Box, Button, TablePagination, Tooltip } from '@mui/material'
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
import ChevronRight from '@menu/svg/ChevronRight'
import styles from '@core/styles/table.module.css'
import TablePaginationComponent from '@components/TablePaginationComponent'
import DeleteConfirmationDialog from '../deleteConfirmation'
import punchService from '@/services/attendance/punchInOut.service'

import { toast } from 'react-toastify'
import EditAttendanceDialog from '@/components/dialogs/attendance/attendance-update'

const columnHelper = createColumnHelper()

// Fuzzy search filter
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

// Tooltip Cell for addresses
const AddressCell = ({ value }) => (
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

const AttendanceTable = () => {
  const [data, setData] = useState([])
  const [editOpen, setEditOpen] = useState(false) // 👈 controls dialog
  const [selectedAttendance, setSelectedAttendance] = useState(null)

  // Fetch attendance data
  useEffect(() => {
    const getAttendance = async () => {
      const res = await punchService.getEntry()
      setData(res.data)
    }
    getAttendance()
  }, [])

  const handleEdit = rowData => {
    setSelectedAttendance(rowData) // set clicked row
    setEditOpen(true) // open dialog
  }

  const handleDelete = async _id => {
    if (!_id) return toast.error('Invalid attendance ID')
    try {
      const res = await punchService.deleteEntry(_id)
      setData(prev => prev.filter(item => item._id !== _id))
      toast.success(res.message || 'Record deleted successfully')
    } catch (error) {
      toast.error(error?.message || 'Failed to delete record')
    }
  }

  const handleEditSave = updatedRecord => {
    // Replace updated record in table data
    setData(prev =>
      prev.map(item => (item._id === updatedRecord._id ? updatedRecord : item))
    )
  }

  const columns = [
    columnHelper.accessor(row => new Date(row.date).toLocaleDateString(), { header: 'Date' }),
    columnHelper.accessor(
      row => (row.punchIn?.time ? new Date(row.punchIn.time).toLocaleTimeString() : '-'),
      { header: 'Clock In' }
    ),
    columnHelper.accessor(row => row.punchIn?.address || '-', {
      header: 'In Location',
      cell: info => <AddressCell value={info.getValue()} />
    }),
    columnHelper.accessor(
      row => (row.punchOut?.time ? new Date(row.punchOut.time).toLocaleTimeString() : '-'),
      { header: 'Clock Out' }
    ),
    columnHelper.accessor(row => row.punchOut?.address || '-', {
      header: 'Out Location',
      cell: info => <AddressCell value={info.getValue()} />
    }),
    columnHelper.display({
      id: 'actions',
      header: 'Actions',
      cell: ({ row }) => (
        <div className='flex items-center gap-2'>
          <Button size='small' onClick={() => handleEdit(row.original)}>
            <i className='tabler-edit' />
          </Button>
          <DeleteConfirmationDialog
            itemName='Attendance Record'
            onConfirm={() => handleDelete(row.original._id)}
            icon={<i className='tabler-trash text-2xl text-error' />}
          />
        </div>
      )
    })
  ]

  const table = useReactTable({
    data,
    columns,
    filterFns: { fuzzy: fuzzyFilter },
    globalFilterFn: fuzzyFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 10 } }
  })

  return (
    <Box>
      <div className='overflow-x-auto'>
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
                <td colSpan={columns.length} className='text-center py-4'>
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

      <TablePagination
        component={() => <TablePaginationComponent table={table} />}
        count={table.getFilteredRowModel().rows.length}
        rowsPerPage={table.getState().pagination.pageSize}
        page={table.getState().pagination.pageIndex}
        onPageChange={(_, page) => table.setPageIndex(page)}
      />

      {selectedAttendance && (
        <EditAttendanceDialog
          open={editOpen}
          onClose={() => setEditOpen(false)}
          onSave={handleEditSave}
          attendance={selectedAttendance}
        />
      )}
    </Box>
  )
}

export default AttendanceTable
