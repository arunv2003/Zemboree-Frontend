'use client'
import React, { useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Typography, Button, FormControl, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, Box, TextField } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '../../announce/list/pagination'
import { Pencil } from 'lucide-react'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useAuth } from '@/contexts/AuthContext'

const rowsPerPageOptions = [5, 10, 25, 50]


function TransactionTable({ handleClickOpen }) {
  // const [quizType, setQuizType] = useState([])
  const quizType = [{
    categoryName: "hiii",
    _id: 1
  }]


  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)

  // Edit modal State
  const [Editopen, setEditOpen] = useState(false)
  const handleEditOpen = () => setEditOpen(true)
  const handleEditClose = () => setEditOpen(false)

  // Sorting state
  const [orderBy, setOrderBy] = useState('id')
  const [order, setOrder] = useState('asc')


  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  const sortedData = [...quizType].sort((a, b) => {
    if (a[orderBy] < b[orderBy]) {
      return order === 'asc' ? -1 : 1
    }
    if (a[orderBy] > b[orderBy]) {
      return order === 'asc' ? 1 : -1
    }
    return 0
  })

  const paginatedData = sortedData
    .slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setCurrentPage(1)
  }

  // setQuizType[{ categoryname: "hey" }]
  const { hasPermission } = useAuth();

  return (

    <div>

      {/* edit modal */}

      <Dialog
        onClose={handleEditClose}
        aria-labelledby='customized-dialog-title'
        open={Editopen}
        closeAfterTransition={false}
        PaperProps={{ sx: { overflow: 'visible' } }}
      >
        <DialogTitle id='customized-dialog-title'>
          <Typography variant='h5' component='span'>
            Edit
          </Typography>
          <DialogCloseButton onClick={handleEditClose} disableRipple>
            <i className='tabler-x' />
          </DialogCloseButton>
        </DialogTitle>
        <DialogContent>

          Chupa chups jelly-o candy sweet roll wafer cake chocolate bar. Brownie sweet roll topping cake chocolate
          cake cheesecake tiramisu chocolate cake. Jujubes liquorice chocolate bar pastry. Chocolate jujubes caramels
          pastry. Ice cream marshmallow dragée bonbon croissant. Carrot cake sweet donut ice cream bonbon oat cake
          danish sugar plum. Gingerbread gummies marzipan gingerbread.
          {/* </Typography> */}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose} variant='tonal' color='secondary'>
            Close
          </Button>
          <Button onClick={handleEditClose} variant='contained'>
            Save changes
          </Button>
        </DialogActions>
      </Dialog>





      {/* table */}
      <TableContainer className='shadow p-6'>
        <div className='flex justify-between items-center mb-4'>
          <h3 className='mb-4'>Transaction </h3>
          <div className='flex items-center gap-2 mx-4'>
            <Typography variant='body2'>Rows per page:</Typography>
            <FormControl size='small' variant='standard'>
              <Select
                value={rowsPerPage}
                className='mx-2 w-16'
                onChange={handleChangeRowsPerPage}
                label='Rows per page'
              >
                {rowsPerPageOptions.map(option => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {/* <Button variant='contained' onClick={handleClickOpen}>Add Category</Button> */}
          </div>
        </div>
        <Table className={tableStyles.table}>
          <TableHead>
            <TableRow>
              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'id'}
                  direction={orderBy === 'id' ? order : 'asc'}
                  onClick={() => handleRequestSort('id')}
                >
                  Transaction ID
                </TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'categoryName'}
                  direction={orderBy === 'categoryName' ? order : 'asc'}
                  onClick={() => handleRequestSort('categoryName')}
                >
                  Event
                </TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'image'}
                  direction={orderBy === 'image' ? order : 'asc'}
                  onClick={() => handleRequestSort('image')}
                >
                  Customer Name
                </TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'isPremium'}
                  direction={orderBy === 'isPremium' ? order : 'asc'}
                  onClick={() => handleRequestSort('isPremium')}
                >
                  Organizer
                </TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'coins'}
                  direction={orderBy === 'coins' ? order : 'asc'}
                  onClick={() => handleRequestSort('coins')}
                >
                  Quantity
                </TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'totalQuestion'}
                  direction={orderBy === 'totalQuestion' ? order : 'asc'}
                  onClick={() => handleRequestSort('totalQuestion')}
                >
                  Payment
                </TableSortLabel>
              </TableCell>
              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'totalQuestion'}
                  direction={orderBy === 'totalQuestion' ? order : 'asc'}
                  onClick={() => handleRequestSort('totalQuestion')}
                >
                  Payment  Method
                </TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'totalQuestion'}
                  direction={orderBy === 'totalQuestion' ? order : 'asc'}
                  onClick={() => handleRequestSort('totalQuestion')}
                >
                  Payment Status
                </TableSortLabel>
              </TableCell>

              <TableCell className='p-2'>
                <TableSortLabel
                  active={orderBy === 'totalQuestion'}
                  direction={orderBy === 'totalQuestion' ? order : 'asc'}
                  onClick={() => handleRequestSort('totalQuestion')}
                >
                  Date
                </TableSortLabel>
              </TableCell>


              <TableCell className='p-2'>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((row) => (
              <TableRow key={row?._id} className='border-b'>
                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                  <div className='font-medium'>{row.id}</div>
                </TableCell>
                <TableCell className='p-2'>{row.categoryName}</TableCell>
                <TableCell className='p-2'>{row.image}</TableCell>
                <TableCell className='p-2'>{row.isPremium ? 'Yes' : 'No'}</TableCell>
                <TableCell className='p-2'>{row.coins}</TableCell>
                <TableCell className='p-2'>{row.totalQuestion}</TableCell>
                <TableCell className='p-2'>{row.totalQuestion}</TableCell>
                <TableCell className='p-2'>{row.totalQuestion}</TableCell>
                <TableCell className='p-2'>{row.totalQuestion}</TableCell>


                <TableCell className='p-2'>
                  {hasPermission('event_manageEvents:edit') && (
                    <Pencil
                      onClick={() => handleEditOpen()}
                      className='text-blue-500 mx-2 size-5 cursor-pointer hover:scale-110 transition'
                    />

                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className='flex flex-col sm:flex-row justify-between items-center m-4 gap-4'>
          <Typography variant='body2' className='text-gray-600'>
            Showing {(currentPage - 1) * rowsPerPage + 1}–{Math.min(currentPage * rowsPerPage, quizType.length)} of {quizType.length} entries
          </Typography>
          <PaginationRounded
            count={Math.ceil(quizType.length / rowsPerPage)}
            page={currentPage}
            onChange={(event, value) => setCurrentPage(value)}
          />
        </div>
      </TableContainer>
    </div>
  )
}


export default TransactionTable
