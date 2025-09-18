'use client'

import React, { useState } from 'react'
import {
    Box,
    Button,
    Typography,
    IconButton,
    ImageList,
    ImageListItem,
    ImageListItemBar,
    Tooltip,
    CircularProgress,
    Chip
} from '@mui/material'
import PhotoCamera from '@mui/icons-material/PhotoCamera'
import DeleteIcon from '@mui/icons-material/Close'
import ImageService from '@/services/imageService'
import { useUpdateListingFormContext } from '@/hooks/updateListingForm'

export default function MultipleImagesUploader({ title, images, setImages, errorKey , folderPath }) {
    const [loading, setLoading] = useState(false)
    const { galleryErrors, setRemovedBusinessImageIds } = useUpdateListingFormContext()

    const handleFileChange = async (e) => {
        const files = Array.from(e.target.files)
        if (!files.length) return

        setLoading(true)
        try {
            const uploaded = await ImageService.uploadMultipleImage(files, { folder: folderPath })
            const newImages = uploaded?.data?.map(item => ({
                url: item.url,
                status: 'PENDING'
            })) || []

            setImages(prev => [...prev, ...newImages])

        } catch (err) {
            console.error('Upload failed:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleRemove = async (index, url) => {
        const removed = images[index]
        if (removed?._id) {
            setRemovedBusinessImageIds(prev => [...prev, removed._id])
        }
        await ImageService.deleteImage(url);
        const updated = [...images]
        updated.splice(index, 1)
        setImages(updated)
    }

    return (
        <Box sx={{ mb: 4 }}>
            <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 600 }}>
                {title}
            </Typography>

            <Button
                variant="contained"
                component="label"
                startIcon={<PhotoCamera />}
                sx={{ mb: 2 }}
                disabled={loading}
            >
                {loading ? 'Uploading...' : `Upload ${title}`}
                <input
                    hidden
                    accept="image/*"
                    multiple
                    type="file"
                    onChange={handleFileChange}
                />
            </Button>

            {loading && <CircularProgress size={24} sx={{ ml: 2 }} />}

            {images.length > 0 && (
                <ImageList cols={4} gap={12} sx={{ mt: 1 }}>
                    {images.map((img, index) => (
                        <ImageListItem key={index}>
                            <img
                                src={img?.url}
                                alt={`${title}-${index}`}
                                loading="lazy"
                                style={{
                                    height: 140,
                                    width: '100%',
                                    objectFit: 'cover',
                                    borderRadius: 8,
                                }}
                            />

                            <ImageListItemBar
                                sx={{
                                    background: 'rgba(0, 0, 0, 0.5)',
                                    height: 30,
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    pr: 1,
                                    pl: 1
                                }}
                                position="top"
                                title={
                                    <Typography variant="caption" color="white">
                                        {img?.status || 'N/A'}
                                    </Typography>
                                }
                                actionIcon={
                                    <Tooltip title="Remove">
                                        <IconButton
                                            size="small"
                                            onClick={() => handleRemove(index , img.url)}
                                            sx={{ color: 'white' }}
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                }
                            />
                        </ImageListItem>
                    ))}
                </ImageList>
            )}

            {galleryErrors?.[errorKey] && (
                <Typography color="red" variant="body2" sx={{ mt: 1 }}>
                    {galleryErrors[errorKey]}
                </Typography>
            )}
        </Box>
    )
}
