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
  Typography,
  Grid,
  Container,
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
import classnames from 'classnames'
import ChevronRight from '@menu/svg/ChevronRight'
import TablePagination from '@mui/material/TablePagination'
import TablePaginationComponent from '@components/TablePaginationComponent'
import voucherTypeService from '@/services/utsav-packages/voucherTypeService'
import VoucherEdit from '@/components/dialogs/voucher-type-list/voucher-edit'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useForm } from 'react-hook-form'
import CustomTextField from '@/@core/components/mui/TextField'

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
  const isTablet = useMediaQuery(theme.breakpoints.down('md'))
  
  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [selectedVoucher, setSelectedVoucher] = useState(null)
  const [addDialogOpen, setAddDialogOpen] = useState(false)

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
              <Button size='small' onClick={() => {
                setSelectedVoucher(row.original)
                setEditDialogOpen(true)
              }}>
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

  const CouponType = ({ onClose }) => {
    const { register, handleSubmit, formState: { errors, isValid }, reset } = useForm({ mode: 'onChange' })

    const onSubmit = async formData => {
      try {
        await voucherTypeService.createVocher(formData)
        toast.success('Voucher Type Created Successfully')
        reset()
        onClose()
        fetchVouchers()
      } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || 'Failed to create voucher type'
        toast.error(errorMessage)
      }
    }

    return (
      <Container maxWidth='sm' sx={{ mt: 0, mb: 0 }}>
        <Card sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography variant='h5' sx={{ mb: 3 }}>Add New Voucher Type</Typography>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={2} alignItems='center'>
              <Grid item xs={12} sm={8}>
                <CustomTextField
                  fullWidth
                  label='Enter Voucher Type'
                  {...register('voucherType', { required: 'Voucher type is required' })}
                  placeholder='ENTER DISCOUNT CODE'
                  error={!!errors.voucherType}
                  helperText={errors.voucherType?.message}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    variant='contained'
                    type='submit'
                    disabled={!isValid}
                    sx={{ 
                      height: '40px', 
                      minWidth: { xs: '100%', sm: 'auto' }, 
                      whiteSpace: 'nowrap', 
                      mt: { xs: 0, sm: 4 } 
                    }}
                  >
                    Add Voucher Type
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </Card>
      </Container>
    )
  }

  return (
    <Card sx={{ p: { xs: 1, sm: 2 } }}>
      <CardHeader
        title='Voucher Type List'
        action={
          <Stack 
            direction={{ xs: 'column', sm: 'row' }} 
            spacing={2} 
            alignItems='center'
            sx={{ width: { xs: '100%', sm: 'auto' } }}
          >
            <TextField
              size='small'
              placeholder='Search'
              value={globalFilter}
              onChange={e => setGlobalFilter(e.target.value)}
              sx={{ 
                minWidth: { xs: '100%', sm: 200 },
                maxWidth: { xs: '100%', sm: 300 }
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <Search />
                  </InputAdornment>
                )
              }}
            />
            {hasPermission('utsav_package_voucher_type_list:add') && (
              <Button 
                variant='contained' 
                onClick={() => setAddDialogOpen(true)}
                sx={{ 
                  minWidth: { xs: '100%', sm: 'auto' },
                  whiteSpace: 'nowrap'
                }}
              >
                Add Voucher Type
              </Button>
            )}
          </Stack>
        }
        sx={{
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'stretch', sm: 'center' },
          '& .MuiCardHeader-action': {
            mt: { xs: 2, sm: 0 },
            alignSelf: { xs: 'stretch', sm: 'center' }
          }
        }}
      />

      <Box className='overflow-x-auto'>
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
                            {header.column.getIsSorted() === 'asc' ? (
                              <ChevronRight className='-rotate-90' />
                            ) : (
                              <ChevronRight className='rotate-90' />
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
                    <td key={cell.id} style={{ textAlign: cell.column.columnDef.meta?.align === 'right' ? 'right' : 'left' }}>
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
        sx={{
          '& .MuiTablePagination-toolbar': {
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: { xs: 1, sm: 0 }
          },
          '& .MuiTablePagination-spacer': {
            display: { xs: 'none', sm: 'block' }
          }
        }}
      />

      <Dialog 
        fullWidth 
        maxWidth='sm' 
        scroll='body' 
        open={editDialogOpen} 
        onClose={() => setEditDialogOpen(false)} 
        sx={{ 
          '& .MuiDialog-paper': { 
            overflow: 'visible',
            m: { xs: 1, sm: 2 }
          } 
        }}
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

      <Dialog 
        fullWidth 
        maxWidth='sm' 
        scroll='body' 
        open={addDialogOpen} 
        onClose={() => setAddDialogOpen(false)} 
        sx={{ 
          '& .MuiDialog-paper': { 
            overflow: 'visible',
            m: { xs: 1, sm: 2 }
          } 
        }}
      >
        <DialogCloseButton onClick={() => setAddDialogOpen(false)} disableRipple>
          <i className='tabler-x' />
        </DialogCloseButton>
        <CouponType onClose={() => setAddDialogOpen(false)} />
      </Dialog>
    </Card>
  )
}

export default VoucherTypePage
