'use client'
import React, { useState, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { Box, Typography, IconButton, Avatar, Menu, MenuItem, CircularProgress } from '@mui/material'
import { toast } from 'react-toastify'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import ImageService from '@/services/imageService'

const FileUploaderMultiple = ({
    onFileSelect,
    maxFiles = 5,
    acceptedFormats = ['image/jpeg', 'image/png', 'image/webp'],
    initialImages = []
}) => {
    const [files, setFiles] = useState(Array(maxFiles).fill(null))
    const [coverImageIndex, setCoverImageIndex] = useState(0)
    const [menuAnchor, setMenuAnchor] = useState(null)
    const [currentMenuIndex, setCurrentMenuIndex] = useState(null)
    const [uploading, setUploading] = useState(false)
    const [uploadingIndex, setUploadingIndex] = useState(null)

    // Initialize with existing images if in edit mode
    useEffect(() => {
        if (initialImages && initialImages.length > 0) {
            const updatedFiles = [...files]
            initialImages.forEach((imageUrl, index) => {
                if (index < maxFiles) {
                    updatedFiles[index] = {
                        url: imageUrl,
                        isUploaded: true // Mark as already uploaded
                    }
                }
            })
            setFiles(updatedFiles)
        }
    }, [initialImages])

    const uploadImageToServer = async (file, index) => {
        try {
            setUploadingIndex(index)
            const formData = new FormData()
            formData.append('image', file)

            const response = await ImageService.uploadImage(formData)

            if (response.data?.url) {
                return response.data.url
            } else {
                throw new Error('Failed to get image URL from server')
            }
        } catch (error) {
            console.error('Error uploading image:', error)
            toast.error('Error uploading image')
            throw error
        } finally {
            setUploadingIndex(null)
        }
    }

    const { getRootProps, getInputProps } = useDropzone({
        multiple: true,
        maxFiles: maxFiles,
        maxSize: 2 * 1024 * 1024, // 2MB per file
        accept: {
            'image/*': acceptedFormats
        },
        onDrop: async (acceptedFiles) => {
            if (acceptedFiles.length === 0) return

            setUploading(true)

            const updatedFiles = [...files]
            let fileIndex = 0
            const uploadedUrls = []

            try {
                for (let i = 0; i < updatedFiles.length && fileIndex < acceptedFiles.length; i++) {
                    if (updatedFiles[i] === null) {
                        const file = acceptedFiles[fileIndex]

                        if (file instanceof File && file.size > 0 && file.type) {
                            try {
                                // Create a temporary preview
                                const tempUrl = URL.createObjectURL(file)
                                updatedFiles[i] = {
                                    url: tempUrl,
                                    file: file,
                                    isUploaded: false, // Not uploaded to server yet
                                    isUploading: true
                                }

                                // Upload to server and get the permanent URL
                                const imageUrl = await uploadImageToServer(file, i)

                                // Replace temp URL with permanent URL
                                updatedFiles[i] = {
                                    url: imageUrl,
                                    file: file,
                                    isUploaded: true,
                                    isUploading: false
                                }

                                uploadedUrls.push(imageUrl)
                                fileIndex++
                            } catch (error) {
                                console.error('Failed to upload file:', file.name, error)
                                // Remove the failed upload
                                updatedFiles[i] = null
                                fileIndex++
                            }
                        } else {
                            console.warn('Invalid file skipped:', file)
                            fileIndex++
                        }
                    }
                }

                setFiles(updatedFiles)

                // Get all uploaded URLs (including existing ones)
                const allUrls = updatedFiles
                    .filter(file => file !== null && file.isUploaded)
                    .map(file => file.url)

                onFileSelect(allUrls)
            } catch (error) {
                toast.error('Failed to upload some images')
            } finally {
                setUploading(false)
            }
        },
        onDropRejected: () => {
            toast.error('Only image files under 2 MB are allowed.', { autoClose: 3000 })
        }
    })

    const handleRemove = async (index) => {
        const updatedFiles = [...files]

        // If it's a newly uploaded file, we might want to delete from server too
        // For now, just remove from local state
        updatedFiles[index] = null

        if (index === coverImageIndex) {
            const newCoverIndex = updatedFiles.findIndex((file, i) => i !== index && file !== null)
            setCoverImageIndex(newCoverIndex !== -1 ? newCoverIndex : 0)
        }

        setFiles(updatedFiles)

        // Get all remaining URLs
        const remainingUrls = updatedFiles
            .filter(file => file !== null && file.isUploaded)
            .map(file => file.url)

        onFileSelect(remainingUrls)
    }

    const handleSetAsCover = (index) => {
        setCoverImageIndex(index)
        setMenuAnchor(null)
        setCurrentMenuIndex(null)
    }

    const handleMenuOpen = (event, index) => {
        setMenuAnchor(event.currentTarget)
        setCurrentMenuIndex(index)
    }

    const handleMenuClose = () => {
        setMenuAnchor(null)
        setCurrentMenuIndex(null)
    }

    const onDragEnd = (result) => {
        if (!result.destination) return

        const items = Array.from(files)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)

        setFiles(items)

        // Update cover image index if it was moved
        if (result.source.index === coverImageIndex) {
            setCoverImageIndex(result.destination.index)
        } else if (
            result.source.index < coverImageIndex &&
            result.destination.index >= coverImageIndex
        ) {
            setCoverImageIndex(coverImageIndex - 1)
        } else if (
            result.source.index > coverImageIndex &&
            result.destination.index <= coverImageIndex
        ) {
            setCoverImageIndex(coverImageIndex + 1)
        }
    }

    return (
        <Box>
            <Box {...getRootProps()} sx={{ cursor: 'pointer', mb: 3 }}>
                <input {...getInputProps()} />
                <Box sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    p: 3,
                    border: '1px dashed',
                    borderColor: 'divider',
                    borderRadius: 1,
                    backgroundColor: 'action.hover'
                }}>
                    <Avatar variant='rounded' sx={{ width: 48, height: 48, mb: 1, backgroundColor: 'primary.main' }}>
                        <i className='tabler-upload' />
                    </Avatar>
                    <Typography variant='body2' textAlign='center'>
                        Drop images here or click to upload
                    </Typography>
                    <Typography variant='caption' color='text.secondary' textAlign='center'>
                        You can upload up to {maxFiles} images (Max 2MB each)
                    </Typography>
                </Box>
            </Box>

            <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="images" direction="horizontal">
                    {(provided) => (
                        <Box
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}
                        >
                            {files.map((file, index) => (
                                <Draggable
                                    key={index}
                                    draggableId={`image-${index}`}
                                    index={index}
                                    isDragDisabled={file === null || file.isUploading}
                                >
                                    {(provided, snapshot) => (
                                        <Box
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                            sx={{
                                                position: 'relative',
                                                width: 100,
                                                height: 100,
                                                border: '2px solid',
                                                borderColor: index === coverImageIndex ? 'primary.main' : (file ? 'transparent' : 'divider'),
                                                borderRadius: 1,
                                                overflow: 'hidden',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                backgroundColor: file ? 'transparent' : 'action.hover',
                                                opacity: snapshot.isDragging ? 0.7 : 1,
                                                transform: snapshot.isDragging ? 'scale(1.05)' : 'scale(1)',
                                                transition: 'all 0.2s ease',
                                                cursor: file && !file.isUploading ? 'grab' : 'default',
                                                '&:active': {
                                                    cursor: file && !file.isUploading ? 'grabbing' : 'default'
                                                }
                                            }}
                                        >
                                            {file ? (
                                                <>
                                                    {file.isUploading || uploadingIndex === index ? (
                                                        <CircularProgress size={24} />
                                                    ) : (
                                                        <img
                                                            src={file.url}
                                                            alt={`Uploaded file ${index}`}
                                                            style={{
                                                                width: '100%',
                                                                height: '100%',
                                                                objectFit: 'cover'
                                                            }}
                                                        />
                                                    )}

                                                    {/* Three dots menu button */}
                                                    {!file.isUploading && (
                                                        <IconButton
                                                            onClick={(e) => handleMenuOpen(e, index)}
                                                            size="small"
                                                            sx={{
                                                                position: 'absolute',
                                                                top: 2,
                                                                right: 2,
                                                                backgroundColor: 'background.paper',
                                                                boxShadow: 1,
                                                                '&:hover': {
                                                                    backgroundColor: 'background.paper'
                                                                }
                                                            }}
                                                        >
                                                            <i className='tabler-dots-vertical text-sm' />
                                                        </IconButton>
                                                    )}

                                                    {/* Remove button */}
                                                    {!file.isUploading && (
                                                        <IconButton
                                                            onClick={() => handleRemove(index)}
                                                            size="small"
                                                            sx={{
                                                                position: 'absolute',
                                                                top: 2,
                                                                left: 2,
                                                                backgroundColor: 'background.paper',
                                                                boxShadow: 1,
                                                                '&:hover': {
                                                                    backgroundColor: 'background.paper'
                                                                }
                                                            }}
                                                        >
                                                            <i className='tabler-x text-sm' />
                                                        </IconButton>
                                                    )}

                                                    {/* Cover image badge */}
                                                    {index === coverImageIndex && !file.isUploading && (
                                                        <Box
                                                            sx={{
                                                                position: 'absolute',
                                                                bottom: 4,
                                                                left: 4,
                                                                backgroundColor: 'primary.main',
                                                                color: 'white',
                                                                px: 1,
                                                                py: 0.5,
                                                                borderRadius: 1,
                                                                fontSize: '0.7rem',
                                                                fontWeight: 'bold'
                                                            }}
                                                        >
                                                            Cover
                                                        </Box>
                                                    )}
                                                </>
                                            ) : (
                                                <Typography variant='caption' color='text.secondary'>
                                                    {index === 0 ? 'Cover' : `Image ${index + 1}`}
                                                </Typography>
                                            )}
                                        </Box>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </Box>
                    )}
                </Droppable>
            </DragDropContext>

            {/* Three dots menu */}
            <Menu
                anchorEl={menuAnchor}
                open={Boolean(menuAnchor)}
                onClose={handleMenuClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
            >
                <MenuItem onClick={() => handleSetAsCover(currentMenuIndex)}>
                    <i className='tabler-star mr-2' /> Set as Cover Image
                </MenuItem>
            </Menu>

            <Typography variant='caption' color='text.secondary' sx={{ mt: 2, display: 'block' }}>
                💡 Drag images to reorder or use the menu to set any image as cover
            </Typography>
        </Box>
    )
}

export default FileUploaderMultiple
