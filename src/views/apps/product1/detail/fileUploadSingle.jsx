// src/views/products/ImageOptionUploader.js
import React, { useState, useRef } from 'react';
import { Box, Button, IconButton, InputAdornment, Typography } from '@mui/material';
import CustomTextField from '@core/components/mui/TextField';
import { toast } from 'react-toastify';
import ImageService from '@/services/imageService' // Assuming your Image upload service path

const ImageOptionUploader = ({ initialImageUrl, onChange, label = 'Image' }) => {
    const [fileName, setFileName] = useState('');
    const [imageUrl, setImageUrl] = useState(initialImageUrl || ''); // Store the actual URL
    const fileInputRef = useRef(null);
    const [imageLoader, setImageLoader] = useState(false); // To show loading state

    // Effect to update internal state if initialImageUrl changes from parent
    React.useEffect(() => {
        if (initialImageUrl) {
            setImageUrl(initialImageUrl);
            // Attempt to extract file name if it's a URL
            try {
                const url = new URL(initialImageUrl);
                const pathSegments = url.pathname.split('/');
                setFileName(pathSegments[pathSegments.length - 1]);
            } catch (e) {
                setFileName('File chosen'); // Generic if URL parsing fails
            }
        } else {
            setImageUrl('');
            setFileName('');
        }
    }, [initialImageUrl]);

    const handleFileUpload = async (e) => {
        try {
            setImageLoader(true);
            const selectedFile = e.target.files?.[0];
            if (!selectedFile) {
                setFileName('');
                setImageUrl('');
                onChange(''); // Clear the parent's value
                return;
            }

            const formData = new FormData();
            formData.append('image', selectedFile);

            const imageUrls = await ImageService.uploadImage(formData); //

            if (imageUrls?.data?.url) { //
                setFileName(selectedFile.name); //
                setImageUrl(imageUrls.data.url); //
                onChange(imageUrls.data.url); // Pass the URL up to the parent form
            } else {
                throw new Error('Image URL not received');
            }
        } catch (error) {
            console.error('Error uploading image:', error);
            toast.error('Error uploading image');
            setFileName('');
            setImageUrl('');
            onChange(''); // Clear the parent's value on error
        } finally {
            setImageLoader(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = ''; // Clear the input so same file can be selected again
            }
        }
    };

    const handleRemoveFile = () => {
        setFileName('');
        setImageUrl('');
        onChange(''); // Clear the parent's value
        if (fileInputRef.current) {
            fileInputRef.current.value = ''; // Clear the actual file input
        }
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div className='flex items-end gap-4'>
                <CustomTextField
                    label={`${label}*`}
                    type='text'
                    placeholder='No file chosen'
                    value={fileName}
                    className='flex-auto'
                    InputProps={{
                        readOnly: true,
                        endAdornment: fileName && (
                            <InputAdornment position='end'>
                                <IconButton size='small' edge='end' onClick={handleRemoveFile}>
                                    <i className='tabler-x' />
                                </IconButton>
                            </InputAdornment>
                        )
                    }}
                    sx={{
                        '& .MuiInputBase-input': { // Style the input text to prevent overflow
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis'
                        }
                    }}
                />
                <Button component='label' variant='tonal' disabled={imageLoader}>
                    {imageLoader ? 'Uploading...' : 'Choose'}
                    <input hidden type='file' onChange={handleFileUpload} ref={fileInputRef} accept="image/*" />
                </Button>
            </div>
            {imageUrl && (
                <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
                    <img src={imageUrl} alt="Uploaded" style={{ maxWidth: 80, maxHeight: 80, objectFit: 'contain', border: '1px solid #eee', borderRadius: '4px' }} />
                    <Typography variant="caption" color="text.secondary">
                        {fileName}
                    </Typography>
                </Box>
            )}
            {!imageUrl && !imageLoader && (
                <Typography variant="caption" color="error">
                    Image is required.
                </Typography>
            )}
        </Box>
    );
};

export default ImageOptionUploader;
