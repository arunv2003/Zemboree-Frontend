'use client'

import { useEffect, useMemo, useState } from 'react'

import Link from 'next/link'
import { useParams } from 'next/navigation'

import {
  Card,
  Divider,
  Button,
  MenuItem,
  IconButton,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material'

import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
  getPaginationRowModel,
  getSortedRowModel
} from '@tanstack/react-table'

import { rankItem } from '@tanstack/match-sorter-utils'
import classnames from 'classnames'

import CustomTextField from '@core/components/mui/TextField'
import TablePaginationComponent from '@components/TablePaginationComponent'
import { getLocalizedUrl } from '@/utils/i18n'
import tableStyles from '@core/styles/table.module.css'
import EditUserDetail from '@/views/apps/coustomers/EditUserDetail'

import UserDetails from '@/views/apps/coustomers/UserDetail'

const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)

  addMeta({ itemRank })

  return itemRank.passed
}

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

const ProductListTable = ({ productData = [] }) => {
  const [rowSelection, setRowSelection] = useState({})
  const [data, setData] = useState(productData)
  const [globalFilter, setGlobalFilter] = useState('')
  const { lang: locale } = useParams()

  // Modal state
  const [modalOpen, setModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('view') //View
  const [selectedUser, setSelectedUser] = useState(null)

  const [EditModalOpen, setEditModalOpen] = useState(false)
  const [EditModalMode, setEditModalMode] = useState('edit') // or 'edit'
  const [EditSelectedUser, setEditSelectedUser] = useState(null)

  useEffect(() => {
    setData(productData)
  }, [productData])

  const columns = useMemo(() => {
    const columnHelper = createColumnHelper()

    return [
      columnHelper.accessor('userId', {
        header: 'User Id',
        cell: ({ row }) => (
          <div className='flex items-center gap-4'>
            <Typography className='font-medium' color='text.primary'>
              {row.original.userId}
            </Typography>
          </div>
        )
      }),
      columnHelper.accessor('userName', {
        header: 'Name',
        cell: ({ row }) => (
          <Typography className='font-medium' color='text.primary'>
            {row.original.userName}
          </Typography>
        )
      }),
      columnHelper.accessor('email', {
        header: 'Email',
        cell: ({ row }) => <Typography color='text.primary'>{row.original.email}</Typography>
      }),
      columnHelper.accessor('mobile', {
        header: 'Mobile',
        cell: ({ row }) => <Typography>{row.original.mobile}</Typography>
      }),
      columnHelper.accessor('source', {
        header: 'Source',
        cell: ({ row }) => <Typography>{row.original.source}</Typography>
      }),
      columnHelper.accessor('createdAt', {
        header: 'Created At',
        cell: ({ row }) => <Typography>{row.original.createdAt}</Typography>
      }),
      columnHelper.accessor('lastActive', {
        header: 'Last Active',
        cell: ({ row }) => <Typography>{row.original.lastActive}</Typography>
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: ({ row }) => {
          const status = row.original.status

          return (
            <Typography
              className={
                status === 'Active'
                  ? 'bg-[#d1fae5] text-center text-[#10b981] px-2 py-1 rounded'
                  : 'bg-[#fee2e2] text-[#ef4444] px-2 py-1 text-center rounded'
              }
            >
              {status}
            </Typography>
          )
        }
      }),
      columnHelper.accessor('actions', {
        header: 'Actions',
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            <IconButton
              onClick={() => {
                setModalMode('view')
                setSelectedUser(row.original)
                setModalOpen(true)
              }}
            >
              <i className='tabler-eye text-green-500 text-2xl cursor-pointer' />
            </IconButton>
            <IconButton
              onClick={() => {
                setEditModalMode('edit')
                setEditSelectedUser(row.original)
                setEditModalOpen(true)
              }}
            >
              <i className='tabler-edit text-blue-600 text-2xl cursor-pointer' />
            </IconButton>
            <IconButton>
              <i className='tabler-trash text-red-500 text-2xl cursor-pointer' />
            </IconButton>
          </div>
        ),
        enableSorting: false
      })
    ]
  }, [])

  const table = useReactTable({
    data,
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

  return (
    <Card>
      <Divider />
      <div className='flex flex-wrap justify-between gap-4 p-6'>
        <DebouncedInput
          value={globalFilter ?? ''}
          onChange={value => setGlobalFilter(String(value))}
          placeholder='Search User'
          className='max-sm:is-full'
        />
        <div className='flex flex-wrap items-center max-sm:flex-col gap-4 max-sm:is-full is-auto'>
          <CustomTextField
            select
            value={table.getState().pagination.pageSize}
            onChange={e => table.setPageSize(Number(e.target.value))}
            className='flex-auto is-[70px] max-sm:is-full'
          >
            <MenuItem value='10'>10</MenuItem>
            <MenuItem value='25'>25</MenuItem>
            <MenuItem value='50'>50</MenuItem>
          </CustomTextField>
          <Button
            color='secondary'
            variant='tonal'
            className='max-sm:is-full is-auto'
            startIcon={<i className='tabler-upload' />}
          >
            Export
          </Button>
        </div>
      </div>

      <div className='overflow-x-auto'>
        <table className={tableStyles.table}>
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
                          asc: <i className='tabler-chevron-up text-xl' />,
                          desc: <i className='tabler-chevron-down text-xl' />
                        }[header.column.getIsSorted()] ?? null}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map(row => (
                <tr key={row.id} className={classnames({ selected: row.getIsSelected() })}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className='text-center'>
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      <Dialog open={modalOpen} onClose={() => setModalOpen(false)} maxWidth='md' fullWidth>
        {/* <DialogTitle>{modalMode === 'view' ? 'View User' : 'Edit User'}</DialogTitle> */}
        <DialogContent
          dividers
          sx={{
            maxHeight: '70vh', // Adjust the height as needed
            overflowY: 'auto'
          }}
        >
          <UserDetails />
        </DialogContent>
        <DialogActions className='mt-3'>
          <Button onClick={() => setModalOpen(false)}>Close</Button>
          {modalMode === 'edit' && <Button variant='contained'>Save</Button>}
        </DialogActions>
      </Dialog>

      <Dialog open={EditModalOpen} onClose={() => setEditModalOpen(false)} maxWidth='md' fullWidth>
        <DialogContent
          dividers
          sx={{
            maxHeight: '90vh', // Adjust the height as needed
            overflowY: 'auto',
            width:'full'

          }}
        >
          <EditUserDetail />
        </DialogContent>

        <DialogActions className='mt-3'>
          <Button onClick={() => setEditModalOpen(false)}>Close</Button>
          {modalMode === 'edit' && <Button variant='contained'>Save</Button>}
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default ProductListTable
