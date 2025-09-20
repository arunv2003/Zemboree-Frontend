'use client'

import React from 'react'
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

import ImageOptionUploader from '../fileUploadSingle'
import FileUploaderMultiple from '../fileUploaderMultiple'
import { useproductContext } from '@/contexts/productContext'


const ImagesTab = ({thumbnailImage,productImages = [],handleThumbnailUpload,handleProductImagesUpload, }) => {
    const { formData } = useproductContext()
  
    const hasVariants=Boolean(formData?.hasVariants)
    
    return (
        <>
            {!hasVariants && (
                <Card>
                    <CardHeader title="Product Images" />
                    <CardContent>
                        <Grid container spacing={6} className="mb-6">
                            <Grid item xs={12}>
                                <ImageOptionUploader
                                    initialImageUrl={thumbnailImage}
                                    onChange={() => handleThumbnailUpload}
                                    label="Thumbnail image*"
                                />
                            </Grid>

                            <Box
                                sx={{
                                    flexGrow: 1,
                                    mt: 7,
                                    border: '1px dashed #d28888ff',
                                    borderRadius: 2,
                                    p: 2,
                                    alignItems: 'center',
                                    justifyContent: 'top',
                                    minHeight: '150px',
                                    mb: 3,
                                }}
                            >
                                <Grid item xs={12}>
                                    <FileUploaderMultiple
                                        maxFiles={5}
                                        acceptedFormats={['image/jpeg', 'image/png', 'image/webp']}
                                        onFileSelect={handleProductImagesUpload}
                                        initialImages={productImages}
                                    />
                                </Grid>
                            </Box>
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
