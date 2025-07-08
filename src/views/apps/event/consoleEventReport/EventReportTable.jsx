'use client'
import React, { useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Typography, Button, FormControl, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, Box, TextField } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '../../announce/list/pagination'
import { Pencil } from 'lucide-react'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useAuth } from '@/contexts/AuthContext'

const rowsPerPageOptions = [5, 10, 25, 50]

const paymentMethods = ['All', 'PayPal', 'Bank of America', 'Citibank']
const paymentStatuses = ['All', 'Completed', 'Pending']

function EventReportTable({ handleClickOpen }) {
    // const [quizType, setQuizType] = useState([])
    const quizType = [{
        categoryName: "hiii",
        _id: 1
    }]
    const [filters, setFilters] = useState({
        from: '',
        to: '',
        method: 'All',
        status: 'All'
    })

    const handleChange = e => {
        const { name, value } = e.target
        setFilters(prev => ({ ...prev, [name]: value }))
    }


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
    const {hasPermission}= useAuth();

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
                    <h3 className='mb-4'>Console Event Report</h3>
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
                    <Box
                        sx={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 2,
                            alignItems: 'center',
                            mb: 2
                        }}
                    >
                        <TextField
                            label="From"
                            name="from"
                            type="date"
                            value={filters.from}
                            onChange={handleChange}
                            InputLabelProps={{ shrink: true }}
                            size="small"
                        />
                        <TextField
                            label="To"
                            name="to"
                            type="date"
                            value={filters.to}
                            onChange={handleChange}
                            InputLabelProps={{ shrink: true }}
                            size="small"
                        />
                        <TextField
                            label="Payment Method"
                            name="method"
                            select
                            value={filters.method}
                            onChange={handleChange}
                            size="small"
                        >
                            {paymentMethods.map(option => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </TextField>
                        <TextField
                            label="Payment Status"
                            name="status"
                            select
                            value={filters.status}
                            onChange={handleChange}
                            size="small"
                        >
                            {paymentStatuses.map(option => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </TextField>
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={() => onSubmit?.(filters)}
                            size="medium"
                        >
                            Submit
                        </Button>
                        <Button
                            variant="contained"
                            color="success"
                            onClick={() => onExport?.(filters)}
                            size="medium"
                        >
                            Export
                        </Button>
                    </Box>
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
                                    Ticket No.
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'event_title'}
                                    direction={orderBy === 'event_title' ? order : 'asc'}
                                    onClick={() => handleRequestSort('event_title')}
                                >
                                    Event
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'user.firstName'}
                                    direction={orderBy === 'user.firstName' ? order : 'asc'}
                                    onClick={() => handleRequestSort('user.firstName')}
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
                                    Discount
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'quantity'}
                                    direction={orderBy === 'quantity' ? order : 'asc'}
                                    onClick={() => handleRequestSort('quantity')}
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
                                    Total
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'user.email'}
                                    direction={orderBy === 'user.email' ? order : 'asc'}
                                    onClick={() => handleRequestSort('user.email')}
                                >
                                    Email
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'totalQuestion'}
                                    direction={orderBy === 'totalQuestion' ? order : 'asc'}
                                    onClick={() => handleRequestSort('totalQuestion')}
                                >
                                    Phone
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'city'}
                                    direction={orderBy === 'city' ? order : 'asc'}
                                    onClick={() => handleRequestSort('city')}
                                >
                                    City
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'state'}
                                    direction={orderBy === 'state' ? order : 'asc'}
                                    onClick={() => handleRequestSort('state')}
                                >
                                    State
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'country'}
                                    direction={orderBy === 'country' ? order : 'asc'}
                                    onClick={() => handleRequestSort('country')}
                                >
                                    Country
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'totalQuestion'}
                                    direction={orderBy === 'totalQuestion' ? order : 'asc'}
                                    onClick={() => handleRequestSort('totalQuestion')}
                                >
                                    Zip Code
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'totalQuestion'}
                                    direction={orderBy === 'totalQuestion' ? order : 'asc'}
                                    onClick={() => handleRequestSort('totalQuestion')}
                                >
                                    Gateway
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
                                    Date
                                </TableSortLabel>
                            </TableCell>


                            <TableCell className='p-2'>Receipt</TableCell>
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
                                <TableCell className='p-2'>{row.totalQuestion}</TableCell>
                                <TableCell className='p-2'>{row.totalQuestion}</TableCell>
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


export default EventReportTable
