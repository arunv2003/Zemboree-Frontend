'use client'
import React, { useState, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import {
  Box,
  Typography,
  IconButton,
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
  onFileSelect,
  onThumbnailSelect,
  maxFiles = 6,
  initialImages,
  acceptedFormats = ['image/jpeg', 'image/png', 'image/webp'],
  thumbnailImage
}) => {
  const { handleFormChange, formData } = useproductContext()
  const [files, setFiles] = useState(Array(maxFiles).fill(null))
  const [coverImageIndex, setCoverImageIndex] = useState(0)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [currentMenuIndex, setCurrentMenuIndex] = useState(null)
  const [pendingSlotIndex, setPendingSlotIndex] = useState(null)




  console.log(formData?.thumbnail, "initialImagesinitialImages");



  // useEffect(() => {
  //   if (!formData.hasVariants) {
  //   }
 // handleFormChange('thumbnail', thumbnailImage)
  //   handleFormChange("images", initialImages)
  // }, [])
  useEffect(() => {
      handleFormChange('thumbnail', thumbnailImage||formData?.thumbnail)
  if (initialImages && Array.isArray(initialImages)) {
    const normalizedImages = initialImages.map(img => {
      if (typeof img === "string") return img.trim();
      if (img && typeof img === "object" && img.url) return img.url.trim();

      return null;
    }).filter(Boolean); 

    handleFormChange("images", normalizedImages);
  }
}, [initialImages,thumbnailImage,formData?.thumbnail]);
  


  // Reserved positions
  const COVER_INDEX = 0
  const THUMBNAIL_INDEX = 1

  // 🔹 helper: update parent + context
  const updateImages = (urls) => {
    const current = Array.isArray(formData?.images) ? formData.images : []
    const isSame = current.length === urls.length && current.every((u, i) => u === urls[i])
    if (isSame) return
    if (typeof onFileSelect === 'function') {
      onFileSelect(urls)
    }
    if (!formData?.hasVariants) {
      handleFormChange('images', urls)
    }

  }

  const updateThumbnail = (url) => {
    if (formData?.thumbnail === url) return
    if (typeof onThumbnailSelect === 'function') {
      onThumbnailSelect(url)
    }
    if (!formData?.hasVariants) {
      handleFormChange('thumbnail', url)
    }

  }

  useEffect(() => {
    const imageList = Array.isArray(formData?.images) ? formData.images : []
    const thumb = formData?.thumbnail || ''

    const updatedFiles = Array(maxFiles).fill(null)


    imageList.forEach((imageUrl, index) => {
      if (index >= maxFiles) return
      const targetIndex = index === 0 ? COVER_INDEX : index + 1
      if (targetIndex < maxFiles) {
        updatedFiles[targetIndex] = {
          url: imageUrl,
          isUploaded: true,
          isUploading: false,
          error: false
        }
      }
    })

    if (thumb) {
      updatedFiles[THUMBNAIL_INDEX] = {
        url: thumb,
        isUploaded: true,
        isUploading: false,
        error: false
      }
    }

    setFiles(updatedFiles)
    setCoverImageIndex(COVER_INDEX)
  }, [formData?.images, formData?.thumbnail, maxFiles, formData.variants])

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

  const { getInputProps, open } = useDropzone({
    noClick: true,
    noKeyboard: true,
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

      // If a specific slot was clicked
      if (pendingSlotIndex !== null) {
        // Special case: exactly two files -> set as Cover and Thumbnail directly
        if (acceptedFiles.length === 2) {
          const [fileCover, fileThumb] = acceptedFiles

          // Place placeholders in Cover and Thumbnail
          updatedFiles[COVER_INDEX] = {
            url: null,
            file: fileCover,
            isUploaded: false,
            isUploading: true,
            error: false
          }
          updatedFiles[THUMBNAIL_INDEX] = {
            url: null,
            file: fileThumb,
            isUploaded: false,
            isUploading: true,
            error: false
          }

          setFiles([...updatedFiles])

          // Upload both
          await Promise.all([
            (async () => {
              try {
                const imageUrl = await uploadImageToServer(fileCover)
                updatedFiles[COVER_INDEX] = {
                  url: imageUrl,
                  file: fileCover,
                  isUploaded: true,
                  isUploading: false,
                  error: false
                }
              } catch {
                updatedFiles[COVER_INDEX] = { ...updatedFiles[COVER_INDEX], isUploading: false, error: true }
                toast.error('Error uploading cover image')
              }
            })(),
            (async () => {
              try {
                const imageUrl = await uploadImageToServer(fileThumb)
                updatedFiles[THUMBNAIL_INDEX] = {
                  url: imageUrl,
                  file: fileThumb,
                  isUploaded: true,
                  isUploading: false,
                  error: false
                }
                updateThumbnail(imageUrl)
              } catch {
                updatedFiles[THUMBNAIL_INDEX] = { ...updatedFiles[THUMBNAIL_INDEX], isUploading: false, error: true }
                toast.error('Error uploading thumbnail image')
              }
            })()
          ])

          setFiles([...updatedFiles])

          // Update images excluding thumbnail slot
          const allUrls = updatedFiles
            .map((f, i) => ({ f, i }))
            .filter(({ f, i }) => f?.isUploaded && i !== THUMBNAIL_INDEX)
            .map(({ f }) => f.url)
          updateImages(allUrls)

          setPendingSlotIndex(null)
          return
        }

        // Determine target indices order
        const indices = []
        const start = pendingSlotIndex

        const addIndex = (i) => {
          if (!indices.includes(i)) indices.push(i)
        }

        // Always include the clicked slot first
        addIndex(start)

        // If thumbnail is empty and wasn't clicked, include it next so multi-select sets thumbnail automatically
        if (updatedFiles[THUMBNAIL_INDEX] === null && start !== THUMBNAIL_INDEX) {
          addIndex(THUMBNAIL_INDEX)
        }

        // Then fill remaining empty slots forward, wrapping around
        for (let i = start + 1; i < updatedFiles.length; i++) {
          if (updatedFiles[i] === null) addIndex(i)
        }
        for (let i = 0; i < start; i++) {
          if (updatedFiles[i] === null) addIndex(i)
        }

        // Cap by available files and maxFiles
        const filesToUse = acceptedFiles.slice(0, indices.length)
        if (filesToUse.length === 0) {
          setPendingSlotIndex(null)
          return
        }

        // Place placeholders
        filesToUse.forEach((file, idx) => {
          const targetIndex = indices[idx]
          updatedFiles[targetIndex] = {
            url: null,
            file,
            isUploaded: false,
            isUploading: true,
            error: false
          }
        })

        setFiles([...updatedFiles])

        // Upload all
        await Promise.all(
          filesToUse.map(async (file, idx) => {
            const targetIndex = indices[idx]
            try {
              const imageUrl = await uploadImageToServer(file)
              updatedFiles[targetIndex] = {
                url: imageUrl,
                file,
                isUploaded: true,
                isUploading: false,
                error: false
              }
              if (targetIndex === THUMBNAIL_INDEX) {
                updateThumbnail(imageUrl)
              }
            } catch {
              updatedFiles[targetIndex] = { ...updatedFiles[targetIndex], isUploading: false, error: true }
              toast.error('Error uploading image')
            }
          })
        )

        setFiles([...updatedFiles])

        // Update images excluding thumbnail slot
        const allUrls = updatedFiles
          .map((f, i) => ({ f, i }))
          .filter(({ f, i }) => f?.isUploaded && i !== THUMBNAIL_INDEX)
          .map(({ f }) => f.url)
        updateImages(allUrls)

        setPendingSlotIndex(null)
        return
      }

      // Bulk insert into available slots
      // Priority: Cover (0) if empty, Thumbnail (1) if empty, then the rest of empty slots excluding duplicates
      const availableIndices = []
      if (updatedFiles[COVER_INDEX] === null) availableIndices.push(COVER_INDEX)
      if (updatedFiles[THUMBNAIL_INDEX] === null) availableIndices.push(THUMBNAIL_INDEX)
      for (let i = 0; i < updatedFiles.length; i++) {
        if (updatedFiles[i] === null && i !== THUMBNAIL_INDEX && i !== COVER_INDEX) {
          availableIndices.push(i)
        }
      }

      const filesToInsert = acceptedFiles.slice(0, availableIndices.length)
      if (filesToInsert.length === 0) return

      // Placeholders
      filesToInsert.forEach((file, idx) => {
        const i = availableIndices[idx]
        updatedFiles[i] = {
          url: null,
          file,
          isUploaded: false,
          isUploading: true,
          error: false
        }
      })

      setFiles([...updatedFiles])

      // Upload in parallel
      await Promise.all(
        availableIndices.map(async (i) => {
          const f = updatedFiles[i]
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
              if (i === THUMBNAIL_INDEX) {
                updateThumbnail(imageUrl)
              }
            } catch {
              updatedFiles[i] = { ...f, isUploading: false, error: true }
              toast.error('Error uploading image')
            }
          }
        })
      )

      setFiles([...updatedFiles])
      const allUrls = updatedFiles
        .map((f, i) => ({ f, i }))
        .filter(({ f, i }) => f?.isUploaded && i !== THUMBNAIL_INDEX)
        .map(({ f }) => f.url)
      updateImages(allUrls)
    },
    onDropRejected: () => {
      toast.error('Only image files under 2 MB are allowed.', { autoClose: 3000 })
    }
  })

  const handleRemove = (index) => {
    const updatedFiles = [...files]

    if (index === COVER_INDEX) {
      // If removing the cover, move the next available image (excluding thumbnail slot) into slot 0
      const nextIdx = updatedFiles.findIndex((f, i) => i > COVER_INDEX && i !== THUMBNAIL_INDEX && f !== null)
      if (nextIdx !== -1) {
        updatedFiles[COVER_INDEX] = updatedFiles[nextIdx]
        updatedFiles[nextIdx] = null
      } else {
        updatedFiles[COVER_INDEX] = null
      }
    } else if (index === THUMBNAIL_INDEX) {
      updatedFiles[index] = null
      updateThumbnail('')
    } else {
      updatedFiles[index] = null
    }

    setFiles(updatedFiles)

    // Cover is always index 0
    setCoverImageIndex(COVER_INDEX)

    const remainingUrls = updatedFiles
      .map((f, i) => ({ f, i }))
      .filter(({ f, i }) => f?.isUploaded && i !== THUMBNAIL_INDEX)
      .map(({ f }) => f.url)
    updateImages(remainingUrls)
  }

  const handleSetAsCover = (index) => {
    if (index == null) return
    if (index === COVER_INDEX) {
      handleMenuClose()
      return
    }
    const updated = [...files]
    const temp = updated[COVER_INDEX]
    updated[COVER_INDEX] = updated[index]
    updated[index] = temp
    setFiles(updated)
    setCoverImageIndex(COVER_INDEX)
    const urls = updated
      .map((f, i) => ({ f, i }))
      .filter(({ f, i }) => f?.isUploaded && i !== THUMBNAIL_INDEX)
      .map(({ f }) => f.url)
    updateImages(urls)
    handleMenuClose()
  }

  const handleSetAsThumbnail = (index) => {
    if (index == null || index === THUMBNAIL_INDEX) return
    const updated = [...files]
    const temp = updated[THUMBNAIL_INDEX]
    updated[THUMBNAIL_INDEX] = updated[index]
    updated[index] = temp
    setFiles(updated)
    // Update thumbnail field
    const thumbUrl = updated[THUMBNAIL_INDEX]?.url || ''
    updateThumbnail(thumbUrl)
    // Update images excluding thumbnail slot
    const urls = updated
      .map((f, i) => ({ f, i }))
      .filter(({ f, i }) => f?.isUploaded && i !== THUMBNAIL_INDEX)
      .map(({ f }) => f.url)
    updateImages(urls)
    handleMenuClose()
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

    const sourceIndex = result.source.index
    const destIndex = result.destination.index
    if (sourceIndex === destIndex) return

    // Keep source fixed if dragging FROM Cover or Thumbnail
    if (sourceIndex === COVER_INDEX || sourceIndex === THUMBNAIL_INDEX) return

    // Swap items instead of reordering to keep positions stable
    const items = Array.from(files)
    const temp = items[sourceIndex]
    items[sourceIndex] = items[destIndex]
    items[destIndex] = temp

    setFiles(items)

    // Cover is always fixed at index 0
    setCoverImageIndex(COVER_INDEX)

    // Update images in context in current order (index 0 is cover, index 1 is thumbnail)
    const orderedUrls = items
      .map((f, i) => ({ f, i }))
      .filter(({ f, i }) => f?.isUploaded && i !== THUMBNAIL_INDEX)
      .map(({ f }) => f.url)
    updateImages(orderedUrls)

    // If we dropped into thumbnail slot, update thumbnail
    if (destIndex === THUMBNAIL_INDEX) {
      const thumbUrl = items[THUMBNAIL_INDEX]?.url || ''
      updateThumbnail(thumbUrl)
    }
  }

  return (
    <Box>
      {/* Hidden input for manual selection */}
      <input {...getInputProps()} style={{ display: 'none' }} />
      {/* Upload area removed: show only grid */}

      {/* Preview area with drag & drop */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="images" direction="horizontal">
          {(provided) => (
            <Box
              ref={provided.innerRef}
              {...provided.droppableProps}
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(112px, 112px))',
                gap: 2.5,
                justifyContent: 'start',
                p: 1,
              }}
            >
              {files.map((file, index) =>
                file ? (
                  <Draggable
                    key={index}
                    draggableId={`image-${index}`}
                    index={index}
                    isDragDisabled={
                      file.isUploading || index === COVER_INDEX || index === THUMBNAIL_INDEX
                    } // Keep cover and thumbnail fixed
                  >
                    {(provided, snapshot) => (
                      <Box
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        sx={{
                          position: 'relative',
                          width: 112,
                          height: 112,
                          border: '1px solid',
                          borderColor: index === coverImageIndex ? 'primary.main' : 'divider',
                          borderRadius: 2,
                          overflow: 'hidden',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: 'background.paper',
                          boxShadow: snapshot.isDragging ? 3 : 1,
                          opacity: snapshot.isDragging ? 0.9 : 1,
                          transform: snapshot.isDragging ? 'scale(1.02)' : 'scale(1)',
                          transition: 'all 0.2s ease',
                          cursor: !file.isUploading && index !== COVER_INDEX && index !== THUMBNAIL_INDEX ? 'grab' : 'default',
                          '&:active': { cursor: !file.isUploading && index !== COVER_INDEX && index !== THUMBNAIL_INDEX ? 'grabbing' : 'default' }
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
                              top: 6,
                              left: 6,
                              backgroundColor: 'background.paper',
                              boxShadow: 2,
                              '&:hover': { backgroundColor: 'background.paper' }
                            }}
                          >
                            <i className='tabler-x text-sm' />
                          </IconButton>
                        )}

                        {(index === COVER_INDEX || index === THUMBNAIL_INDEX) && !file.isUploading && !file.error && (
                          <Box
                            sx={{
                              position: 'absolute',
                              bottom: 6,
                              left: 6,
                              backgroundColor: index === COVER_INDEX ? 'primary.main' : 'secondary.main',
                              color: 'white',
                              px: 1,
                              py: 0.25,
                              borderRadius: 1,
                              fontSize: '0.7rem',
                              fontWeight: 600
                            }}
                          >
                            {index === COVER_INDEX ? 'Cover' : 'Thumbnail'}
                          </Box>
                        )}
                      </Box>
                    )}
                  </Draggable>
                ) : (
                  <Box
                    key={index}
                    sx={{
                      width: 112,
                      height: 112,
                      border: '1px dashed',
                      borderColor: 'divider',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'action.hover',
                      color: 'text.secondary',
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                    onClick={() => {
                      setPendingSlotIndex(index)
                      open()
                    }}
                  >
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                      <i className='tabler-plus' />
                      <Typography variant='caption'>
                        {index === COVER_INDEX ? 'Add Cover' : index === THUMBNAIL_INDEX ? 'Add Thumbnail' : 'Add Image'}
                      </Typography>
                    </Box>
                  </Box>
                )
              )}
              {provided.placeholder}
            </Box>
          )}
        </Droppable>
      </DragDropContext>

      <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
        Tip: Drag images to reorder. Drop onto Cover or Thumbnail to set them.
      </Typography>

      {/* Action Menu */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        MenuListProps={{ dense: true }}
        PaperProps={{
          sx: {
            minWidth: 100,
            py: 0.25,
            '& .MuiMenuItem-root': {
              minHeight: 30,
              fontSize: '0.8rem',
              py: 0.5,
              px: 1.25
            }
          }
        }}
      >
        {currentMenuIndex !== null && currentMenuIndex !== COVER_INDEX && (
          <MenuItem onClick={() => handleSetAsCover(currentMenuIndex)}>
            <i className='tabler-star mr-2' /> Set as Cover
          </MenuItem>
        )}
        {currentMenuIndex !== null && currentMenuIndex !== THUMBNAIL_INDEX && (
          <MenuItem onClick={() => handleSetAsThumbnail(currentMenuIndex)}>
            <i className='tabler-photo mr-2' /> Set as Thumbnail
          </MenuItem>
        )}
      </Menu>

    </Box>
  )
}

export default FileUploaderMultiple
