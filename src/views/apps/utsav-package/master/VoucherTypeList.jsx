'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardHeader,
  TextField,
  InputAdornment,
  Stack,
  Dialog,
  Typography,
  Grid,
  useTheme,
  useMediaQuery
} from '@mui/material'
import { Search } from 'lucide-react'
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
import TablePagination from '@mui/material/TablePagination'
import TablePaginationComponent from '@components/TablePaginationComponent'
import voucherTypeService from '@/services/utsav-packages/voucherTypeService'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useForm } from 'react-hook-form'
import CustomTextField from '@/@core/components/mui/TextField'
import DeleteConfirmationDialog from '../../deleteConfirmation'

const columnHelper = createColumnHelper()

const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

const VoucherTypePage = () => {
  const { hasPermission } = useAuth()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [selectedVoucher, setSelectedVoucher] = useState(null)

  const fetchVouchers = async () => {
    try {
      const res = await voucherTypeService.getVocher()
      const vouchers = Array.isArray(res) ? res : res?.data || []
      const sorted = vouchers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      setData(sorted)
    } catch {
      toast.error('Failed to load voucher types')
    }
  }

  useEffect(() => {
    fetchVouchers()
  }, [])

  const handleDelete = async id => {
    try {
      await voucherTypeService.deleteVocher(id)
      toast.success('Voucher type deleted successfully')
      fetchVouchers()
    } catch {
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
          <div className='flex justify-end'>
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
              <DeleteConfirmationDialog
                itemName='Utsav Package Voucher Type'
                onConfirm={() => handleDelete(row.original._id)}
                icon={<i className='tabler-trash text-2xl text-error' />}
              />
            )}
            {/* {hasPermission('utsav_package_voucher_type_list:delete') && (
              <Button size='small' color='error' onClick={() => handleDelete(row.original._id)}>
                <i className='tabler-trash' />
              </Button>
            )} */}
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

  const AddVoucherForm = ({ onClose }) => {
    const {
      register,
      handleSubmit,
      formState: { errors, isValid },
      reset
    } = useForm({ mode: 'onChange' })

    const onSubmit = async formData => {
      try {
        await voucherTypeService.createVocher(formData)
        toast.success('Voucher Type Created Successfully')
        reset()
        onClose()
        fetchVouchers()
      } catch (error) {
        toast.error(error.response?.data?.message || error.message || 'Failed to create voucher type')
      }
    }

    return (
      <Box
        component='form'
        onSubmit={handleSubmit(onSubmit)}
        sx={{
          p: { xs: 3, sm: 4 },
          width: '100%'
        }}
      >
        <Typography variant='h4' mb={2} sx={{ fontWeight: 600 }}>
          Add New Voucher Type
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              label='Voucher Type'
              placeholder='Enter Voucher Type'
              {...register('voucherType', { required: 'Voucher type is required' })}
              error={!!errors.voucherType}
              helperText={errors.voucherType?.message}
            />
          </Grid>

          <Grid item xs={12} display='flex' justifyContent='flex-end'>
            <Button variant='contained' type='submit' disabled={!isValid} sx={{ color: 'white', minWidth: 150 }}>
              Add Voucher Type
            </Button>
          </Grid>
        </Grid>
      </Box>
    )
  }

  const EditVoucherForm = ({ voucherTypeData, onClose }) => {
    const [voucherType, setVoucherType] = useState('')

    useEffect(() => {
      if (voucherTypeData) {
        setVoucherType(voucherTypeData.voucherType || '')
      }
    }, [voucherTypeData])

    const handleSubmit = async e => {
      e.preventDefault()
      try {
        const updatedData = { voucherType }
        const result = await voucherTypeService.updateVoucher(voucherTypeData._id, updatedData)
        if (result.data?.message?.length) {
          result.data.message.forEach(msg => toast.error(msg))
        } else {
          toast.success('Voucher type updated successfully')
          fetchVouchers()
          onClose()
        }
      } catch (error) {
        toast.error(error?.response?.data?.message || 'Update failed')
      }
    }

    return (
      <Box component='form' onSubmit={handleSubmit} sx={{ p: 4 }}>
        <Typography variant='h5' mb={3}>
          Update Voucher Type
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              label='Voucher Type'
              value={voucherType}
              onChange={e => setVoucherType(e.target.value)}
              placeholder='Enter Voucher Type'
            />
          </Grid>
          <Grid item xs={12} display='flex' justifyContent='flex-end'>
            <Button variant='contained' type='submit' sx={{ color: 'white' }}>
              Update Voucher Type
            </Button>
          </Grid>
        </Grid>
      </Box>
    )
  }

  return (
    <Card sx={{ p: { xs: 1, sm: 2 } }}>
      <CardHeader
        title={<Typography variant='h5'>Voucher Type List</Typography>}
        action={
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems='center'>
            <TextField
              size='small'
              placeholder='Search'
              value={globalFilter}
              onChange={e => setGlobalFilter(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <Search />
                  </InputAdornment>
                )
              }}
              sx={{ minWidth: { xs: '100%', sm: 200 } }}
            />
            {hasPermission('utsav_package_voucher_type_list:add') && (
              <Button variant='contained' onClick={() => setAddDialogOpen(true)}>
                Add Voucher Type
              </Button>
            )}
          </Stack>
        }
      />

      <Box sx={{ overflowX: 'hidden' }}>
        <table className={styles.table}>
          <thead>
            {table.getHeaderGroups().map(headerGroup => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map(header => (
                  <th key={header.id}>{flexRender(header.column.columnDef.header, header.getContext())}</th>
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
                      style={{ textAlign: cell.column.columnDef.meta?.align === 'right' ? 'right' : 'left' }}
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
      </Box>

      <TablePagination
        component={() => <TablePaginationComponent table={table} />}
        count={table.getFilteredRowModel().rows.length}
        rowsPerPage={table.getState().pagination.pageSize}
        page={table.getState().pagination.pageIndex}
        onPageChange={(_, page) => table.setPageIndex(page)}
      />

      <Dialog
        fullWidth
        maxWidth='sm'
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        PaperProps={{ sx: { p: 0, m: 0, overflow: 'visible' } }}
      >
        <DialogCloseButton onClick={() => setEditDialogOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <EditVoucherForm voucherTypeData={selectedVoucher} onClose={() => setEditDialogOpen(false)} />
      </Dialog>

      <Dialog
        fullWidth
        maxWidth='sm'
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        PaperProps={{ sx: { p: 0, m: 0, overflow: 'visible' } }}
      >
        <DialogCloseButton onClick={() => setAddDialogOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <AddVoucherForm onClose={() => setAddDialogOpen(false)} />
      </Dialog>
    </Card>
  )
}

export default VoucherTypePage
