'use client'

import { useEffect, useState } from 'react'
import { Box, Button, TablePagination } from '@mui/material'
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

// Column Helper
const columnHelper = createColumnHelper()

// Fuzzy filter
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

const AttendanceTable = () => {
  const [data, setData] = useState([])

  // 🔹 Fetch attendance data
  const getAttendance = async () => {
    const res = await punchService.getEntry()
    console.log(res)
  }

  useEffect(() => {
    getAttendance()
  }, [])

  const handleEdit = async rowData => {
    console.log('Edit:', rowData)
   
  }

  const handleDelete = async id => {
    console.log('Delete:', id)
    
    await getAttendance()
  }

  const columns = [
    columnHelper.accessor('date', { header: 'Date' }),
    columnHelper.accessor('clockIn', { header: 'Clock In' }),
    columnHelper.accessor('inLocation', { header: 'In Location' }),
    columnHelper.accessor('clockOut', { header: 'Clock Out' }),
    columnHelper.accessor('outLocation', { header: 'Out Location' }),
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
      {/* Table */}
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

      {/* Pagination */}
      <TablePagination
        component={() => <TablePaginationComponent table={table} />}
        count={table.getFilteredRowModel().rows.length}
        rowsPerPage={table.getState().pagination.pageSize}
        page={table.getState().pagination.pageIndex}
        onPageChange={(_, page) => table.setPageIndex(page)}
      />
    </Box>
  )
}

export default AttendanceTable
