'use client'

// React Imports
import { useEffect, useState, useMemo } from 'react'

// MUI Imports
import {
  Card,
  CardContent,
  Button,
  Typography,
  TablePagination,
  MenuItem,
  Grid,
  Box,
  CircularProgress,
  Chip,
  Stack,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Dialog
} from '@mui/material'

// Table & Utils
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel
} from '@tanstack/react-table'

import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'

// Component Imports
import CustomTextField from '@/@core/components/mui/TextField'
import TablePaginationComponent from '@components/TablePaginationComponent'
import faqsService from '@/services/utsav-packages/faqs.Service'
import DeleteConfirmationDialog from '../deleteConfirmation'
import AddFaq from './AddFaqs'
import EditFaq from '@/components/dialogs/faqs-edit/faqsEdit'

import styles from '@core/styles/table.module.css'
import { useAuth } from '@/contexts/AuthContext'

// Column helper
const columnHelper = createColumnHelper()

// Debounced Search Input
const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => setValue(initialValue), [initialValue])

  useEffect(() => {
    const timeout = setTimeout(() => onChange(value), debounce)
    return () => clearTimeout(timeout)
  }, [value])

  return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
}

const Faqs = () => {
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false) 
  const [editOpen, setEditOpen] = useState(false)
  const [selectedFaq, setSelectedFaq] = useState(null)
  const [data, setData] = useState([])
  const [globalFilter, setGlobalFilter] = useState('')
  const { hasPermission } = useAuth();

  // Fetch FAQs
   // Fetch Data
    const fetchData = async () => {
        try {
            setLoading(true)
            const response = await faqsService.getFaqs()
            setData(Array.isArray(response.data) ? response.data : [])
        } catch (error) {
            console.error('Error fetching FAQs:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])


  // Delete
  const handleDelete = async id => {
    const res = await faqsService.deleteFaqs(id)
    if (res) setData(prev => prev.filter(item => item._id !== id))
  }

  // Edit Click
  const handleEditClick = row => {
    setSelectedFaq(row)
    setEditOpen(true)
  }

  // Drag and Drop
  const handleDragEnd = async result => {
    if (!result.destination) return
    const sourceIndex = result.source.index
    const destinationIndex = result.destination.index
    if (sourceIndex === destinationIndex) return

    const currentRows = table.getRowModel().rows
    const reordered = Array.from(currentRows.map(row => row.original))

    const [removed] = reordered.splice(sourceIndex, 1)
    reordered.splice(destinationIndex, 0, removed)

    const updated = reordered.map((item, index) => ({
      ...item,
      sortingNumber: index + 1
    }))

    setData(updated)

    try {
      await faqsService.updateFaqOrder(updated)
    } catch (err) {
      console.error('Failed to update order:', err)
      fetchData()
    }
  }

  // Columns
  const columns = useMemo(
    () => [
      columnHelper.accessor('sortingNumber', {
        header: 'Sort No',
        size: 80,
        cell: ({ row }) => (
          <Box display="flex" alignItems="center" gap={1}>
            <i className="tabler-grip-horizontal" style={{ cursor: 'grab', color: '#666' }} />
            <Chip label={row.original.sortingNumber} size="small" />
          </Box>
        )
      }),
      columnHelper.accessor('title', {
        header: 'Title',
        cell: info => <Typography variant="body2">{info.getValue()}</Typography>
      }),
      columnHelper.accessor('description', {
        header: 'Description',
        cell: info => (
          <Typography
            variant="body2"
            sx={{ maxWidth: 400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
          >
            {info.getValue()}
          </Typography>
        )
      }),
      columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
          <>
           {hasPermission('utsav_package_master:edit') && (
             <Button size="small" onClick={() => handleEditClick(row.original)}>
               <i className="tabler-edit" />
             </Button>
           )}

            {hasPermission('utsav_package_master:delete') && (
              <DeleteConfirmationDialog
                itemName="FAQ"
                onConfirm={() => handleDelete(row.original._id)}
                icon={<i className="tabler-trash text-2xl text-error" />}
              />
            )}
          </>
        )
      })
    ],
    []
  )

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    initialState: { pagination: { pageSize: 9 } },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onGlobalFilterChange: setGlobalFilter
  })

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Grid container spacing={4}>
      <Grid item xs={12}>
        <Card>
          {/* Updated Header Layout */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              px: 6,
              py: 4,
              borderBottom: '1px solid',
              borderColor: 'divider',
              flexWrap: 'wrap',
              gap: 2
            }}
          >
            {/* Left Side - Heading */}
            <Typography variant="h4" sx={{ margin: 0 }}>
              FAQs
            </Typography>
            
            {/* Right Side - Search and Button */}
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
              <DebouncedInput
                value={globalFilter ?? ''}
                onChange={value => setGlobalFilter(String(value))}
                placeholder="Search FAQs..."
                size="small"
                sx={{ minWidth: { xs: '200px', sm: '300px' } }}
              />
              {hasPermission('utsav_package_master:add') && (
                <Button
                  variant="contained"
                  startIcon={<i className="tabler-plus" />}
                  onClick={() => setOpen(true)}
                  sx={{ whiteSpace: 'nowrap' }}
                >
                  Add FAQ
                </Button>
              )}
            </Box>
          </Box>

          {/* Add FAQ Dialog */}
          <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
            <AddFaq
              onClose={() => {
                setOpen(false)
                fetchData()
              }}
            />
          </Dialog>

          {/* Edit FAQ Dialog */}
          <EditFaq
            open={editOpen}
            faqData={selectedFaq}
            onClose={updated => {
              setEditOpen(false)
              setSelectedFaq(null)
              if (updated) fetchData()
            }}
          />

          {/* Drag & Drop Table */}
          <Box sx={{ width: '100%', minHeight: '400px', overflowX: 'auto' }}>
            <DragDropContext onDragEnd={handleDragEnd}>
              <Table className={styles.table}>
                <TableHead>
                  {table.getHeaderGroups().map(headerGroup => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map(header => (
                        <TableCell key={header.id} sx={{ fontWeight: 600 }}>
                          {header.isPlaceholder ? null : (
                            <Stack direction="row" alignItems="center">
                              {flexRender(header.column.columnDef.header, header.getContext())}
                            </Stack>
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableHead>
                <Droppable droppableId="faq-table" type="faq-row">
                  {(provided, snapshot) => (
                    <TableBody
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      sx={{
                        backgroundColor: snapshot.isDraggingOver ? 'rgba(0,0,0,0.02)' : 'transparent'
                      }}
                    >
                      {table.getRowModel().rows.length > 0 ? (
                        table.getRowModel().rows.map((row, index) => (
                          <Draggable
                            key={`faq-${row.original._id}`}
                            draggableId={`faq-${row.original._id}`}
                            index={index}
                            isDragDisabled={globalFilter !== '' || table.getState().pagination.pageIndex > 0}
                          >
                            {(provided, snapshot) => (
                              <TableRow
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                sx={{
                                  backgroundColor: snapshot.isDragging ? 'rgba(0,0,0,0.05)' : 'transparent',
                                  '& td': { borderBottom: snapshot.isDragging ? 'none' : undefined }
                                }}
                              >
                                {row.getVisibleCells().map(cell => (
                                  <TableCell key={cell.id}>
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                  </TableCell>
                                ))}
                              </TableRow>
                            )}
                          </Draggable>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={columns.length} align="center">
                            <Typography p={4}>No FAQs found.</Typography>
                          </TableCell>
                        </TableRow>
                      )}
                      {provided.placeholder}
                    </TableBody>
                  )}
                </Droppable>
              </Table>
            </DragDropContext>
          </Box>

          <TablePagination
            component={() => <TablePaginationComponent table={table} />}
            count={table.getFilteredRowModel().rows.length}
            rowsPerPage={table.getState().pagination.pageSize}
            page={table.getState().pagination.pageIndex}
            onPageChange={(_, page) => table.setPageIndex(page)}
            onRowsPerPageChange={e => table.setPageSize(Number(e.target.value))}
          />
        </Card>
      </Grid>
    </Grid>
  )
}

export default Faqs
