'use client'

import React, { useState } from 'react'
import {
    TableRow,
    Table,
    TableContainer,
    TableHead,
    TableCell,
    TableSortLabel,
    TableBody,
    Typography,
    Button,
    FormControl,
    Select,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Grid
} from '@mui/material'

import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '../../announce/list/pagination'
import { Pencil } from 'lucide-react'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import AttendeesService from '@/services/event/event_mgmt/AttendeesService'
import { toast } from 'react-toastify'

const rowsPerPageOptions = [5, 10, 25, 50]

function CheckInTable({ fetchEvent, AllTickets, Selecteddate }) {


    console.log(Selecteddate, "snjsj")
    const [formData, setformData] = useState({
        date: Selecteddate,

    });
    const [showdata, setshowdataid] = useState('');
    const [HaveDoneCheckin, sethaveDoneCheckin] = useState([]);
    const alreadyCheckedIn = HaveDoneCheckin?.reduce((acc, cur) => acc + Number(cur.quantity || 0), 0) || 0;
    const totalBooked = Number(showdata?.quantity) || 0;
    const maxCheckinQuantity = totalBooked - alreadyCheckedIn;


    const [currentPage, setCurrentPage] = useState(1)
    const [rowsPerPage, setRowsPerPage] = useState(10)
    const [searchText, setSearchText] = useState('')




    // Edit modal state
    const [Editopen, setEditOpen] = useState(false)
    const handleEditOpen = (row) => {
        setEditOpen(true)
        setshowdataid(row);
        setformData({
            ticket: row?._id,
            Eventid: row?.Eventid?._id,
            date: Selecteddate,
        })


    }
    const handleEditClose = () => setEditOpen(false)

    const [orderBy, setOrderBy] = useState('id')
    const [order, setOrder] = useState('asc')

    const handleRequestSort = property => {
        const isAsc = orderBy === property && order === 'asc'
        setOrder(isAsc ? 'desc' : 'asc')
        setOrderBy(property)
    }

    const filteredData = AllTickets.filter(row => {
        const search = searchText.toLowerCase()
        return (
            row?.ticketid?.toLowerCase().includes(search) ||
            row?.user?.email?.toLowerCase().includes(search)
        )
    })

    const sortedData = [...filteredData].sort((a, b) => {
        if (a[orderBy] < b[orderBy]) return order === 'asc' ? -1 : 1
        if (a[orderBy] > b[orderBy]) return order === 'asc' ? 1 : -1
        return 0
    })

    const paginatedData = sortedData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

    const handleChangeRowsPerPage = event => {
        setRowsPerPage(parseInt(event.target.value, 10))
        setCurrentPage(1)
    }




    const CheckInFun = async () => {
        const response = await AttendeesService.Post(formData);
        console.log(response?.data)
        if (response?.success == true) {
            toast.success(response?.message);
            fetchEvent()
            handleEditClose()
            return
        }
    }




    const showCheckin = async (id) => {
        const response = await AttendeesService.getbyid(id)
        sethaveDoneCheckin(response.data);

    }


    // 
    const [updateData, setupdateDate] = useState([]);
    const updateCheckin = async (id) => {
        const updatePayload = {
            quantity: formData?.quantity,
            date: Selecteddate
        }
        const response = await AttendeesService.putData(id, updatePayload);

        if (response?.success == true) {
            toast.success(response?.message);
            handleEditClose()
            fetchEvent()
            return;
        }

        if (response?.success == false) {
            toast.error(response?.message);
            return;
        }

    }


    console.log(AllTickets, "AllTickets")

    return (
        <div>
            {/* Edit Modal */}
            <Dialog
                onClose={handleEditClose}
                aria-labelledby='customized-dialog-title'
                open={Editopen}
                fullWidth
                closeAfterTransition={false}
                PaperProps={{ sx: { overflow: 'visible' } }}
            >
                <DialogTitle id='customized-dialog-title'>
                    <Typography variant='h5' component='span'>Check In Attendees</Typography>
                    <DialogCloseButton onClick={handleEditClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>


                    <div>
                        <div className='m-2'>
                            <p>User Name: {showdata?.user?.firstName} {showdata?.user?.lastName}</p>
                            <p>Booked Tickets: {showdata?.quantity}</p>
                            <p>Checked In: {HaveDoneCheckin?.map((item, i) => {
                                return item?.quantity
                            })}</p>
                        </div>


                        <CustomTextField
                            fullWidth
                            name='quantity'
                            className='m-2'
                            label="Total Person For Check In"
                            placeholder="Ticket"
                            multiline
                            rows={1}
                            variant="outlined"
                            type="number"
                            value={formData.quantity || ''}
                            inputProps={{
                                min: 1,
                                max: maxCheckinQuantity
                            }}
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                if (val <= maxCheckinQuantity) {
                                    setformData({ ...formData, quantity: val });
                                }
                            }}
                        />

                    </div>

                </DialogContent>
                <DialogActions>
                    <Button onClick={handleEditClose} variant='tonal' color='secondary'>Close</Button>

                    {HaveDoneCheckin?.length === 0 ? (
                        <Button
                            onClick={CheckInFun}
                            variant='contained'
                            disabled={maxCheckinQuantity <= 0}
                        >
                            Check In
                        </Button>
                    ) : (
                        <Button
                            onClick={() => updateCheckin(HaveDoneCheckin[0]?._id)}
                            variant='contained'
                            disabled={maxCheckinQuantity <= 0}
                        >
                            Update Check In
                        </Button>
                    )}
                </DialogActions>


            </Dialog>

            {/* Table Section */}
            <TableContainer className='m-2 my-4 p-6'>
                <div className='flex justify-between items-center mb-4'>
                    <h3 className='mb-4'>Check In</h3>
                    <div className='flex items-center gap-2 mx-4'>
                        <Grid size={{ xs: 12, md: 2 }}>
                            <CustomTextField
                                className='m-2'
                                id='form-props-search'
                                label='Search Ticket ID or Email'
                                type='search'

                                value={searchText}
                                onChange={e => setSearchText(e.target.value)}
                            />
                        </Grid>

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
                    </div>
                </div>


                <Table className={tableStyles.table}>
                    <TableHead>
                        <TableRow>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'ticketid'}
                                    direction={orderBy === 'ticketid' ? order : 'asc'}
                                    onClick={() => handleRequestSort('ticketid')}
                                >
                                    ID
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'user?.firstName'}
                                    direction={orderBy === 'user?.firstName' ? order : 'asc'}
                                    onClick={() => handleRequestSort('user?.firstName')}
                                >
                                    Attendees Name / Email
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'tickettype'}
                                    direction={orderBy === 'tickettype' ? order : 'asc'}
                                    onClick={() => handleRequestSort('tickettype')}
                                >
                                    Ticket Type
                                </TableSortLabel>
                            </TableCell>
                            <TableCell className='p-2'>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {paginatedData.map((row) => (
                            <TableRow key={row?._id} className='border-b'>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{row?.ticketid}</div>
                                </TableCell>
                                <TableCell className='p-2'>{row?.user?.firstName} {row?.user?.lastName} / {row?.user?.email}</TableCell>
                                <TableCell className='p-2'>{row?.tickettype?.price || ''}</TableCell>
                                <TableCell className='p-2'>
                                    {/* <Pencil
                                        onClick={handleEditOpen}
                                        className='text-blue-500 mx-2 size-5 cursor-pointer hover:scale-110 transition'
                                    /> */}
                                    <Button size='small' onClick={(() => {
                                        handleEditOpen(row)
                                        showCheckin(row?._id)

                                    })}>Check In</Button>
                                </TableCell>
                            </TableRow>


                        ))}
                    </TableBody>
                </Table>

                <div className='flex flex-col sm:flex-row justify-between items-center m-4 gap-4'>
                    <Typography variant='body2' className='text-gray-600'>
                        Showing {(currentPage - 1) * rowsPerPage + 1}–
                        {Math.min(currentPage * rowsPerPage, filteredData.length)} of {filteredData.length} entries
                    </Typography>
                    <PaginationRounded
                        count={Math.ceil(filteredData.length / rowsPerPage)}
                        page={currentPage}
                        onChange={(event, value) => setCurrentPage(value)}
                    />
                </div>
            </TableContainer>
        </div>
    )
}

export default CheckInTable
