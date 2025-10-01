'use client'

import React, { useEffect } from 'react'
import {
    Card,
    CardHeader,
    CardContent,
    Grid,
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from '@mui/material'

// ✅ Assuming you already created these custom components

import FileUploaderMultiple from '../fileUploaderMultiple'
import { useproductContext } from '@/contexts/productContext'


const ImagesTab = ({ thumbnailImage, productImages = [], handleThumbnailUpload, handleProductImagesUpload }) => {
    const { formData, handleFormChange } = useproductContext()

    // Sync initial props into context so uploader can render them
    // useEffect(() => {
    //     if (Array.isArray(productImages)) {
    //         handleFormChange('images', productImages)
    //     }
    //     // eslint-disable-next-line react-hooks/exhaustive-deps
    // }, [JSON.stringify(productImages)])

    useEffect(() => {
        if (thumbnailImage) {
            handleFormChange('thumbnail', thumbnailImage)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [thumbnailImage])

    const hasVariants = Boolean(formData?.hasVariants)

    return (
        <>
            {!hasVariants && (
                <Card>
                    <CardHeader title="Product Images" subheader="Cover and Thumbnail are fixed. Drag others to reorder." />
                    <CardContent>
                        <Grid container spacing={4} className="mb-4">
                            <Grid item xs={12}>
                                <Box
                                    sx={{
                                        border: '1px solid',
                                        borderColor: 'divider',
                                        borderRadius: 3,
                                        p: 3,
                                        backgroundColor: 'background.default'
                                    }}
                                >
                                    <FileUploaderMultiple
                                        maxFiles={6}
                                        acceptedFormats={['image/jpeg', 'image/png', 'image/webp']}
                                        onFileSelect={handleProductImagesUpload}
                                        onThumbnailSelect={handleThumbnailUpload}
                                    />
                                </Box>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            )}

            {/* {attributeList.length > 0 && (
                <Card>
                    <CardHeader title="Related Attributes" />
                    <CardContent>
                        <Grid container spacing={3}>
                            {attributeList.map((attribute) => (
                                <Grid item xs={12} sm={6} key={attribute._id}>
                                    <FormControl fullWidth>
                                        <InputLabel>
                                            {attribute.name}
                                            {attribute.mandatory && ' *'}
                                        </InputLabel>
                                        <Select
                                            value={selectedAttributes[attribute._id] || ''}
                                            label={`${attribute.name}${attribute.mandatory ? ' *' : ''
                                                }`}
                                            onChange={(e) =>
                                                handleAttributeChange(attribute._id, e.target.value)
                                            }
                                        >
                                            {attribute.values.map((value) => (
                                                <MenuItem
                                                    key={value._id || value.text}
                                                    value={value.text}
                                                >
                                                    {value.text}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                            ))}
                        </Grid>
                    </CardContent>
                </Card>
            )} */}
        </>
    )
}

export default ImagesTab
