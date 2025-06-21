'use client'

import { useEffect, useState } from 'react'
import gender from '@/services/customers/gender'

// MUI Imports
import {
  Card,
  CardHeader,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Chip
} from '@mui/material'

// Table Imports
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable
} from '@tanstack/react-table'

// Style Imports
import styles from '@core/styles/table.module.css'

import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import Tooltip from '@mui/material/Tooltip';
import Grid from '@mui/material/Grid2'
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'

const columnHelper = createColumnHelper()

const ColumnVisibility = ({ genderData = [], onSuccess }) => {
  const [data, setData] = useState([])
  const { hasPermission } = useAuth();

  useEffect(() => {
    if (JSON.stringify(data) !== JSON.stringify(genderData)) {
      setData(genderData)
    }
  }, [genderData])


  const productStatusObj = {
    // PENDING: { title: 'Pending', color: 'warning' },
    ACTIVE: { title: 'Active', color: 'success' },
    INACTIVE: { title: 'Inactive', color: 'error' },
  }

  const [columnVisibility, setColumnVisibility] = useState({})
  const [editRow, setEditRow] = useState({
    name: '',
    status: ''
  })

  const [open, setOpen] = useState(false)

  const handleEdit = (row) => {
    setEditRow(row)
    setOpen(true)
  }

  const handleDelete = async (rowId) => {
    const result = await gender.deleteGender(rowId)
    onSuccess()
    toast.success(result.message)
  }

  const handleSave = async () => {
    const result = await gender.updategender(editRow)
    setData(result)
    onSuccess()
    toast.success(result.message)
    setOpen(false)
  }

  const handleChange = (field, value) => {
    setEditRow(prev => ({ ...prev, [field]: value }))
  }






  const columns = [
    columnHelper.accessor('image', {
      header: 'Image',
      cell: info => (
        <img
          src={info.getValue()}
          alt='avatar'
          width={40}
          height={40}
          style={{ borderRadius: '50%' }}
        />
      )
    }),
    columnHelper.accessor('name', {
      header: 'Name',
      cell: info => info.getValue()
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: ({ row }) => {
        const statusValue = row.original.status;
        const status = statusValue ? productStatusObj[statusValue] : null;

        if (!status) return null; // or return some default component

        return (
          <Chip
            label={status.title}
            variant='tonal'
            color={status.color}
            size='small'
          />
        )
      }
    }),
    columnHelper.display({
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <div className='flex items-center gap-4'>
          {hasPermission("user_user_master:edit") && <Tooltip title="Edit" placement="top-end">
            <i
              className='tabler-edit text-blue-600 text-2xl cursor-pointer'
              onClick={() => handleEdit(row.original)}
            />
          </Tooltip>}

          {hasPermission("user_user_master:delete") && <Tooltip title="Delete" placement="top-end">
            <i
              className='tabler-trash text-red-500 text-2xl cursor-pointer'
              onClick={() => handleDelete(row.original._id)}
            />
          </Tooltip>}


        </div>
      )
    })
  ]

  const table = useReactTable({
    data,
    columns,
    state: { columnVisibility },
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel()
  })

  return (
    <>
      <Card className='shadow-none'>
        <div className='overflow-x-auto'>
          <table className={styles.table}>
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map(header => (
                    <th key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr key={row.id}>
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Edit Modal */}
      <Dialog
        open={open}
        maxWidth='md'
        scroll='body'
        sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
      >
        <DialogCloseButton disableRipple onClick={() => setOpen(false)}>
          <i className='tabler-x' />
        </DialogCloseButton>

        <DialogTitle>Edit Gender</DialogTitle>
        <DialogContent className='w-[400px]'>
          <TextField
            margin='dense'
            label='Name'
            fullWidth
            value={editRow.name}
            placeholder='Interest'
            onChange={e => handleChange('name', e.target.value)}
          />

          {editRow && (
            <FormControl fullWidth style={{ marginTop: '1rem' }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={editRow.status}
                label='Status'
                onChange={e => handleChange('status', e.target.value)}
              >
                <MenuItem value='INACTIVE'>Inactive</MenuItem>
                <MenuItem value='ACTIVE'>Active</MenuItem>
              </Select>
            </FormControl>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant='contained' onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default ColumnVisibility
