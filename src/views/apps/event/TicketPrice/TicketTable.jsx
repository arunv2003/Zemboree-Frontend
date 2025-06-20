'use client'
import React, { useEffect, useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Typography, Button, FormControl, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, FormLabel, RadioGroup, Radio, FormControlLabel, FormHelperText, IconButton } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '../../announce/list/pagination'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { toast } from 'react-toastify'
import Image from '@/services/imageService'
import { useAuth } from '@/contexts/AuthContext'
import TicketService from '@/services/event/event_mgmt/ticketService'
import LanguageService from '@/services/event/masters/languageService'

const rowsPerPageOptions = [5, 10, 25, 50]

function TicketTable({ handleClickOpen, quizType, getdata }) {
    const { hasPermission } = useAuth();

    const [EditData, setEditData] = useState({
        price: '',
        ticket_name: '',
        description: '',
        avail_ticket: '',
        variation_ticket: [],
        variation_ticket_type: [],
        variation_name: [],
        variation_price: [],
        limited_ticket: '',
        without_variation_price: '',
        language: '',
    });

    const [variations, setVariations] = useState([
        { variation_name: '', variation_price: '', variation_ticket: '', variation_ticket_type: 'Unlimited' }
    ])
    const [currentPage, setCurrentPage] = useState(1)
    const [rowsPerPage, setRowsPerPage] = useState(10)

    // Edit modal State
    const [Editopen, setEditOpen] = useState(false)
    const handleEditOpen = (row) => {
        // Initialize variations based on row data
        const initialVariations = row?.variation_name?.map((name, index) => ({
            variation_name: name || '',
            variation_price: row?.variation_price?.[index] || '',
            variation_ticket: row?.variation_ticket?.[index] || '',
            variation_ticket_type: row?.variation_ticket_type?.[index] || 'Unlimited'
        })) || [{ variation_name: '', variation_price: '', variation_ticket: '', variation_ticket_type: 'Unlimited' }];

        setVariations(initialVariations);

        setEditData({
            id: row?._id,
            price: row?.price || '',
            ticket_name: row?.ticket_name || '',
            description: row?.description || '',
            avail_ticket: row?.avail_ticket || '',
            variation_ticket: row?.variation_ticket || [],
            variation_ticket_type: row?.variation_ticket_type || [],
            variation_name: row?.variation_name || [],
            variation_price: row?.variation_price || [],
            limited_ticket: row?.limited_ticket || '',
            without_variation_price: row?.without_variation_price || '',
            language: row?.language || '',
        });
        setEditOpen(true);
    }

    const handleEditClose = () => {
        setEditOpen(false);
        setFormErrors({});
        setEditData({
            id: '',
            price: '',
            ticket_name: '',
            description: '',
            avail_ticket: '',
            variation_ticket: [],
            variation_ticket_type: [],
            variation_name: [],
            variation_price: [],
            limited_ticket: '',
            without_variation_price: '',
            language: '',
        });
        setVariations([{ variation_name: '', variation_price: '', variation_ticket: '', variation_ticket_type: 'Unlimited' }]);
    }

    // Sorting state - default to newest first
    const [orderBy, setOrderBy] = useState('createdAt')
    const [order, setOrder] = useState('desc')

    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc'
        setOrder(isAsc ? 'desc' : 'asc')
        setOrderBy(property)
    }

    const sortedData = [...quizType].sort((a, b) => {
        // For date fields, newest first by default
        if (orderBy === 'createdAt' || orderBy === 'id') {
            if (order === 'desc') {
                return new Date(b[orderBy]) - new Date(a[orderBy])
            } else {
                return new Date(a[orderBy]) - new Date(b[orderBy])
            }
        }

        // For other fields
        if (a[orderBy] < b[orderBy]) {
            return order === 'asc' ? -1 : 1
        }
        if (a[orderBy] > b[orderBy]) {
            return order === 'asc' ? 1 : -1
        }
        return 0
    })

    // pagination
    const paginatedData = sortedData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    )

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10))
        setCurrentPage(1)
    }
    // form error and submit
    const [formErrors, setFormErrors] = useState({})

    const validateFields = (data) => {
        let errors = {}
        if (!data.ticket_name) errors.ticket_name = 'Ticket name is required'
        if (!data.price) errors.price = 'Price type is required'
        if (!data.description) errors.description = 'Description is required'
        if (!data.language) errors.language = 'Language is required'

        if (data.price === 'without_variation' && !data.without_variation_price) {
            errors.without_variation_price = 'Price is required'
        }

        if (data.price === 'variation_wise') {
            variations.forEach((variation, index) => {
                if (!variation.variation_name) {
                    errors[`variation_name_${index}`] = 'Variation name is required'
                }
                if (!variation.variation_price) {
                    errors[`variation_price_${index}`] = 'Variation price is required'
                }
                if (variation.variation_ticket_type === 'Limited' && !variation.variation_ticket) {
                    errors[`variation_ticket_${index}`] = 'Ticket quantity is required'
                }
            })
        }

        if (data.price === 'Free' && data.avail_ticket === 'Limited' && !data.limited_ticket) {
            errors.limited_ticket = 'Ticket quantity is required'
        }

        if (!data.language) errors.language = 'Language is required'

        return errors
    }

    const handleChange = (e) => {
        const { name, value } = e.target
        setEditData(prev => ({
            ...prev,
            [name]: value
        }))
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

        try {
            // Prepare the data to be sent
            const ticketData = {
                ...EditData,
                variation_name: variations.map(v => v.variation_name),
                variation_price: variations.map(v => v.variation_price),
                variation_ticket: variations.map(v => v.variation_ticket),
                variation_ticket_type: variations.map(v => v.variation_ticket_type)
            };

            if (EditData.id) {
                // Update existing ticket
                const response = await TicketService.putData(EditData.id, ticketData);
                if (response.success) {
                    toast.success('Ticket updated successfully');
                    getdata(); // Refresh the data
                    handleEditClose();
                } else {
                    toast.error(response.message || 'Failed to update ticket');
                }
            }
        } catch (error) {
            toast.error(EditData.id ? "Failed to update ticket" : "Failed to add ticket");
            console.error(error);
        }
    }

    const addVariation = () => {
        const newVariations = [
            ...variations,
            { variation_name: '', variation_price: '', variation_ticket: '', variation_ticket_type: 'Unlimited' }
        ];
        setVariations(newVariations);
    };

    const handleChangeVariation = (index, e) => {
        const { name, value } = e.target;
        const updated = [...variations];
        updated[index][name] = value;
        setVariations(updated);

        // Clear error when user starts typing
        if (formErrors[`${name}_${index}`]) {
            setFormErrors(prev => ({ ...prev, [`${name}_${index}`]: '' }));
        }
    };

    const removeVariation = (index) => {
        const updated = [...variations];
        updated.splice(index, 1);
        setVariations(updated);

        // Remove any errors for this variation
        const newErrors = { ...formErrors };
        ['variation_name', 'variation_price', 'variation_ticket', 'variation_ticket_type'].forEach(field => {
            delete newErrors[`${field}_${index}`];
        });
        setFormErrors(newErrors);
    };

    // language
    const [languages, setLanguages] = useState([]);

    useEffect(() => {
        const getLanguages = async () => {
            const response = await LanguageService.Get();
            if (response.success === true) {
                setLanguages(response.data);
            }
        }
        getLanguages();
    }, [])

    // delete Ticket
    const deleteId = async (id) => {
        const response = await TicketService.deleteData(id);
        toast.success(response?.message);
        getdata();
    }



    return (
        <div>
            <Dialog
                onClose={handleEditClose}
                aria-labelledby='customized-dialog-title'
                open={Editopen}
                fullWidth
                maxWidth='md'
                closeAfterTransition={false}
                PaperProps={{ sx: { overflow: 'visible' } }}
            >
                <DialogTitle id='customized-dialog-title'>
                    <Typography variant='h5' component='span'>
                        Edit Ticket
                    </Typography>
                    <DialogCloseButton onClick={handleEditClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>
                    <div className='flex flex-col'>
                        <FormControl error={!!formErrors.price} component="fieldset" className='m-2'>
                            <FormLabel component="legend">Price:</FormLabel>
                            <RadioGroup
                                row
                                aria-label='price'
                                onChange={handleChange}
                                name='price'
                                value={EditData.price}
                            >
                                <FormControlLabel value='Free' control={<Radio size='small' />} label='Free Tickets' />
                                <FormControlLabel value='variation_wise' control={<Radio />} label='Variation Wise' />
                                <FormControlLabel value='without_variation' control={<Radio />} label='Without Variation' />
                            </RadioGroup>
                            <FormHelperText>{formErrors.price}</FormHelperText>
                        </FormControl>

                        {EditData.price === 'Free' && (
                            <div className='border-2 border-gray-500 rounded-md mx-2 shadow'>
                                <FormControl error={!!formErrors.avail_ticket} component="fieldset" className='m-2'>
                                    <FormLabel component="legend">Total Number of Available Tickets:</FormLabel>
                                    <RadioGroup
                                        row
                                        aria-label='available-tickets'
                                        onChange={handleChange}
                                        name='avail_ticket'
                                        value={EditData.avail_ticket}
                                    >
                                        <FormControlLabel value='Unlimited' control={<Radio size='small' />} label='Unlimited' />
                                        <FormControlLabel value='Limited' control={<Radio />} label='Limited' />
                                    </RadioGroup>
                                    <FormHelperText>{formErrors.avail_ticket}</FormHelperText>
                                </FormControl>

                                {EditData.price === 'Free' && EditData.avail_ticket === 'Limited' && (
                                    <div className='m-2'>
                                        <CustomTextField
                                            className='w-96'
                                            name='limited_ticket'
                                            label='Total Number of Available Tickets'
                                            onChange={handleChange}
                                            value={EditData.limited_ticket || ''}
                                            multiline
                                            rows={1}
                                            variant='outlined'
                                            error={!!formErrors.limited_ticket}
                                            helperText={formErrors.limited_ticket}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className='m-2'>
                        <CustomTextField
                            fullWidth
                            name='ticket_name'
                            label='Ticket Name'
                            onChange={handleChange}
                            value={EditData.ticket_name || ''}
                            multiline
                            rows={1}
                            variant='outlined'
                            error={!!formErrors.ticket_name}
                            helperText={formErrors.ticket_name}
                        />
                    </div>

                    <div className='m-2'>
                        <CustomTextField
                            fullWidth
                            className='mb-2'
                            name='description'
                            label='Description'
                            onChange={handleChange}
                            value={EditData.description || ''}
                            multiline
                            rows={6}
                            variant='outlined'
                            error={!!formErrors.description}
                            helperText={formErrors.description}
                        />
                    </div>

                    {EditData.price === 'variation_wise' && (
                        <div className='space-y-4 my-2'>
                            {variations.map((item, index) => (
                                <div
                                    key={index}
                                    className='flex flex-wrap items-center m-2 border-2 border-gray-300 p-4 shadow-md rounded-md gap-2 justify-between'
                                >
                                    <CustomTextField
                                        name='variation_name'
                                        label='Variation Name'
                                        onChange={(e) => handleChangeVariation(index, e)}
                                        value={item.variation_name}
                                        className='w-52'
                                        error={!!formErrors[`variation_name_${index}`]}
                                        helperText={formErrors[`variation_name_${index}`]}
                                    />

                                    <CustomTextField
                                        name='variation_price'
                                        label='Variation Price'
                                        onChange={(e) => handleChangeVariation(index, e)}
                                        value={item.variation_price}
                                        className='w-52'
                                        error={!!formErrors[`variation_price_${index}`]}
                                        helperText={formErrors[`variation_price_${index}`]}
                                    />

                                    <FormControl component="fieldset" className='m-2'>
                                        <FormLabel component="legend">Ticket Availability:</FormLabel>
                                        <RadioGroup
                                            row
                                            aria-label='variation-ticket-type'
                                            name='variation_ticket_type'
                                            value={item.variation_ticket_type || 'Unlimited'}
                                            onChange={(e) => handleChangeVariation(index, e)}
                                        >
                                            <FormControlLabel value='Unlimited' control={<Radio size='small' />} label='Unlimited' />
                                            <FormControlLabel value='Limited' control={<Radio />} label='Limited' />
                                        </RadioGroup>
                                    </FormControl>

                                    {item.variation_ticket_type === 'Limited' && (
                                        <CustomTextField
                                            name='variation_ticket'
                                            label='Ticket Quantity'
                                            onChange={(e) => handleChangeVariation(index, e)}
                                            value={item.variation_ticket}
                                            className='w-52'
                                            error={!!formErrors[`variation_ticket_${index}`]}
                                            helperText={formErrors[`variation_ticket_${index}`]}
                                        />
                                    )}

                                    <IconButton
                                        color='error'
                                        onClick={() => removeVariation(index)}
                                        disabled={variations.length === 1}
                                    >
                                        <Trash2 size={20} />
                                    </IconButton>
                                </div>
                            ))}

                            <Button
                                variant='outlined'
                                startIcon={<Plus size={18} />}
                                onClick={addVariation}
                                className='mt-2 mx-2'
                            >
                                Add Variation
                            </Button>
                        </div>
                    )}

                    <div className='flex items-center gap-2 justify-between flex-wrap'>
                        <div className='m-2'>
                            <CustomTextField
                                select
                                className='w-96'
                                name='language'
                                label='Language'
                                value={EditData.language || ''}
                                onChange={handleChange}
                                error={!!formErrors.language}
                                helperText={formErrors.language}
                            >
                                {languages.map((language) => (
                                    <MenuItem key={language._id} value={language._id}>  {/* Use _id as the value */}
                                        {language.name}
                                    </MenuItem>
                                ))}
                            </CustomTextField>

                        </div>

                        {
                            EditData.price === 'without_variation' && (
                                <div>
                                    <CustomTextField
                                        name='without_variation_price'
                                        label='Ticket Price'
                                        onChange={handleChange}
                                        value={EditData.without_variation_price || ''}
                                        className='w-96 m-2'
                                        variant='outlined'
                                        error={!!formErrors.without_variation_price}
                                        helperText={formErrors.without_variation_price}
                                    />
                                </div>
                            )
                        }
                    </div >
                </DialogContent >
                <DialogActions>
                    {hasPermission('quiz_user_details:edit') && (
                        <Button onClick={handleSubmit} variant='contained'>
                            Save changes
                        </Button>
                    )}
                    <Button onClick={handleEditClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                </DialogActions>
            </Dialog >

            {/* table */}
            < TableContainer className='shadow p-6' >
                <div className='flex justify-between items-center mb-4'>
                    <h3 className='mb-4'>Ticket Pricing</h3>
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
                        <Button variant='contained' onClick={handleClickOpen}>Add Ticket</Button>
                    </div>
                </div>
                <Table className={tableStyles.table}>
                    <TableHead>
                        <TableRow>
                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'ticket_name'}
                                    direction={orderBy === 'ticket_name' ? order : 'desc'}
                                    onClick={() => handleRequestSort('ticket_name')}
                                >
                                    Title
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'price'}
                                    direction={orderBy === 'price' ? order : 'desc'}
                                    onClick={() => handleRequestSort('price')}
                                >
                                    Price
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'avail_ticket'}
                                    direction={orderBy === 'avail_ticket' ? order : 'desc'}
                                    onClick={() => handleRequestSort('avail_ticket')}
                                >
                                    Tickets Available
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => (
                            <TableRow key={row._id} className='border-b'>
                                <TableCell className='p-2'>{row?.ticket_name}</TableCell>

                                <TableCell className='p-2'>
                                    {[row?.variation_price, row?.without_variation_price, row?.price]
                                        .filter(val => val && val.toString().trim() !== "")
                                        .join(", ")}
                                </TableCell>

                                <TableCell className='p-2'>
                                    {[
                                        ...(Array.isArray(row?.variation_ticket) ? row.variation_ticket : [row?.variation_ticket]),
                                        row?.variation_ticket_type,
                                        row?.limited_ticket,
                                        row?.avail_ticket
                                    ]
                                        .filter(val => val?.toString().trim())
                                        .join(", ")}
                                </TableCell>

                                <TableCell className='p-2'>
                                    <Pencil
                                        onClick={() => handleEditOpen(row)}
                                        className='text-blue-500 mx-2 size-5 cursor-pointer hover:scale-110 transition'
                                    />
                                    <Trash2
                                        onClick={() => deleteId(row._id)}
                                        className='text-red-500 mx-2 size-5 cursor-pointer hover:scale-110 transition'
                                    />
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
            </TableContainer >
        </div >
    )
}

export default TicketTable
