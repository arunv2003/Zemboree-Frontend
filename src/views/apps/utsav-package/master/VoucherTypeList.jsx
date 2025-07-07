'use client'

import { useEffect, useMemo, useState } from 'react'
import { Button, TextField, CardHeader, InputAdornment, Stack, Box, Dialog, DialogTitle } from '@mui/material'
import { Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'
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
import styles from '@core/styles/table.module.css'
import classnames from 'classnames'
import ChevronRight from '@menu/svg/ChevronRight'
import TablePagination from '@mui/material/TablePagination'
import TablePaginationComponent from '@components/TablePaginationComponent'
import voucherTypeService from '@/services/utsav-packages/voucherTypeService'
import VoucherEdit from '@/components/dialogs/voucher-type-list/voucher-edit'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'

const columnHelper = createColumnHelper()

const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

const VoucherTypePage = () => {
  const router = useRouter()
  const { hasPermission } = useAuth()
  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [selectedVoucher, setSelectedVoucher] = useState(null)

  const fetchVouchers = async () => {
    try {
      const res = await voucherTypeService.getVocher()
      const vouchers = Array.isArray(res) ? res : res?.data || []
      const sorted = vouchers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      setData(sorted)
    } catch (error) {
      toast.error('Failed to load voucher types')
    }
  }

  useEffect(() => {
    fetchVouchers()
  }, [])

  const handleAdd = () => {
    router.push('/en/apps/utsav-package/coupan-type')
  }

  const handleDelete = async id => {
    try {
      await voucherTypeService.deleteVocher(id)
      toast.success('Voucher type deleted successfully')
      fetchVouchers()
    } catch (error) {
      toast.error('Failed to delete voucher type')
    }
  }

  const columns = useMemo(
    () => [
      columnHelper.accessor('voucherType', {
        header: 'Voucher Type',
        cell: info => info.getValue()
      }),
      columnHelper.display({
        id: 'actions',
        header: () => <div style={{ textAlign: 'right' }}>Actions</div>,
        cell: ({ row }) => (
          <div className='flex justify-end gap-2'>
            {hasPermission('utsav_package_voucher_type_list:edit') && (
              <Button
                size='small'
                onClick={() => {
                  setSelectedVoucher(row.original)
                  setEditDialogOpen(true)
                }}
              >
                <i className='tabler-edit' />
              </Button>
            )}
            {hasPermission('utsav_package_voucher_type_list:delete') && (
              <Button size='small' color='error' onClick={() => handleDelete(row.original._id)}>
                <i className='tabler-trash' />
              </Button>
            )}
          </div>
        ),
        meta: { align: 'right' }
      })
    ],
    [hasPermission]
  )

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: fuzzyFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  })

  return (
    <div>
      {/* Header */}
      <Box sx={{ borderBottom: '1px solid #e0e0e0', pb: 2, mt: 3, px: 2 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          alignItems='center'
          justifyContent='space-between'
          flexWrap='wrap'
        >
          <CardHeader className='p-0' title='Voucher Type List' />
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            alignItems='center'
            justifyContent='flex-end'
            width={{ xs: '100%', sm: 'auto' }}
          >
            <TextField
              size='small'
              placeholder='Search'
              value={globalFilter}
              onChange={e => setGlobalFilter(e.target.value)}
              sx={{ minWidth: 200 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <Search />
                  </InputAdornment>
                )
              }}
            />
            {hasPermission('utsav_package_voucher_type_list:add') && (
              <Button onClick={handleAdd} variant='contained' size='medium'>
                Add Voucher Type
              </Button>
            )}
          </Stack>
        </Stack>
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
                        {header.column.getIsSorted() && (
                          <>
                            {header.column.getIsSorted() === 'asc' && (
                              <ChevronRight fontSize='1.25rem' className='-rotate-90' />
                            )}
                            {header.column.getIsSorted() === 'desc' && (
                              <ChevronRight fontSize='1.25rem' className='rotate-90' />
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <td
                      key={cell.id}
                      style={{
                        textAlign: cell.column.columnDef.meta?.align === 'right' ? 'right' : 'left'
                      }}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className='text-center'>
                  No voucher types found.
                </td>
              </tr>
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

      {/* Edit Dialog */}
      <Dialog
        fullWidth
        maxWidth='sm'
        scroll='body'
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
      >
        <DialogCloseButton onClick={() => setEditDialogOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>

        <DialogTitle className='text-center'>Update Voucher Type</DialogTitle>

        <VoucherEdit
          voucherTypeData={selectedVoucher}
          onClose={() => setEditDialogOpen(false)}
          fetchVoucherTypes={fetchVouchers}
        />
      </Dialog>
    </div>
  )
}

export default VoucherTypePage
