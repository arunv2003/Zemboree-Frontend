'use client'
import React, { useState, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import {
  Box,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  CircularProgress,
  Button
} from '@mui/material'
import { toast } from 'react-toastify'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import ImageService from '@/services/imageService'
import { useproductContext } from '@/contexts/productContext'

const FileUploaderMultiple = ({
  onFileSelect, // optional callback
  maxFiles = 5,
  acceptedFormats = ['image/jpeg', 'image/png', 'image/webp'],
}) => {
  const { handleFormChange, formData } = useproductContext()
  const [files, setFiles] = useState(Array(maxFiles).fill(null))
  const [coverImageIndex, setCoverImageIndex] = useState(0)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [currentMenuIndex, setCurrentMenuIndex] = useState(null)

  // 🔹 helper: update parent + context
  const updateImages = (urls) => {
    if (typeof onFileSelect === 'function') {
      onFileSelect(urls)
    }
    handleFormChange('images', urls)
  }

  // 🔹 Initialize with formData.images or initialImages
  useEffect(() => {
    const imageList = formData?.images?.length ? formData.images :''

    if (imageList && imageList.length > 0) {
      const updatedFiles = Array(maxFiles).fill(null)
      imageList.forEach((imageUrl, index) => {
        if (index < maxFiles) {
          updatedFiles[index] = {
            url: imageUrl,
            isUploaded: true,
            isUploading: false,
            error: false
          }
        }
      })
      setFiles(updatedFiles)

      const urls = updatedFiles.filter(f => f?.isUploaded).map(f => f.url)
      updateImages(urls)
    } else {
      setFiles(Array(maxFiles).fill(null))
    }
  }, [formData?.images, maxFiles])

  const uploadImageToServer = async (file) => {
    try {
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
      throw error
    }
  }

  const { getRootProps, getInputProps } = useDropzone({
    multiple: true,
    maxFiles,
    maxSize: 2 * 1024 * 1024, // 2MB
    accept: acceptedFormats.reduce((acc, format) => {
      acc[format] = []
      return acc
    }, {}),
    onDrop: async (acceptedFiles) => {
      if (acceptedFiles.length === 0) return

      const updatedFiles = [...files]

      // Insert placeholders
      let insertIndex = 0
      for (let i = 0; i < updatedFiles.length && insertIndex < acceptedFiles.length; i++) {
        if (updatedFiles[i] === null) {
          const file = acceptedFiles[insertIndex]
          updatedFiles[i] = {
            url: null,
            file,
            isUploaded: false,
            isUploading: true,
            error: false
          }
          insertIndex++
        }
      }

      setFiles([...updatedFiles]) // show spinners immediately

      // Upload in parallel
      await Promise.all(
        updatedFiles.map(async (f, i) => {
          if (f && f.isUploading && f.file) {
            try {
              const imageUrl = await uploadImageToServer(f.file)
              updatedFiles[i] = {
                url: imageUrl,
                file: f.file,
                isUploaded: true,
                isUploading: false,
                error: false
              }
            } catch {
              updatedFiles[i] = { ...f, isUploading: false, error: true }
              toast.error('Error uploading image')
            }
          }
        })
      )

      setFiles([...updatedFiles])
      const allUrls = updatedFiles.filter(f => f?.isUploaded).map(f => f.url)
      updateImages(allUrls)
    },
    onDropRejected: () => {
      toast.error('Only image files under 2 MB are allowed.', { autoClose: 3000 })
    }
  })

  const handleRemove = (index) => {
    const updatedFiles = [...files]
    updatedFiles[index] = null

    if (index === coverImageIndex) {
      const newCoverIndex = updatedFiles.findIndex((file, i) => i !== index && file !== null)
      setCoverImageIndex(newCoverIndex !== -1 ? newCoverIndex : 0)
    }
    setFiles(updatedFiles)

    const remainingUrls = updatedFiles.filter(f => f?.isUploaded).map(f => f.url)
    updateImages(remainingUrls)

    if (remainingUrls.length === 0) {
      setCoverImageIndex(0)
    }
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

  const handleRetry = async (index) => {
    if (!files[index]?.file) return
    setFiles(prev =>
      prev.map((f, i) =>
        i === index ? { ...f, isUploading: true, error: false } : f
      )
    )
    try {
      const imageUrl = await uploadImageToServer(files[index].file)
      const updatedFiles = [...files]
      updatedFiles[index] = {
        url: imageUrl,
        file: files[index].file,
        isUploaded: true,
        isUploading: false,
        error: false
      }
      setFiles(updatedFiles)
      const allUrls = updatedFiles.filter(f => f?.isUploaded).map(f => f.url)
      updateImages(allUrls)
    } catch {
      setFiles(prev =>
        prev.map((f, i) =>
          i === index ? { ...f, isUploading: false, error: true } : f
        )
      )
      toast.error('Retry failed')
    }
  }

  const onDragEnd = (result) => {
    if (!result.destination) return

    const items = Array.from(files)
    const [reorderedItem] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, reorderedItem)

    setFiles(items)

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
      {/* Upload area */}
      <Box {...getRootProps()} sx={{ cursor: 'pointer', mb: 3 }}>
        <input {...getInputProps()} />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            p: 3,
            border: '1px dashed',
            borderColor: 'divider',
            borderRadius: 1,
            backgroundColor: 'action.hover'
          }}
        >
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

      {/* Preview area with drag & drop */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="images" direction="horizontal">
          {(provided) => (
            <Box
              ref={provided.innerRef}
              {...provided.droppableProps}
              sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}
            >
              {files.map((file, index) =>
                file ? (
                  <Draggable
                    key={index}
                    draggableId={`image-${index}`}
                    index={index}
                    isDragDisabled={file.isUploading}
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
                          border: '2px solid ',
                          borderColor: index === coverImageIndex ? 'primary.light' : 'transparent',
                          borderRadius: 1,
                          overflow: 'hidden',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: 'transparent',
                          opacity: snapshot.isDragging ? 0.7 : 1,
                          transform: snapshot.isDragging ? 'scale(1.05)' : 'scale(1)',
                          transition: 'all 0.2s ease',
                          cursor: !file.isUploading ? 'grab' : 'default',
                          '&:active': { cursor: !file.isUploading ? 'grabbing' : 'default' }
                        }}
                      >
                        {file.isUploading ? (
                          <CircularProgress size={24} />
                        ) : file.error ? (
                          <Box sx={{ textAlign: 'center' }}>
                            <Typography variant="caption" color="error">Failed</Typography>
                            <Button size="small" onClick={() => handleRetry(index)}>Retry</Button>
                          </Box>
                        ) : (
                          <img
                            src={file.url}
                            alt="Uploaded preview"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        )}

                        {!file.isUploading && !file.error && (
                          <IconButton
                            onClick={(e) => handleMenuOpen(e, index)}
                            size="small"
                            sx={{
                              position: 'absolute',
                              top: 2,
                              right: 2,
                              backgroundColor: 'background.paper',
                              boxShadow: 1,
                              '&:hover': { backgroundColor: 'background.paper' }
                            }}
                          >
                            <i className='tabler-dots-vertical text-sm' />
                          </IconButton>
                        )}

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
                              '&:hover': { backgroundColor: 'background.paper' }
                            }}
                          >
                            <i className='tabler-x text-sm' />
                          </IconButton>
                        )}

                        {index === coverImageIndex && !file.isUploading && !file.error && (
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
                      </Box>
                    )}
                  </Draggable>
                ) : (
                  <Box
                    key={index}
                    sx={{
                      width: 100,
                      height: 100,
                      border: '2px dashed',
                      borderColor: 'divider',
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'action.hover'
                    }}
                  >
                    <Typography variant='caption' color='text.secondary'>
                      {index === 0 ? 'Cover' : `Image ${index + 1}`}
                    </Typography>
                  </Box>
                )
              )}
              {provided.placeholder}
            </Box>
          )}
        </Droppable>
      </DragDropContext>

      {/* Action Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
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
