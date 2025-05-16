'use client'

// React Imports
import { useEffect, useState, useMemo, useRef } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import MenuItem from '@mui/material/MenuItem'


// Third-party Imports
import { rankItem } from '@tanstack/match-sorter-utils'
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
import { toast } from "react-toastify";

// Component Imports
import CustomTextField from '@core/components/mui/TextField'

// Service Imports
import DocumentTypeService from '@/services/employee/Master/DocumentTypeService'

// Hook Import
// import { useEmployeeForm } from '../../useEmployeeForm'

// Style Imports
import tableStyles from '@core/styles/table.module.css'
import { Box, Grid } from '@mui/material'
import { useEmployeeFormContext } from '@/contexts/EmployeeFormContext'
import { is } from 'valibot'

// Vars
const fuzzyFilter = (row, columnId, value, addMeta) => {
  const itemRank = rankItem(row.getValue(columnId), value)
  addMeta({ itemRank })
  return itemRank.passed
}

const columnHelper = createColumnHelper()

const DocumentTypeForm = ({ nextHandle , handleCancel }) => {
  const {
    documentFormData,
    documentErrors,
    handleDocumentChange,
    validateDocument,
    addDocument,
    removeDocument,
    updateDocument,
    documentList,
    isEditMode,
    resetForm,
    setDocumentFormData // Assuming you can expose this from your useEmployeeForm hook
  } = useEmployeeFormContext();
  const fileInputRef = useRef(null);


  const [loading, setLoading] = useState(false)
  const [documentTypeList, setDocumentTypeList] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [editIndex, setEditIndex] = useState(null)

  const columns = useMemo(
    () => [
      columnHelper.accessor('documentType', {
        header: 'Document Type',
        cell: ({ row }) => {
          const selectedDoc = documentTypeList.find(item => item._id === row.original.documentType)
          return (
            <Typography color="text.primary">
              {selectedDoc ? selectedDoc.name : 'Unknown'}
            </Typography>
          )
        }
      }),
      columnHelper.accessor('fileURL', {
        header: 'File URL',
        cell: ({ row }) => (
          <Typography color="text.primary">{row.original.fileURL}</Typography>
        )
      }),
      columnHelper.accessor('action', {
        header: 'Actions',
        cell: ({ row }) => (
          <div className="flex gap-2">
            <button
              onClick={() => {
                const data = row.original
                setDocumentFormData({
                  documentType: data.documentType,
                  fileURL: data.fileURL
                })
                console.log(row);

                setEditIndex(row.index)
              }}
              className="text-blue-500 tabler-edit text-xl cursor-pointer"
              title="Edit"
            />
            <button
              onClick={() => removeDocument(row.index)}
              className="text-red-500 tabler-trash text-xl cursor-pointer"
              title="Remove"
            />
          </div>
        ),
        enableSorting: false
      })
    ],
    [documentTypeList, removeDocument]
  )

  const table = useReactTable({
    data: documentList,
    columns,
    filterFns: {
      fuzzy: fuzzyFilter
    },
    state: {
      globalFilter
    },
    initialState: {
      pagination: {
        pageSize: 5
      }
    },
    globalFilterFn: fuzzyFilter,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getFacetedMinMaxValues: getFacetedMinMaxValues()
  })

  const fetchDocumentTypes = async () => {
    try {
      setLoading(true)
      const response = await DocumentTypeService.get()
      setDocumentTypeList(response.data)
    } catch (error) {
      console.error('Error fetching document types:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDocumentTypes()
  }, [])

  const handleAddOrUpdate = () => {
    if (validateDocument()) {
      if (editIndex !== null) {
        updateDocument(editIndex)
        setEditIndex(null)
      } else {
        addDocument()
      }
      fileInputRef.current.value = ''; // Clear the file input value
    }
  }

  const handleCancelEdit = () => {
    setEditIndex(null)
    setDocumentFormData({
      documentType: '',
      fileURL: ''
    })
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // Clear the file input value
    }
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('handleSubmit');
    if (!isEditMode && documentList.length === 0) {
      toast.error('Please add documents before proceeding.')
      return
    }
    e.preventDefault()
    nextHandle()
  }

  return (
    <Grid container spacing={4} component="form" onSubmit={handleSubmit} noValidate>
      <Grid item xs={12} >
        <Card sx={{ p: 4 }} >
          <Typography variant="h5" className="mb-4">
            {editIndex !== null ? 'Edit Document' : 'Add Documents'}
          </Typography>

          <CardContent className="flex flex-col sm:flex-row gap-4 flex-wrap items-start sm:items-center">
            <CustomTextField
              select
              fullWidth
              label="Document Type"
              value={documentFormData.documentType}
              onChange={e => handleDocumentChange('documentType', e.target.value)}
              error={!!documentErrors.documentType}
              helperText={documentErrors.documentType}
            >
              <MenuItem value="">Select Document Type</MenuItem>
              {documentTypeList.map(item => (
                <MenuItem key={item._id} value={item._id}>
                  {item.name}
                </MenuItem>
              ))}
            </CustomTextField>

            <CustomTextField
              fullWidth
              label="File URL"
              type="file"
              inputRef={fileInputRef}
              // value={documentFormData.fileURL}
              onChange={e => handleDocumentChange('fileURL', e.target.value)}
              error={!!documentErrors.fileURL}
              helperText={documentErrors.fileURL}
            />

            <div className="flex gap-2">
              <Button
                variant="contained"
                onClick={handleAddOrUpdate}
              >
                {editIndex !== null ? 'Update' : 'Add'}
              </Button>
              {editIndex !== null && (
                <Button variant="outlined" color="secondary" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12}>
        <Card>
          <div className="overflow-x-auto">
            <table className={tableStyles.table}>
              <thead>
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map(header => (
                      <th key={header.id}>
                        {flexRender(header.column.columnDef.header, header.getContext())}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getFilteredRowModel().rows.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length} className="text-center">
                      No documents added.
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

        </Card>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 5 }}>
          <Button className='m-2' onClick={() => { handleCancel(); resetForm() }} variant="outlined" color="primary">
            Cancel
          </Button>
          <Button className='m-2' type="submit" variant="contained" color="primary">
            Next
          </Button>
        </Box>
      </Grid>
    </Grid>
  )
}

export default DocumentTypeForm
