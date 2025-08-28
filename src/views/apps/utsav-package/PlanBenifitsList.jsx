'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Card,
  CardHeader,
  Typography,
  Button,
  Box,
  Dialog,
  CircularProgress,
  TablePagination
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
import { toast } from 'react-toastify'
import classnames from 'classnames'
import ChevronRight from '@menu/svg/ChevronRight'
import TablePaginationComponent from '@components/TablePaginationComponent'
import CustomTextField from '@core/components/mui/TextField'
import styles from '@core/styles/table.module.css'
import benefitsService from '@/services/utsav-packages/benifits.Service'
import DeleteConfirmationDialog from '../deleteConfirmation'
import PlanBenifitsEdit from '@/components/dialogs/plan-benfit/Plan-Benfits-edit'
import { useAuth } from '@/contexts/AuthContext'

const columnHelper = createColumnHelper()

// ✅ Debounced search input (same as Utsav Packages)
const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => setValue(initialValue), [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value])

  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

const PlanBenefitsList = () => {
  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [openAdd, setOpenAdd] = useState(false)
  const [openEdit, setOpenEdit] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const { hasPermission } = useAuth()

  // ✅ Fetch Benefits
  const fetchPackages = async () => {
    try {
      setLoading(true)
      const response = await benefitsService.getBenefits()

      let benefits = []
      if (Array.isArray(response)) benefits = response
      else if (response?.data) benefits = response.data
      else if (response?.result) benefits = response.result

      benefits.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      setData(benefits)
    } catch (error) {
      console.error('Fetch error:', error)
      toast.error(error.message || 'Failed to fetch benefits')
      setData([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPackages()
  }, [])

  // ✅ Delete
  const handleDelete = async id => {
    const res = await benefitsService.deleteBenefits(id)
    if (res) setData(prev => prev.filter(item => item._id !== id))
  }

  // ✅ Edit
  const handleEdit = id => {
    const itemToEdit = data.find(item => item._id === id)
    if (itemToEdit) {
      setSelectedItem(itemToEdit)
      setOpenEdit(true)
    }
  }

  const handleEditClose = () => {
    setOpenEdit(false)
    setSelectedItem(null)
  }

  const handleSuccess = () => {
    handleEditClose()
    setOpenAdd(false)
    fetchPackages()
  }

  // ✅ Columns
  const columns = useMemo(
    () => [
      columnHelper.accessor('image', {
        header: 'Image',
        cell: info => (
          <img
            src={info.getValue()}
            alt='Image'
            width={35}
            height={35}
            style={{ objectFit: 'cover', borderRadius: 8 }}
          />
        )
      }),
      columnHelper.accessor('choosePackage', {
        header: 'Choose Package',
        cell: info => <Typography variant='body2'>{info.getValue()?.title}</Typography>
      }),
      columnHelper.accessor('title', {
        header: 'Title',
        cell: info => <Typography variant='body2'>{info.getValue()}</Typography>
      }),
      columnHelper.accessor('subTitle', {
        header: 'Sub Title',
        cell: info => (
          <Typography
            variant='body2'
            sx={{ maxWidth: 300, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            {info.getValue()}
          </Typography>
        )
      }),
      columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            {hasPermission('utsav_package_master:edit') && (
              <Button size='small' onClick={() => handleEdit(row.original._id)}>
                <i className='tabler-edit' />
              </Button>
            )}
            {hasPermission('utsav_package_master:delete') && (
              <DeleteConfirmationDialog
                itemName='Benefit'
                onConfirm={() => handleDelete(row.original._id)}
                icon={<i className='tabler-trash text-2xl text-error' />}
              />
            )}
          </div>
        )
      })
    ],
    [hasPermission, data]
  )

  // ✅ Table instance
  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  })

  if (loading) {
    return (
      <Box display='flex' justifyContent='center' alignItems='center' height='50vh'>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Card>
      {/* ✅ Header (same as UtsavPackages) */}
      <CardHeader
        title={<Typography variant='h4'>Plan Benefits</Typography>}
        action={
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap',
              flexDirection: { xs: 'column', sm: 'row' },
              width: { xs: '100%', sm: 'auto' },
              justifyContent: { xs: 'stretch', sm: 'flex-end' }
            }}
          >
            <DebouncedInput
              value={globalFilter ?? ''}
              onChange={value => setGlobalFilter(String(value))}
              placeholder='Search benefits...'
              sx={{ minWidth: { xs: '100%', sm: 200 }, maxWidth: { xs: '100%', sm: 300 } }}
            />
            {hasPermission('utsav_package_master:add') && (
              <Button
                variant='contained'
                onClick={() => setOpenAdd(true)}
                sx={{ color: 'white', width: { xs: '100%', sm: 'auto' } }}
              >
                Add Benefit
              </Button>
            )}
          </Box>
        }
      />

      {/* ✅ Table (same style as UtsavPackages) */}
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
            {table.getRowModel().rows.length > 0 ? (
              table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className='text-center py-4'>
                  No benefits found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ✅ Add & Edit Dialogs */}
      <Dialog open={openAdd} onClose={() => setOpenAdd(false)} maxWidth='md' fullWidth>
        <PlanBenifitsEdit onClose={() => setOpenAdd(false)} onSuccess={handleSuccess} />
      </Dialog>
      <Dialog open={openEdit} onClose={handleEditClose} maxWidth='md' fullWidth>
        <PlanBenifitsEdit onClose={handleEditClose} editData={selectedItem} onSuccess={handleSuccess} />
      </Dialog>

      {/* ✅ Pagination */}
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

export default PlanBenefitsList
