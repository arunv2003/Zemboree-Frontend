'use client'

// React Imports
import { useEffect, useMemo, useState } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
// import TablePagination from '@mui/material/TablePagination'

import { useRouter } from 'next/navigation'
import IconButton from '@mui/material/IconButton'

// Third-party Imports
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

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

// Icon Imports
import ChevronRight from '@menu/svg/ChevronRight'

// Style Imports
import styles from '@core/styles/table.module.css'

// Data Imports
import { Box } from '@mui/system'
import { DemoCard } from '@/views/apps/custmoer-care-ticket/all-tickets/MyTicketsCard'

import { Button, Pagination, Typography } from '@mui/material'
import { toast } from 'react-toastify'

// Column Definitions
const columnHelper = createColumnHelper()

const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

// Debounced input for global search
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

const productStatusObj = {
  ACTIVE: { title: 'Open', color: 'success' },
  INACTIVE: { title: 'Close', color: 'error' }
}

const TicketList = () => {
  const router = useRouter()

  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [page, setPage] = useState(1)

  const handlePageChange = (event, value) => {
    setPage(value)
  }

  const handleEdit = id => {
    toast.info(`Edit ticket ${id}`)
  }

  const handleToggleStatus = (id, currentStatus) => {
    const newStatus = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE'
    toast.success(`Ticket ${id} status changed to ${newStatus}`)
  }

  const columns = useMemo(
    () => [
      columnHelper.display({
        id: 'index',
        header: 'Tickets Code',
        cell: ({ table, row }) => {
          const pageIndex = table.getState().pagination.pageIndex
          const pageSize = table.getState().pagination.pageSize
          const rowsInPage = table.getRowModel().rows
          const currentRowIndex = rowsInPage.findIndex(r => r.id === row.id)
          const displayIndex = pageIndex * pageSize + currentRowIndex + 1
          return (
            <div className='flex items-center gap-3'>
              <Typography className='font-medium' color='text.primary'>
                {displayIndex}
              </Typography>
            </div>
          )
        }
      }),
      columnHelper.accessor('Subject', {
        cell: info => info.getValue(),
        header: 'Subject'
      }),
      columnHelper.accessor('Custmore Name', {
        cell: info => info.getValue(),
        header: 'Custmore Name'
      }),
      columnHelper.accessor('Date Created', {
        header: 'Date Created',
        cell: info => info.getValue()
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: () => 'Close'
      }),
      columnHelper.accessor('actions', {
        header: 'Actions',
        cell: ({ row }) => (
          <div className='flex items-center w-full'>
            <Button
              size='small'
              onClick={row.original.status !== 'ACTIVE' ? () => handleEdit(row.original._id) : undefined}
              disabled={row.original.status === 'ACTIVE'}
            >
              <i className='tabler-edit' />
            </Button>

            <IconButton
              size='small'
              color={row.original.status === 'ACTIVE' ? 'success' : 'default'}
              onClick={() => handleToggleStatus(row.original._id, row.original.status)}
            >
              {row.original.status === 'ACTIVE' ? (
                <i className='tabler-check-circle' />
              ) : (
                <i className='tabler-circle' />
              )}
            </IconButton>
          </div>
        ),
        enableSorting: false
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
    getPaginationRowModel: getPaginationRowModel(),
    initialState: {
      sorting: [{ id: 'createdAt', desc: true }]
    }
  })

  return (
    <Card
      className='w-full'
      sx={{
        boxShadow: 'none',
        border: 'none'
      }}
    >
      <DemoCard />

      <CardHeader
        action={
          <Box sx={{ display: 'flex', gap: 2 }}>
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Search All Columns'
            />
          </Box>
        }
      />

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
                        {{
                          asc: <ChevronRight fontSize='1.25rem' className='-rotate-90' />,
                          desc: <ChevronRight fontSize='1.25rem' className='rotate-90' />
                        }[header.column.getIsSorted()] ?? null}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          {table.getFilteredRowModel().rows.length === 0 ? (
            <tbody>
              <tr>
                <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                  No data available
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          )}
        </table>
      </div>

      <Box display='flex' justifyContent='end' mt={4}>
        <Pagination count={10} page={page} onChange={handlePageChange} color='primary' />
      </Box>
    </Card>
  )
}

export default TicketList
