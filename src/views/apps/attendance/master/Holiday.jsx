// 'use client'

// import { useEffect, useMemo, useState } from 'react'
// import {
//   Card,
//   CardHeader,
//   Button,
//   Typography,
//   Box,
//   Dialog,
//   TextField
// } from '@mui/material'

// import {
//   useReactTable,
//   getCoreRowModel,
//   getFilteredRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   flexRender,
//   createColumnHelper
// } from '@tanstack/react-table'

// import { rankItem } from '@tanstack/match-sorter-utils'
// import classnames from 'classnames'
// import CustomTextField from '@core/components/mui/TextField'
// import ChevronRight from '@menu/svg/ChevronRight'
// import styles from '@core/styles/table.module.css'
// import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
// import DeleteConfirmationDialog from '../../deleteConfirmation'
// import holidayService from '@/services/attendance/holiday.service'

// // Column helper
// const columnHelper = createColumnHelper()

// // Fuzzy filter
// const fuzzyFilter = (row, columnId, value, addMeta) => {
//   const itemRank = rankItem(row.getValue(columnId), value)
//   addMeta({ itemRank })
//   return itemRank.passed
// }

// // Debounced search input
// const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
//   const [value, setValue] = useState(initialValue)

//   useEffect(() => setValue(initialValue), [initialValue])

//   useEffect(() => {
//     const timeout = setTimeout(() => onChange(value), debounce)
//     return () => clearTimeout(timeout)
//   }, [value])

//   return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
// }

// const Holiday = () => {
//   const [globalFilter, setGlobalFilter] = useState('')
//   const [data, setData] = useState([])
//   const [editOpen, setEditOpen] = useState(false)
//   const [addOpen, setAddOpen] = useState(false)
//   const [selectedHoliday, setSelectedHoliday] = useState(null)

//   const [newHoliday, setNewHoliday] = useState({
//     holidayName: '',
//     startDate: '',
//     endDate: '',
//     status: 'Active'
//   })

//   // Fetch Holidays
//   const getHolidays = async () => {
//     try {
//       const response = await holidayService.getHoliday()
//       if (response?.success && Array.isArray(response.message)) {
//         setData(response.message)
//       } else {
//         setData([])
//       }
//     } catch (error) {
      
//     }
//   }

//   useEffect(() => {
//     getHolidays()
//   }, [])

//   // Add Holiday
//   const addHoliday = async () => {
//     try {
//       const res = await holidayService.addHoliday(newHoliday)
//       if (res?.success) {
//         setAddOpen(false)
//         getHolidays()
//       }
//     } catch (err) {
      
//     }
//   }

//   // Update Holiday
//   const handleUpdate = async (id, updatedHoliday) => {
//     try {
//       const res = await holidayService.updateHolidays(id, updatedHoliday)
//       if (res?.success) {
//         getHolidays()
//         setEditOpen(false)
//         setSelectedHoliday(null)
//       }
//     } catch (error) {
  
//     }
//   }

//   // Save Edit
//   const handleEditSave = () => {
//     if (selectedHoliday?._id) {
//       handleUpdate(selectedHoliday._id, selectedHoliday)
//     }
//   }

//   // Delete Holiday
//   const handleDelete = async id => {
//     try {
//       const deleteHoliday = await holidayService.deleteHoliday(id)
//       if (deleteHoliday?.success) {
//         getHolidays()
//       }
//     } catch (err) {
     
//     }
//   }

//   // Table columns
//   const columns = useMemo(
//     () => [
//       columnHelper.accessor('holidayName', { header: 'Holiday Name' }),
//       columnHelper.accessor('startDate', {
//         header: 'Start Date',
//         cell: info => {
//           const value = info.getValue()
//           return value ? new Date(value).toISOString().split('T')[0] : ''
//         }
//       }),
//       columnHelper.accessor('endDate', {
//         header: 'End Date',
//         cell: info => {
//           const value = info.getValue()
//           return value ? new Date(value).toISOString().split('T')[0] : ''
//         }
//       }),
//       columnHelper.accessor('status', { header: 'Status' }),
//       columnHelper.display({
//         id: 'actions',
//         header: 'Actions',
//         cell: ({ row }) => (
//           <div className='flex items-center gap-2'>
//             <Button
//               size='small'
//               onClick={() => {
//                 const holiday = row.original
//                 setSelectedHoliday({
//                   ...holiday,
//                   startDate: holiday.startDate
//                     ? new Date(holiday.startDate).toISOString().split('T')[0]
//                     : '',
//                   endDate: holiday.endDate
//                     ? new Date(holiday.endDate).toISOString().split('T')[0]
//                     : ''
//                 })
//                 setEditOpen(true)
//               }}
//             >
//               <i className='tabler-edit' />
//             </Button>
//             <DeleteConfirmationDialog
//               itemName='Holiday'
//               onConfirm={() => handleDelete(row.original._id)}
//               icon={<i className='tabler-trash text-2xl text-error' />}
//             />
//           </div>
//         )
//       })
//     ],
//     []
//   )

//   const table = useReactTable({
//     data,
//     columns,
//     filterFns: { fuzzy: fuzzyFilter },
//     state: { globalFilter },
//     onGlobalFilterChange: setGlobalFilter,
//     globalFilterFn: fuzzyFilter,
//     getCoreRowModel: getCoreRowModel(),
//     getFilteredRowModel: getFilteredRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getPaginationRowModel: getPaginationRowModel()
//   })

//   return (
//     <Card>
//       <CardHeader
//         title={<Typography variant='h4'>Holiday Management</Typography>}
//         action={
//           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
//             <DebouncedInput
//               value={globalFilter ?? ''}
//               onChange={value => setGlobalFilter(String(value))}
//               placeholder='Search all columns...'
//               sx={{ minWidth: 200, maxWidth: 300 }}
//             />
//             <Button variant='contained' onClick={() => setAddOpen(true)}>
//               Add Holiday
//             </Button>
//           </Box>
//         }
//       />

//       {/* Table */}
//       <div>
//         <table className={styles.table}>
//           <thead>
//             {table.getHeaderGroups().map(headerGroup => (
//               <tr key={headerGroup.id}>
//                 {headerGroup.headers.map(header => (
//                   <th key={header.id}>
//                     {header.isPlaceholder ? null : (
//                       <div
//                         className={classnames({
//                           'flex items-center': header.column.getIsSorted(),
//                           'cursor-pointer select-none': header.column.getCanSort()
//                         })}
//                         onClick={header.column.getToggleSortingHandler()}
//                       >
//                         {flexRender(header.column.columnDef.header, header.getContext())}
//                         {header.column.getIsSorted() === 'asc' && <ChevronRight className='-rotate-90' />}
//                         {header.column.getIsSorted() === 'desc' && <ChevronRight className='rotate-90' />}
//                       </div>
//                     )}
//                   </th>
//                 ))}
//               </tr>
//             ))}
//           </thead>
//           <tbody>
//             {table.getFilteredRowModel().rows.length === 0 ? (
//               <tr>
//                 <td colSpan={table.getVisibleFlatColumns().length} className='text-center'>
//                   No holidays available
//                 </td>
//               </tr>
//             ) : (
//               table.getRowModel().rows.map(row => (
//                 <tr key={row.id}>
//                   {row.getVisibleCells().map(cell => (
//                     <td key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>
//                   ))}
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//      {/* Add Holiday Dialog */}
// <Dialog
//   open={addOpen}
//   onClose={() => setAddOpen(false)}
//   fullWidth
//   maxWidth="sm"
//   scroll="body"
//   PaperProps={{
//     sx: { overflow: "hidden" } // 👈 disables scroll inside dialog
//   }}
// >
//   <DialogCloseButton onClick={() => setAddOpen(false)}>
//     <i className="tabler-x" />
//   </DialogCloseButton>
//   <Box p={4} display="flex" flexDirection="column" gap={3}>
//     <Typography variant="h4">Add New Holiday</Typography>
//     <TextField
//       label="Holiday Name"
//       value={newHoliday.holidayName}
//       onChange={e => setNewHoliday({ ...newHoliday, holidayName: e.target.value })}
//       fullWidth
//     />
//     <Box display="flex" gap={2}>
//       <TextField
//         label="Start Date"
//         type="date"
//         value={newHoliday.startDate}
//         onChange={e => setNewHoliday({ ...newHoliday, startDate: e.target.value })}
//         fullWidth
//         InputLabelProps={{ shrink: true }}
//       />
//       <TextField
//         label="End Date"
//         type="date"
//         value={newHoliday.endDate}
//         onChange={e => setNewHoliday({ ...newHoliday, endDate: e.target.value })}
//         fullWidth
//         InputLabelProps={{ shrink: true }}
//       />
//     </Box>
//     <TextField
//       label="Status"
//       value={newHoliday.status}
//       onChange={e => setNewHoliday({ ...newHoliday, status: e.target.value })}
//       fullWidth
//     />
//     <Box display="flex" justifyContent="flex-end">
//       <Button variant="contained" onClick={addHoliday}>
//         Save
//       </Button>
//     </Box>
//   </Box>
// </Dialog>

// {/* Edit Holiday Dialog */}
// <Dialog
//   open={editOpen}
//   onClose={() => setEditOpen(false)}
//   fullWidth
//   maxWidth="sm"
//   scroll="body"
//   PaperProps={{
//     sx: { overflow: "hidden" } // 👈 disables scroll inside dialog
//   }}
// >
//   <DialogCloseButton onClick={() => setEditOpen(false)}>
//     <i className="tabler-x" />
//   </DialogCloseButton>
//   <Box p={4} display="flex" flexDirection="column" gap={3}>
//     <Typography variant="h4">Edit Holiday</Typography>
//     <TextField
//       label="Holiday Name"
//       value={selectedHoliday?.holidayName || ""}
//       onChange={e => setSelectedHoliday({ ...selectedHoliday, holidayName: e.target.value })}
//       fullWidth
//     />
//     <Box display="flex" gap={2}>
//       <TextField
//         label="Start Date"
//         type="date"
//         value={selectedHoliday?.startDate || ""}
//         onChange={e => setSelectedHoliday({ ...selectedHoliday, startDate: e.target.value })}
//         fullWidth
//         InputLabelProps={{ shrink: true }}
//       />
//       <TextField
//         label="End Date"
//         type="date"
//         value={selectedHoliday?.endDate || ""}
//         onChange={e => setSelectedHoliday({ ...selectedHoliday, endDate: e.target.value })}
//         fullWidth
//         InputLabelProps={{ shrink: true }}
//       />
//     </Box>
//     <TextField
//       label="Status"
//       value={selectedHoliday?.status || ""}
//       onChange={e => setSelectedHoliday({ ...selectedHoliday, status: e.target.value })}
//       fullWidth
//     />
//     <Box display="flex" justifyContent="flex-end">
//       <Button variant="contained" onClick={handleEditSave}>
//         Save Changes
//       </Button>
//     </Box>
//   </Box>
// </Dialog>

//     </Card>
//   )
// }

// export default Holiday
