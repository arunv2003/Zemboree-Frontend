'use client'

import { useState, useEffect } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import CustomTextField from '@core/components/mui/TextField'
import { Box, Stack, MenuItem } from '@mui/material'

import approvalService from "@/services/approval/approval.service"
import { toast } from 'react-toastify'

import DialogCloseButton from '../DialogCloseButton'

const ViewBusinessImage = ({ open, setOpen, data, onSuccess }) => {
    const [imageStatuses, setImageStatuses] = useState({});

    // Local state to store the array of image objects. 
    // This state is initialized from `initialImageData` prop and can be updated locally.
    const [images, setImages] = useState([]);
    // console.log(data, "datda datda");

    const currentBusinessId = data?._id;

    useEffect(() => {
        if (data) {
            setImages(data); // Set the local images state
            const initialStatuses = {};
            data.forEach(img => {
                initialStatuses[img._id] = img.status || 'PENDING';
            });
            setImageStatuses(initialStatuses);
        }
    }, [data]);

    const handleClose = () => {
        setOpen(false);
        setImageStatuses({});
    }

    const allowedImageStatuses = [
        { value: 'APPROVED', label: 'APPROVED' },
        { value: 'REJECTED', label: 'REJECTED' },
        { value: 'PENDING', label: 'PENDING' },
    ];

    // Handler for when an individual image's status dropdown value changes
    const handleImageStatusChange = (imageId, newStatus) => {
        setImageStatuses(prevStatuses => ({
            ...prevStatuses,
            [imageId]: newStatus, // Update the status for the specific image ID
        }));
    };

    // Handler for when the "Update" button for an individual image is clicked
    const handleUpdateImageStatus = async (imageId) => {
        const statusToUpdate = imageStatuses[imageId]; // Get the selected status from the local state
        const businessId = currentBusinessId;

        // Input validation before making API call
        if (!imageId) {
            toast.error('Image ID is missing. Cannot update status.');
            return;
        }
        if (!businessId) {
            toast.error('Business ID is missing. Cannot update status.');
            return;
        }
        if (!statusToUpdate) {
            toast.error('Please select a status for the image.');
            return;
        }

        try {
            const response = await approvalService.updateBusinessImageStatus(imageId, { status: statusToUpdate, businessId: businessId });

            if (response && response.statusCode === 200) {
                toast.success(response.message || `Image status updated to ${statusToUpdate} successfully!`);

                setImages(prevImages => prevImages.map(img =>
                    img._id === imageId ? { ...img, status: statusToUpdate } : img
                ));
                onSuccess();
            } else {
                toast.error(response?.message || 'Failed to update image status.');
            }
        } catch (error) {
            console.error('Error updating image status:', error);
            toast.error(error.response?.data?.message || 'An error occurred while updating image status.');
        }
    };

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

            {/* Dialog Title */}
            <DialogTitle variant='h4' className='text-center'>
                Business Images Approval
            </DialogTitle>
            <Divider sx={{ my: 4 }} />
            <DialogContent dividers>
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
                                            label="Status"
                                            value={imageStatuses[image._id] || image.status || 'PENDING'}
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
                                            variant="contained" // Solid background button
                                            onClick={() => handleUpdateImageStatus(image._id)} // Calls update handler with image ID
                                            disabled={!imageStatuses[image._id] || imageStatuses[image._id] === (image.status || 'PENDING')}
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
            </DialogContent>

            <DialogActions className='justify-center gap-2 p-6'>
                <Button variant='tonal' color='secondary' onClick={handleClose}>
                    Close
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default ViewBusinessImage
