'use client'
import React, { useEffect, useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Typography, Button, FormControl, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, Chip } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '../../announce/list/pagination'
import { Pencil } from 'lucide-react'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import Grid from '@mui/material/Grid2'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

import CustomTextField from '@/@core/components/mui/TextField'
import { toast } from 'react-toastify'
import DailyQuizRoute from '@/services/quiz/dailyQuizServices'
import Link from '@/components/Link'
import { useAuth } from '@/contexts/AuthContext'
import { useParams } from 'next/navigation'
const rowsPerPageOptions = [5, 10, 25, 50]


const statusStyles = {
    ACTIVE: "success",
    INACTIVE: 'error',
}
function DailyQuizTable({ handleClickOpen, GetDailyQuizFun, setDailyQuizData, DailyQuizData }) {

    const { hasPermission } = useAuth();


    const [EditData, setEditData] = useState({
        sort_id: '',
        categoryName: '',
        slug: '',
        status: 'ACTIVE'
    });
    const [currentPage, setCurrentPage] = useState(1)
    const [rowsPerPage, setRowsPerPage] = useState(10)

    const [date, setDate] = useState(new Date())
    // Edit modal State
    const [Editopen, setEditOpen] = useState(false)
    const handleEditOpen = (row) => {
        setEditOpen(true)
        setEditData(row)


    }
    const handleEditClose = () => {
        setEditOpen(false)
        setFormErrors({})
        setImage({ icon: null })
    }

    // Sorting state
    const [orderBy, setOrderBy] = useState('id')
    const [order, setOrder] = useState('asc')
    const [search, setsearch] = useState({});

    // console.log(search, "akkdk")
    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc'
        setOrder(isAsc ? 'desc' : 'asc')
        setOrderBy(property)
    }

    const sortedData = [...DailyQuizData].sort((a, b) => {
        if (a[orderBy] < b[orderBy]) {
            return order === 'asc' ? -1 : 1
        }
        if (a[orderBy] > b[orderBy]) {
            return order === 'asc' ? 1 : -1
        }
        return 0
    })

    // pagination
    const paginatedData = sortedData
        .slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10))
        setCurrentPage(1)
    }

    // form error and submit
    const [formErrors, setFormErrors] = useState({})



    const validateFields = (data) => {
        let errors = {}
        if (!data.date) errors.date = 'Date is required'
        if (!data.participate_point) errors.participate_point = 'Participate Point is required'
        if (!data.status) errors.status = 'Status is required'
        if (!data.prize) errors.prize = 'Prize is required'
        if (!data.terms) errors.terms = 'Term and condition is required'

        return errors
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setEditData(prev => ({
            ...prev,
            [name]: value
        }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }


    const handleSubmit = async () => {
        const errors = validateFields(EditData)
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            toast.error('Please fill all required fields')
            return
        }


        const response = await DailyQuizRoute.putData(EditData._id, EditData)
        if (response.success === true) {
            toast.success(response.message)
            GetDailyQuizFun()
            handleEditClose();
            return;
        }
        toast.error("Unable to Update Daily Quiz")

    }


    // format date
    const convertDate = (ExpiryDate) => {
        const date = new Date(ExpiryDate);
        const formattedDate = date.toLocaleDateString('en-GB');
        return formattedDate
    }


    const SearchFun = async () => {
        const response = await DailyQuizRoute.search(search);
        setDailyQuizData(response.data);
    }

    useEffect(() => {
        SearchFun()
    }, [search]);



    const { lang } = useParams();

    return (
        <div>
            <Dialog
                onClose={handleEditClose}
                aria-labelledby='customized-dialog-title'
                open={Editopen}
                closeAfterTransition={false}
                PaperProps={{ sx: { overflow: 'visible' } }}
            >
                <DialogTitle id='customized-dialog-title'>
                    <Typography variant='h5' component='span'>
                        Edit Category
                    </Typography>
                    <DialogCloseButton onClick={handleEditClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>
                    <Typography>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <AppReactDatepicker
                                selected={EditData.date ? new Date(EditData.date) : date}
                                className='m-2 w-96'
                                minDate={new Date()}
                                id='basic-input'
                                onChange={date => setEditData({ ...EditData, date: date })}
                                placeholderText='Click to select a date'
                                customInput={<CustomTextField label='Date' fullWidth error={!!formErrors.date}
                                    helperText={formErrors.date} />}
                            />
                        </Grid>

                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='participate_point'
                                label='Participate Point'
                                onChange={handleChange}
                                value={EditData.participate_point || ''}
                                multiline
                                rows={1}
                                variant='outlined'
                                error={!!formErrors.participate_point}
                                helperText={formErrors.participate_point}
                            />
                        </div>
                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='prize'
                                label='Prize'
                                onChange={handleChange}
                                value={EditData.prize || ''}
                                multiline
                                rows={1}
                                variant='outlined'
                                error={!!formErrors.prize}
                                helperText={formErrors.prize}
                            />
                        </div>

                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='terms'
                                label='Terms and Conditions'
                                onChange={handleChange}
                                value={EditData.terms || ''}
                                multiline
                                rows={4}
                                variant='outlined'
                                error={!!formErrors.terms}
                                helperText={formErrors.terms}
                            />
                        </div>


                        <div className='m-2'>
                            <CustomTextField
                                select
                                className='w-96'
                                name='status'
                                label='Status'
                                value={EditData.status}
                                onChange={handleChange}
                                error={!!formErrors.status}
                                helperText={formErrors.status}
                            >
                                <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                                <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
                            </CustomTextField>
                        </div>



                    </Typography>
                </DialogContent>
                <DialogActions>
                    {hasPermission('quiz_dailyquiz:edit') &&
                        <Button onClick={handleSubmit} variant='contained'>
                            Update Daily Quiz
                        </Button>
                    }
                    <Button onClick={handleEditClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>



            {/* table */}
            <TableContainer className='shadow p-6'>

                <div className='my-2'>

                    <Grid size={{ xs: 12, md: 2 }}>
                        <CustomTextField
                            name='search'
                            onChange={(e) => setsearch({ search: e.target.value })}
                            id='form-props-search'
                            label='Search field'
                            type='search' />
                    </Grid>
                </div>

                <div className='flex justify-between items-center mb-4'>
                    <h3 className='mb-4'>Daily Quiz</h3>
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
                        </FormControl>'
                        {hasPermission('quiz_dailyquiz:add') && (

                            <Button variant='contained' onClick={handleClickOpen}>Add New</Button>
                        )}
                    </div>
                </div>
                <Table className={tableStyles.table}>
                    <TableHead>
                        <TableRow>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'date'}
                                    direction={orderBy === 'date' ? order : 'asc'}
                                    onClick={() => handleRequestSort('date')}
                                >
                                    Date
                                </TableSortLabel>
                            </TableCell>



                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'participate_point'}
                                    direction={orderBy === 'participate_point' ? order : 'asc'}
                                    onClick={() => handleRequestSort('participate_point')}
                                >
                                    participate point
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'prize'}
                                    direction={orderBy === 'prize' ? order : 'asc'}
                                    onClick={() => handleRequestSort('prize')}
                                >
                                    Prize
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'status'}
                                    direction={orderBy === 'status' ? order : 'asc'}
                                    onClick={() => handleRequestSort('status')}
                                >
                                    status
                                </TableSortLabel>
                            </TableCell>



                            <TableCell className='p-2'>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => (
                            <TableRow key={row._id} className='border-b'>
                                <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{convertDate(row.date)}</div>
                                </TableCell>
                                <TableCell className='p-2'>{row.participate_point}</TableCell>
                                <TableCell className='p-2'>{row.prize}</TableCell>
                                <TableCell className='p-2'>
                                    <Chip label={row.status} color={statusStyles[row?.status]} variant='tonal' />
                                </TableCell>

                                <TableCell className='p-2 flex items-center'>

                                    <Link href={`/${lang}/apps/quiz/dailyquiz/question/${row._id}`}>
                                        <Button variant='tonal' size='small' >Add Ques</Button>

                                    </Link>

                                    <Pencil
                                        onClick={() => handleEditOpen(row)}
                                        className='text-blue-500 mx-2 size-5 cursor-pointer hover:scale-110 transition'
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <div className='flex flex-col sm:flex-row justify-between items-center m-4 gap-4'>
                    <Typography variant='body2' className='text-gray-600'>
                        Showing {(currentPage - 1) * rowsPerPage + 1}–{Math.min(currentPage * rowsPerPage, DailyQuizData.length)} of {DailyQuizData.length} entries
                    </Typography>
                    <PaginationRounded
                        count={Math.ceil(DailyQuizData.length / rowsPerPage)}
                        page={currentPage}
                        onChange={(event, value) => setCurrentPage(value)}
                    />
                </div>
            </TableContainer>
        </div>
    )
}

export default DailyQuizTable
