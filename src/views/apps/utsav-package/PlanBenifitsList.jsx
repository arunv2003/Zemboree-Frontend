'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Card,
  CardHeader,
  Typography,
  Button,
  Box,
  TablePagination,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem
} from '@mui/material'
import { useRouter } from 'next/navigation'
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
import styles from '@core/styles/table.module.css'
import benefitsService from '@/services/utsav-packages/benifits.Service'
import DeleteConfirmationDialog from '../deleteConfirmation'

const columnHelper = createColumnHelper()

const PlanBenefitsList = () => {
  const router = useRouter()
  const [globalFilter, setGlobalFilter] = useState('')
  const [data, setData] = useState([])

  //  Edit Dialog State
  const [openEdit, setOpenEdit] = useState(false)
  const [editRow, setEditRow] = useState(null)

  //  Fetch packages on mount
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await benefitsService.getBenefits()
        if (Array.isArray(response)) setData(response)
        else if (response?.data && Array.isArray(response.data)) setData(response.data)
        else if (response?.result && Array.isArray(response.result)) setData(response.result)
        else setData([])
      } catch (error) {
        console.error('Error fetching packages:', error)
        setData([])
      }
    }
    fetchPackages()
  }, [])

  //  Delete
  const handleDelete = async id => {
    const res = await benefitsService.deleteBenefits(id)
    if (res) setData(prev => prev.filter(item => item._id !== id))
  }

  //  Open Edit Dialog (load full record from backend)
  const handleEditClick = async row => {
    try {
      const response = await benefitsService.updateBenefits(row._id)
      setEditRow(response.data) // full record including choosePackage
      setOpenEdit(true)
    } catch (error) {
      console.error('Error loading benefit:', error)
    }
  }

  //  Save edited benefit
  const handleEditSave = async () => {
    if (!editRow) return

    try {
      const payload = {
        title: editRow.title,
        subTitle: editRow.subTitle,
        image: editRow.image,
        choosePackage: editRow.choosePackage || []
      }

      const res = await benefitsService.updateBenefits(editRow._id, payload)
      if (res) {
        setData(prev => prev.map(item => (item._id === editRow._id ? res.data : item)))
      }
    } catch (error) {
      console.error('Error updating benefit:', error)
    } finally {
      setOpenEdit(false)
    }
  }

  const hasPermission = () => true

  // Table columns
  const columns = useMemo(
    () => [
      columnHelper.accessor('image', {
        header: 'Image',
        cell: info => (
          <img
            src={info.getValue()}
            alt='Image'
            width={60}
            height={60}
            style={{ objectFit: 'cover', borderRadius: 8 }}
          />
        )
      }),
      columnHelper.accessor('choosePackage', {
        header: 'Choose Package',
        cell: info => info.getValue()
      }),
      columnHelper.accessor('title', {
        header: 'Title',
        cell: info => info.getValue()
      }),
      columnHelper.accessor('subTitle', {
        header: 'Sub Title',
        cell: info => info.getValue()
      }),
      columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <div className='flex items-center gap-2'>
            {hasPermission('utsav_package_utsav_packages_list:edit') && (
              <Button size='small' onClick={() => handleEditClick(row.original)}>
                <i className='tabler-edit' />
              </Button>
            )}

            <DeleteConfirmationDialog
              itemName='Benefit'
              onConfirm={() => handleDelete(row.original._id)}
              icon={<i className='tabler-trash text-2xl text-error' />}
            />
          </div>
        )
      })
    ],
    []
  )

  const table = useReactTable({
    data,
    columns,
    filterFns: {
      fuzzy: (row, columnId, value, addMeta) => {
        const itemRank = rankItem(row.getValue(columnId), value)
        addMeta({ itemRank })
        return itemRank.passed
      }
    },
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: 'fuzzy',
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel()
  })

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Plan Benefits</Typography>}
        action={
          <Box sx={{ display: 'flex', gap: 2 }}>
            <CustomTextField
              value={globalFilter ?? ''}
              onChange={e => setGlobalFilter(e.target.value)}
              placeholder='Search...'
              sx={{ minWidth: 200 }}
            />
            <Button variant='contained' onClick={() => router.push('/en/apps/utsav-package/plan-benifits')}>
              Add Plan Benefit
            </Button>
          </Box>
        }
      />

      <div className='overflow-x-auto'>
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
            {table.getRowModel().rows.length === 0 ? (
              <tr>
                <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
                  No benefits available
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

      {/* 🔹 Edit Dialog */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth>
        <DialogTitle>Edit Benefit</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <CustomTextField
            label='Title'
            value={editRow?.title || ''}
            onChange={e => setEditRow({ ...editRow, title: e.target.value })}
          />
          <CustomTextField
            label='Sub Title'
            value={editRow?.subTitle || ''}
            onChange={e => setEditRow({ ...editRow, subTitle: e.target.value })}
          />
          {/* Show Image only */}
          {editRow?.image && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <img
                src={editRow.image}
                alt='Benefit'
                style={{ width: 150, height: 150, objectFit: 'cover', borderRadius: 8 }}
              />
            </Box>
          )}

          <CustomTextField
            select
            label='Choose Package'
            value={editRow?.choosePackage?.[0] || ''}
            onChange={e => setEditRow({ ...editRow, choosePackage: [e.target.value] })}
          ></CustomTextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button variant='contained' onClick={handleEditSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  )
}

export default PlanBenefitsList
