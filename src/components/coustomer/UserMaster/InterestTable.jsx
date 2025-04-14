'use client'

import { useState } from 'react'

// MUI Imports
import {
  Card,
  CardHeader,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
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

// Sample Data
const defaultData = [
  { id: 1, image: '/images/avatars/1.png', name: 'John Doe', status: 'Active' },
  { id: 2, image: '/images/avatars/2.png', name: 'Jane Smith', status: 'Inactive' },
  { id: 3, image: '/images/avatars/3.png', name: 'Alice Brown', status: 'Inactive' },
  { id: 4, image: '/images/avatars/4.png', name: 'Bob White', status: 'Active' }
]

const columnHelper = createColumnHelper()

const ColumnVisibility = () => {
  const [data, setData] = useState(defaultData)
  const [columnVisibility, setColumnVisibility] = useState({})
  const [editRow, setEditRow] = useState(null)
  const [open, setOpen] = useState(false)

  const handleEdit = row => {
    setEditRow(row)
    setOpen(true)
  }

  const handleDelete = rowId => {
    setData(prev => prev.filter(row => row.id !== rowId))
  }

  const handleSave = () => {
    setData(prev => prev.map(item => (item.id === editRow.id ? editRow : item)))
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
      cell: info => (
        <span
          style={{
            color: info.getValue()==='Active' ? '#10b981' : '#ef4444',
            fontWeight: 500,
            backgroundColor:info.getValue() === 'Active' ? '#d1fae5' : '#fee2e2',
            padding: '4px 0',
            borderRadius: '4px',
            width: '80px',
            textAlign: 'center',
            display: 'inline-block',
            cursor: 'default'
          }}
        >
          {info.getValue()}
        </span>
      )
    }),
    columnHelper.display({
      id: 'action',
      header: 'Action',
      cell: ({ row }) => (
        <div className='flex items-center gap-4'>
          <i
            className='tabler-edit text-blue-600 text-2xl cursor-pointer'
            onClick={() => handleEdit(row.original)}
          />
          <i
            className='tabler-trash text-red-500 text-2xl cursor-pointer'
            onClick={() => handleDelete(row.original.id)}
          />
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
      <Card>
        <CardHeader title='Interest List' />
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
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth='sm' fullWidth>
        <DialogTitle>Edit Interest</DialogTitle>
        <DialogContent>
          {editRow && (
            <>
              <TextField
                margin='dense'
                label='Name'
                fullWidth
                value={editRow.name}
                placeholder='Interest'
                onChange={e => handleChange('name', e.target.value)}
              />
              <label style={{ marginTop: '1rem', display: 'block', fontWeight: 500 }}>Status</label>
              <select
                value={editRow.status}
                onChange={e => handleChange('status', e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  marginTop: '0.5rem'
                }}
              >
                <option value='Active'>Active</option>
                <option value='Inactive'>Inactive</option>
              </select>
            </>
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
