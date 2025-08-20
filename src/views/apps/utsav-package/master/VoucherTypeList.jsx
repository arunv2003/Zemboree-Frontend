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
  DialogTitle,
  DialogContent,
  Typography,
  Grid,
  useTheme,
  useMediaQuery,
  CircularProgress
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
import classnames from 'classnames'
import styles from '@core/styles/table.module.css'
import TablePagination from '@mui/material/TablePagination'
import TablePaginationComponent from '@components/TablePaginationComponent'
import voucherTypeService from '@/services/utsav-packages/voucherTypeService'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useForm } from 'react-hook-form'
import CustomTextField from '@/@core/components/mui/TextField'
import DeleteConfirmationDialog from '../../deleteConfirmation'
import ChevronRight from '@menu/svg/ChevronRight'

const columnHelper = createColumnHelper()

const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

// Debounced Input Component for better search performance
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
  }, [value, onChange, debounce])

  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

const VoucherTypePage = () => {
  const { hasPermission } = useAuth()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const isTablet = useMediaQuery(theme.breakpoints.down('md'))

  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [selectedVoucher, setSelectedVoucher] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const fetchVouchers = async () => {
    try {
      setIsLoading(true)
      const res = await voucherTypeService.getVocher()
      const vouchers = Array.isArray(res) ? res : res?.data || []
      const sorted = vouchers.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      setData(sorted)
    } catch {
      toast.error('Failed to load voucher types')
    } finally {
      setIsLoading(false)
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
        cell: info => (
          <Typography className='font-medium' color='text.primary'>
            {info.getValue()}
          </Typography>
        )
      }),
      columnHelper.display({
        id: 'actions',
        header: () => <div style={{ textAlign: 'right' }}>Actions</div>,
        cell: ({ row }) => (
          <div className='flex justify-end items-center'>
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
          </div>
        ),
        meta: { align: 'right' },
        enableSorting: false
      })
    ],
    [hasPermission]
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

  const AddVoucherForm = ({ onClose }) => {
    const {
      register,
      handleSubmit,
      formState: { errors, isValid, isSubmitting },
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

    const handleClose = () => {
      reset()
      onClose()
    }

    return (
      <>
        <DialogTitle variant='h5' sx={{ px: 0 }}>
          Add New Voucher Type
        </DialogTitle>

        <DialogContent sx={{ p: 0, pt: 2 }}>
          <Box component='form' onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <CustomTextField
                  fullWidth
                  label='Voucher Type *'
                  placeholder='Enter Voucher Type'
                  {...register('voucherType', { required: 'Voucher type is required' })}
                  error={!!errors.voucherType}
                  helperText={errors.voucherType?.message}
                  disabled={isSubmitting}
                />
              </Grid>

              <Grid item xs={12}>
                <Box display='flex' gap={2} flexDirection={{ xs: 'column', sm: 'row' }}>
                  <Button
                    fullWidth
                    variant='contained'
                    type='submit'
                    disabled={!isValid || isSubmitting}
                    sx={{ color: 'white' }}
                  >
                    {isSubmitting ? <CircularProgress size={24} color='inherit' /> : 'Add Voucher Type'}
                  </Button>
                  <Button 
                    fullWidth 
                    variant='outlined' 
                    onClick={handleClose} 
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
      </>
    )
  }

  const EditVoucherForm = ({ voucherTypeData, onClose }) => {
    const [voucherType, setVoucherType] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
      if (voucherTypeData) {
        setVoucherType(voucherTypeData.voucherType || '')
      }
    }, [voucherTypeData])

    const handleSubmit = async e => {
      e.preventDefault()
      setIsSubmitting(true)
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
      } finally {
        setIsSubmitting(false)
      }
    }

    const handleClose = () => {
      setVoucherType('')
      onClose()
    }

    return (
      <>
        <DialogTitle variant='h5' sx={{ px: 0 }}>
          Update Voucher Type
        </DialogTitle>

        <DialogContent sx={{ p: 0, pt: 2 }}>
          <Box component='form' onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <CustomTextField
                  fullWidth
                  label='Voucher Type *'
                  value={voucherType}
                  onChange={e => setVoucherType(e.target.value)}
                  placeholder='Enter Voucher Type'
                  disabled={isSubmitting}
                />
              </Grid>
              
              <Grid item xs={12}>
                <Box display='flex' gap={2} flexDirection={{ xs: 'column', sm: 'row' }}>
                  <Button 
                    fullWidth
                    variant='contained' 
                    type='submit' 
                    sx={{ color: 'white' }}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? <CircularProgress size={24} color='inherit' /> : 'Update Voucher Type'}
                  </Button>
                  <Button 
                    fullWidth 
                    variant='outlined' 
                    onClick={handleClose} 
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
      </>
    )
  }

  return (
    <Card>
      <CardHeader
        title={
          <Box
            display='flex'
            flexDirection={{ xs: 'column', sm: 'row' }}
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            justifyContent='space-between'
            flexWrap='wrap'
            gap={2}
            width='100%'
          >
            <Box sx={{ fontWeight: 600, fontSize: '1.25rem' }}>
              Voucher Type List
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 2,
                width: { xs: '100%', sm: 'auto' }
              }}
            >
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder='Search voucher types...'
                InputProps={{
                  startAdornment: (
                    <InputAdornment position='start'>
                      <Search size={20} />
                    </InputAdornment>
                  )
                }}
                sx={{ width: { xs: '100%', sm: '300px' } }}
              />

              {hasPermission('utsav_package_voucher_type_list:add') && (
                <Button
                  variant='contained'
                  onClick={() => setAddDialogOpen(true)}
                  sx={{ 
                    color: 'white', 
                    width: { xs: '100%', sm: 'auto' },
                    whiteSpace: 'nowrap'
                  }}
                >
                  Add Voucher Type
                </Button>
              )}
            </Box>
          </Box>
        }
      />

      <Box sx={{ overflowX: 'auto' }}>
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
                  {isLoading ? 'Loading...' : 'No voucher types found.'}
                </td>
              </tr>
            </tbody>
          ) : (
            <tbody>
              {table.getRowModel().rows.map(row => (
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
              ))}
            </tbody>
          )}
        </table>
      </Box>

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
        open={editDialogOpen}
        onClose={() => setEditDialogOpen(false)}
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', borderRadius: 3, p: 3 } }}
      >
        <DialogCloseButton onClick={() => setEditDialogOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <EditVoucherForm 
          voucherTypeData={selectedVoucher} 
          onClose={() => setEditDialogOpen(false)} 
        />
      </Dialog>

      {/* Add Dialog */}
      <Dialog
        fullWidth
        maxWidth='sm'
        open={addDialogOpen}
        onClose={() => setAddDialogOpen(false)}
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible', borderRadius: 3, p: 3 } }}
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
