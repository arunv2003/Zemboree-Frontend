'use client'

import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import CustomTextField from '@core/components/mui/TextField'
import { Box, Tab, Tabs, Stack, MenuItem, DialogActions } from '@mui/material'
import approvalService from "@/services/approval/approval.service"

// Local Component
import DialogCloseButton from '../DialogCloseButton'
import { toast } from 'react-toastify'

const ViewApprovalDetail = ({ open, setOpen, data, onSuccess }) => {
    const [activeTab, setActiveTab] = useState(0)
    const [selectedStatus, setSelectedStatus] = useState('');
    const [imageStatuses, setImageStatuses] = useState({});
    const [reason, setReason] = useState('');
    const [errors, setErrors] = useState({});

    const { product, images } = data || {};
    console.log(product, images, "img % product");

    const productId = data?.product?._id;

    useState(() => {
        if (images) {
            const initialImageStatuses = {};
            images.forEach(image => {
                initialImageStatuses[image._id] = image.status || 'PENDING';
            });
            setImageStatuses(initialImageStatuses);
        }
    }, [images]);


    const handleClose = () => {
        setOpen(false);
        setSelectedStatus('');
        setReason('');
        setImageStatuses({});
    }

    const statuses = [
        { value: 'APPROVED', label: 'APPROVED' },
        { value: 'REJECTED', label: 'REJECTED' },
    ];

    const allowedImageStatuses = [
        { value: 'APPROVED', label: 'APPROVED' },
        { value: 'REJECTED', label: 'REJECTED' },
    ];

    const handleStatusChange = (event) => {
        const value = event.target.value

        setSelectedStatus(value);
        setErrors((prev) => ({ ...prev, selectedStatus: '' }));

        if (value !== 'REJECTED') {
            setReason('');
            setErrors((prev) => ({ ...prev, reason: '' }));
        }
    };

    const handleReasonChange = (e) => {
        setReason(e.target.value);
        setErrors((prev) => ({ ...prev, reason: '' }));
    };

    const handleImageStatusChange = (imageId, newStatus) => {
        setImageStatuses(prevStatuses => ({
            ...prevStatuses,
            [imageId]: newStatus
        }));
    };

    const handleApproveAllProductImages = async () => {
        if (!productId) {
            toast.error('Product ID is missing. Cannot approve all images.');
            return;
        }

        try {
            const response = await approvalService.allPoductImageApprove(productId);
            if (response && response.statusCode === 200) {
                toast.success(response.message || 'All pending images approved successfully!');
                onSuccess();
            } else {
                toast.error(response?.message || 'Failed to approve all images.');
            }
        } catch (error) {
            console.error('Error approving all images:', error);
            toast.error(error.response?.data?.message || 'An error occurred while approving all images.');
        }
    };

    const handleUpdateStatus = async () => {
        console.log("clicking", productId);

        if (!productId) {
            toast.error('Product ID is missing. Cannot update status.');
            return;
        }

        if (!selectedStatus) {
            toast.error('Please select a status to update.');
            return;
        }

        if (selectedStatus === 'REJECTED' && !reason.trim()) {
            toast.error('Reason is required when status is REJECTED');
            return;
        }

        const requestBody = {
            status: selectedStatus,
            reason: reason
        };

        try {
            const response = await approvalService.productApproval(productId, requestBody);

            if (response && response.statusCode === 200) {
                toast.success(response.message || `Status updated to ${selectedStatus} successfully!`);
                onSuccess()
                handleClose(); // Close the dialog on success
            } else {
                toast.error(response?.message || 'Failed to update status.');
            }
        } catch (error) {
            console.error('Error updating business status:', error);
            toast.error(error.response?.data?.message || 'An error occurred while updating status.');
        }
    };

    const handleUpdateImageStatus = async (imageId) => {
        const newStatus = imageStatuses[imageId];

        if (!productId || !imageId || !newStatus) {
            toast.error('Missing information to update image status.');
            return;
        }

        const requestBody = {
            productId,
            status: newStatus,
        };

        try {
            const response = await approvalService.updateProductImageStatus(imageId, requestBody); // You need to implement this service call.

            if (response && response.statusCode === 200) {
                toast.success(response.message || `Image status updated to ${newStatus} successfully!`);
                onSuccess()
                // handleClose();
            } else {
                toast.error(response?.message || 'Failed to update image status.');
            }
        } catch (error) {
            console.error('Error updating image status:', error);
            toast.error(error.response?.data?.message || 'An error occurred while updating image status.');
        }
    };

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue)
    }

    return (
        <Dialog
            fullWidth
            open={open}
            onClose={handleClose}
            maxWidth='md'
            scroll='body'
            sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
        >
            <DialogCloseButton onClick={handleClose} disableRipple>
                <i className='tabler-x' />
            </DialogCloseButton>

            <DialogTitle variant='h4' className='text-center'>
                Product Details
            </DialogTitle>

            <DialogContent dividers>
                <Tabs value={activeTab} onChange={handleTabChange} variant='scrollable' scrollButtons='auto'>
                    <Tab label='Product Info' />
                    <Tab label='Product Image Info' />
                </Tabs>

                <Box sx={{ mt: 3 }}>
                    {/* Product Info Tab */}
                    {activeTab === 0 && data?.product && (
                        <Grid container spacing={2}>
                            {/* Company Info Section */}
                            <Grid size={{ xs: 12 }}>
                                <Typography variant='h6' className='font-bold py-2' color='primary'>Product Information</Typography>
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Vendor Id:</Typography>
                                <Typography variant='body2'>{data?.product?.businessId?.vendorId || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Product Name:</Typography>
                                <Typography variant='body2'>{data?.product?.name || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Product Group Name:</Typography>
                                <Typography variant='body2'>{data.product?.productGroupId?.name || 'N/A'}</Typography> {/* Corrected access to productGroupId */}
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Actual Price:</Typography>
                                <Typography variant='body2'>{data?.product?.actualPrice || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Offer Price:</Typography>
                                <Typography variant='body2'>{data?.product?.offerPrice || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Stock:</Typography>
                                <Typography variant='body2'>{data?.product?.stock || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Status:</Typography>
                                <Typography variant='body2'>{data?.product?.status || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Description:</Typography>
                                <Typography variant='body2'>{data?.product?.description || 'N/A'}</Typography>
                            </Grid>

                            {/* Divider between sections */}
                            <Grid size={{ xs: 12 }}>
                                <Divider sx={{ my: 2 }} />
                            </Grid>
                            <Grid container spacing={2} alignItems="center" justifyContent="space-between" sx={{ pt: 3, width: '100%' }}>
                                {/* Left side: "Update Status :" label and Dropdown */}
                                <Grid item xs={12} sm={6}>
                                    <Stack direction="row" spacing={2} alignItems="center"> {/* Stack them horizontally */}
                                        <Typography variant='body2' color='text.primary' className='font-bold text-lg' sx={{ whiteSpace: 'nowrap' }} >
                                            Update Status :
                                        </Typography>
                                        <CustomTextField select fullWidth value={selectedStatus} onChange={handleStatusChange}
                                            SelectProps={{
                                                displayEmpty: true,
                                                renderValue: (selected) => (!selected ? <span>Select Status</span> : selected)
                                            }}
                                            size="small"
                                            sx={{ minWidth: 150 }}
                                        >
                                            {statuses.map((statusOption) => (
                                                <MenuItem key={statusOption.value} value={statusOption.value}>
                                                    {statusOption.label}
                                                </MenuItem>
                                            ))}
                                        </CustomTextField>
                                    </Stack>
                                </Grid>

                                {selectedStatus === 'REJECTED' && (
                                    <Grid item xs={12}>
                                        <CustomTextField label="Reason" multiline minRows={2} fullWidth value={reason} onChange={handleReasonChange} size="small"
                                            error={Boolean(errors.reason)} helperText={errors.reason}
                                        />
                                    </Grid>
                                )}

                                {/* Right side: Update Status Button and Close Button */}
                                <Grid item xs={12} sm={6} sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}> {/* Align to end */}
                                    <Button
                                        onClick={handleUpdateStatus}
                                        variant='contained'
                                        color='primary'
                                        disabled={!selectedStatus}
                                    >
                                        Update Status
                                    </Button>
                                    <Button onClick={handleClose} variant='outlined' color='secondary'>
                                        Close
                                    </Button>
                                </Grid>
                            </Grid>
                        </Grid>
                    )}

                    {/* Product Image Info Tab */}
                    {activeTab === 1 && data?.images && (
                        <Grid container spacing={2} direction='column'>

                            {/* Section: Location Info */}
                            <Grid size={{ xs: 12 }}>
                                <Typography variant='h6' gutterBottom>Product Images</Typography>
                            </Grid>

                            <Grid container spacing={2} >
                                {images && images.length > 0 ? (
                                    <Grid container spacing={4}>
                                        {images.map((image) => (
                                            <Grid item xs={12} sm={6} md={4} key={image._id}>
                                                <Box sx={{ border: '1px solid #eee', borderRadius: 1, p: 2 }}>
                                                    {/* The Image Preview */}
                                                    <img
                                                        src={image.url}
                                                        alt={`Business Image ${image._id}`}
                                                        style={{
                                                            width: '100%',
                                                            height: '150px', // Fixed height for consistency
                                                            objectFit: 'cover', // Ensures image covers the area without distortion
                                                            borderRadius: '4px'
                                                        }}
                                                    />
                                                    <Stack direction="row" spacing={2} alignItems="center" mt={2}>
                                                        {/* Status Dropdown */}
                                                        <CustomTextField
                                                            select
                                                            fullWidth
                                                            // label="Status" // Label can be added if desired
                                                            value={imageStatuses[image._id] || 'PENDING'} // Use state value, or 'PENDING' as default
                                                            onChange={(e) => handleImageStatusChange(image._id, e.target.value)}
                                                            size="small"
                                                        >
                                                            {allowedImageStatuses.map((option) => (
                                                                <MenuItem key={option.value} value={option.value}>
                                                                    {option.label}
                                                                </MenuItem>
                                                            ))}
                                                        </CustomTextField>

                                                        <Button
                                                            variant="contained"
                                                            onClick={() => handleUpdateImageStatus(image._id)}
                                                            // Disable if status hasn't changed from original or is not selected
                                                            disabled={!imageStatuses[image._id] || imageStatuses[image._id] === image.status}
                                                        >
                                                            Update
                                                        </Button>
                                                    </Stack>

                                                    <Typography variant="body2" color="text.secondary" mt={1}>
                                                        Current Status: {image.status || 'PENDING'}
                                                    </Typography>
                                                </Box>
                                            </Grid>
                                        ))}
                                    </Grid>
                                ) : (
                                    <Typography variant="body1" className='text-center'>
                                        No images available for this business.
                                    </Typography>
                                )}
                            </Grid>

                            <DialogContent sx={{ justifyContent: 'flex-end', my: 3, gap: 4 }} >
                                {images && images.length > 0 && (
                                    <Button
                                        onClick={handleApproveAllProductImages}
                                        variant='contained'
                                        color='success'
                                    >
                                        Approve All Pending Images
                                    </Button>
                                )}
                                <Button onClick={handleClose} variant='outlined' color='secondary'>
                                    Close
                                </Button>
                            </DialogContent>

                        </Grid>
                    )}

                </Box>
            </DialogContent>
        </Dialog >
    )
}

export default ViewApprovalDetail
