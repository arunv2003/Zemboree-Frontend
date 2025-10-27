'use client'
import React, { useState } from 'react'
import { TableRow, Table, TableContainer, TableHead, TableCell, TableSortLabel, TableBody, Typography, Button, FormControl, Select, MenuItem, Dialog, DialogTitle, DialogContent, DialogActions, Chip, Avatar } from '@mui/material'
import tableStyles from '@core/styles/table.module.css'
import PaginationRounded from '@views/apps/announce/list/pagination'
import { Pencil, Trash2 } from 'lucide-react'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { Box, InputLabel } from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import { toast } from 'react-toastify'
import Image from '@/services/imageService'
import ListingPackage from '@/services/listingPackage/PackageService'
import { useAuth } from '@/contexts/AuthContext'



const rowsPerPageOptions = [5, 10, 25, 50]

const statusStyle = {
    ACTIVE: "success",
    INACTIVE: 'error'
}

function PackageTable({ handleClickOpen, packages, GetPackageFun }) {

    const { hasPermission } = useAuth();
    const [EditData, setEditData] = useState({
        title: '',
        price: '',
        packageId: '',
        image: '',
        status: 'INACTIVE'
    });
    const [currentPage, setCurrentPage] = useState(1)
    const [rowsPerPage, setRowsPerPage] = useState(10)

    // Edit modal State
    const [Editopen, setEditOpen] = useState(false)
    const handleEditOpen = (row) => {
        setEditData(row)
        setEditOpen(true)
    }
    const handleEditClose = () => {
        setEditOpen(false)
        setFormErrors({})
    }

    // Sorting state
    const [orderBy, setOrderBy] = useState('id')
    const [order, setOrder] = useState('asc')

    const handleRequestSort = (property) => {
        const isAsc = orderBy === property && order === 'asc'
        setOrder(isAsc ? 'desc' : 'asc')
        setOrderBy(property)
    }

    const sortedData = [...packages].sort((a, b) => {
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

        if (!data.title.trim()) errors.title = 'Title is required'
        if (!data.price || isNaN(data.price)) errors.price = 'Valid price is required'
        if (!data.packageId.trim()) errors.packageId = 'Package ID is required'
        if (!data.image.trim()) errors.image = 'Image URL is required'
        if (!data.status) errors.status = 'Status is required'

        return errors
    }


    const handleInputChange = (e) => {
        const { name, value } = e.target
        setEditData(prev => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) || '' : value
        }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const handleImageChange = async (e) => {
        const { files } = e.target
        if (!files[0]) return

        try {
            const imageData = { image: files[0] }
            const result = await Image.uploadImage(imageData)

            if (result.data.url) {
                setEditData(prev => ({
                    ...prev,
                    image: result.data.url
                }))

                // Clear error when file is selected
                if (formErrors.image) {
                    setFormErrors(prev => ({ ...prev, image: '' }))
                }
            }
        } catch (error) {
            toast.error('Failed to upload image')
            console.error(error)
        }
    }



    const handleSubmit = async () => {
        const errors = validateFields(EditData);
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            toast.error('Please fill all required fields');
            return;
        }

        try {
            const response = await ListingPackage.update(EditData._id, EditData);
            toast.success('Package updated successfully');
            handleEditClose();
            GetPackageFun();
            // refresh table data if needed
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Failed to update package');
            console.error(error);
        }
    }

    const handleDelete = async (id) => {
        // if (!confirm('Are you sure you want to delete this package?')) return;

        try {
            const res = await ListingPackage.delete(id);
            toast.success(res.message || 'Package deleted successfully');
            GetPackageFun();
            // refresh table data if needed
        } catch (error) {
            toast.error(error?.response?.data?.message || 'Failed to delete package');
            console.error(error);
        }
    }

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
                        Edit Package
                    </Typography>
                    <DialogCloseButton onClick={handleEditClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>


                    <Box sx={{ pt: 2 }}>
                        {/* Title Input */}
                        <CustomTextField
                            className="w-full"
                            name="title"
                            label="Title"
                            onChange={handleInputChange}
                            value={EditData.title}
                            variant="outlined"
                            error={!!formErrors.title}
                            helperText={formErrors.title}
                            sx={{ mb: 3 }}
                        />

                        {/* Price Input */}
                        <CustomTextField
                            className="w-full"
                            name="price"
                            label="Price"
                            type="number"
                            onChange={(e) => {
                                const value = e.target.value;
                                if (value === '' || Number(value) >= 0) {
                                    handleInputChange(e);
                                }
                            }}
                            value={EditData.price}
                            variant="outlined"
                            error={!!formErrors.price}
                            helperText={formErrors.price}
                            sx={{ mb: 3 }}
                            inputProps={{ min: 0 }}
                        />

                        {/* Package ID Input */}
                        <CustomTextField
                            className="w-full"
                            name="packageId"
                            label="Package ID"
                            onChange={handleInputChange}
                            value={EditData.packageId}
                            variant="outlined"
                            error={!!formErrors.packageId}
                            helperText={formErrors.packageId}
                            sx={{ mb: 3 }}
                        />

                        {/* Image URL Input */}
                        <div className='my-2'>
                            <label htmlFor='image' className='text-sm'>
                                Image
                            </label>
                            <div>
                                <Button
                                    variant='outlined'
                                    component='label'
                                    className='w-full'
                                    sx={{ mb: 3 }}
                                >
                                    Upload File
                                    <input
                                        type='file'
                                        hidden
                                        name='image'
                                        onChange={handleImageChange}
                                        key={EditData.image ? 'file-selected' : 'file-empty'}
                                        accept="image/*"
                                    />
                                </Button>
                                {EditData.image && (
                                    <Typography variant='body2' className='mt-2 text-green-700 truncate'>
                                        <Avatar src={EditData.image} />
                                    </Typography>
                                )}
                                {formErrors.image && (
                                    <Typography variant='body2' color="error">
                                        {formErrors.image}
                                    </Typography>
                                )}
                            </div>
                        </div>

                        {/* Status Selection */}
                        <Box width="100%" mb={3}>
                            <FormControl fullWidth error={!!formErrors.status}>
                                <InputLabel>Status</InputLabel>
                                <Select
                                    name="status"
                                    value={EditData.status || ''}
                                    onChange={handleInputChange}
                                    label="Status"
                                >
                                    <MenuItem value="ACTIVE">ACTIVE</MenuItem>
                                    <MenuItem value="INACTIVE">INACTIVE</MenuItem>
                                </Select>
                                {formErrors.status && (
                                    <Typography variant="caption" color="error">
                                        {formErrors.status}
                                    </Typography>
                                )}
                            </FormControl>
                        </Box>

                    </Box>


                </DialogContent>
                <DialogActions>
                    {hasPermission('partner_packages:edit') && (
                        <Button onClick={handleSubmit} variant='contained'>
                            Edit Package
                        </Button>
                    )}
                    <Button onClick={handleEditClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>



            {/* table */}
            <TableContainer className='shadow p-6'>
                <div className='flex justify-between items-center mb-4'>
                    <h3 className='mb-4'>Partner Packages</h3>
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
                        {hasPermission('partner_packages:add') && <Button variant='contained' onClick={handleClickOpen}>Add Package</Button>}
                        {/* <Button variant='contained' onClick={handleClickOpen}>Add Package</Button> */}
                    </div>
                </div>
                <Table className={tableStyles.table}>
                    <TableHead>
                        <TableRow>
                            {/* <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === '_id'}
                                    direction={orderBy === '_id' ? order : 'asc'}
                                    onClick={() => handleRequestSort('_id')}
                                >
                                    ID
                                </TableSortLabel>
                            </TableCell> */}

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'title'}
                                    direction={orderBy === 'title' ? order : 'asc'}
                                    onClick={() => handleRequestSort('title')}
                                >
                                    Title
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'price'}
                                    direction={orderBy === 'price' ? order : 'asc'}
                                    onClick={() => handleRequestSort('price')}
                                >
                                    Price
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'packageId'}
                                    direction={orderBy === 'packageId' ? order : 'asc'}
                                    onClick={() => handleRequestSort('packageId')}
                                >
                                    Package ID
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'image'}
                                    direction={orderBy === 'image' ? order : 'asc'}
                                    onClick={() => handleRequestSort('image')}
                                >
                                    Image
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>
                                <TableSortLabel
                                    active={orderBy === 'status'}
                                    direction={orderBy === 'status' ? order : 'asc'}
                                    onClick={() => handleRequestSort('status')}
                                >
                                    Status
                                </TableSortLabel>
                            </TableCell>

                            <TableCell className='p-2'>Action</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => (
                            <TableRow key={row._id} className='border-b'>
                                {/* <TableCell className='p-2 max-w-xs overflow-clip text-ellipsis whitespace-nowrap'>
                                    <div className='font-medium'>{row._id}</div>
                                </TableCell> */}

                                <TableCell className='p-2'>{row?.title}</TableCell>
                                <TableCell className='p-2'>{row?.price}</TableCell>
                                <TableCell className='p-2'>{row?.packageId}</TableCell>
                                <TableCell className='p-2'>
                                    <Avatar src={row?.image} />
                                </TableCell>
                                <TableCell className='p-2'>
                                    <Chip label={row?.status} variant='tonal' color={statusStyle[row?.status]} size='small' /></TableCell>
                                <TableCell className='p-2'>
                                    {hasPermission('partner_packages:edit') && (
                                        <Pencil
                                            onClick={() => handleEditOpen(row)}
                                            className='text-blue-500 mx-2 size-5 cursor-pointer hover:scale-110 transition'
                                        />
                                    )}
                                    {hasPermission('partner_packages:delete') && (
                                        <Trash2
                                            onClick={() => handleDelete(row._id)}
                                            className='text-red-500 mx-2 size-5 cursor-pointer hover:scale-110 transition'
                                        />)}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                <div className='flex flex-col sm:flex-row justify-between items-center m-4 gap-4'>
                    <Typography variant='body2' className='text-gray-600'>
                        Showing {(currentPage - 1) * rowsPerPage + 1}–{Math.min(currentPage * rowsPerPage, packages.length)} of {packages.length} entries
                    </Typography>
                    <PaginationRounded
                        count={Math.ceil(packages.length / rowsPerPage)}
                        page={currentPage}
                        onChange={(event, value) => setCurrentPage(value)}
                    />
                </div>
            </TableContainer>
        </div >
    )
}

export default PackageTable
