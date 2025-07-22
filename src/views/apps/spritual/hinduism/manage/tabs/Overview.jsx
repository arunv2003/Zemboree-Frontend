'use client'

import React, { useState } from 'react'
import {
    Box,
    Button,
    Card,
    Divider,
    Grid,
    MenuItem,
    Typography,
} from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import { useTempleContext } from '@/contexts/TempleFormContext'
import GoogleMapLocation from './sections/component/GoogleMapLocation'
import FileUploader from './sections/component/FileUploader'
import ImageService from '@/services/imageService'
import { useRouter } from 'next/navigation'
import ImageCropDialog from '@/components/dialogs/image-crop'
import { ORIENTATION_TO_ANGLE, getRotatedImage, getCroppedImg } from '@/utils/canvasUtils'
import { getOrientation } from 'get-orientation/browser'

const TempleOverview = ({ nextHandle, handleCancel }) => {
    const { formData,
        errors,
        handleChange,
        countryList,
        stateList,
        cityList,
        getStatesbyId,
        getCityByStateId,
        validate,
        imageId, setImageId, resetForm, setTempleTabManager
    } = useTempleContext()
    const router = useRouter();
    const [zoom, setZoom] = useState(1)
    const [cropSize, setCropSize] = useState({ width: 400, height: 100 })

    // Image cropping states
    const [imageSrc, setImageSrc] = useState(null)
    const [crop, setCrop] = useState({ x: 0, y: 0 })
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
    const [croppedImage, setCroppedImage] = useState(null)
    const [imageCropDialogOpen, setImageCropDialogOpen] = useState(false)
    const [currentCropContext, setCurrentCropContext] = useState(null) // To track what's being cropped
    const [rotation, setRotation] = useState(0) // Add rotation state

    const onCropComplete = (croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels)
    }

    const showCroppedImage = async () => {
        try {
            const croppedImageUrl = await getCroppedImg(
                imageSrc,
                croppedAreaPixels,
                rotation
            )

            return croppedImageUrl
        } catch (e) {
            console.error('Error cropping image:', e)
            throw e
        }
    }

    const handleClose = () => {
        setImageCropDialogOpen(false)
        setImageSrc(null)
        setCurrentCropContext(null)
        setCrop({ x: 0, y: 0 })
        setCroppedAreaPixels(null)
        setZoom(1)
    }

    const handleCropConfirm = async (croppedImage) => {
        if (!croppedImage) {
            console.error('No cropped image available for upload')
            return
        }
        if (!croppedImage) return

        try {
            // Convert cropped image to File object for upload
            const response = await fetch(croppedImage)
            const blob = await response.blob()
            const file = new File([blob], 'cropped-image.jpg', { type: 'image/jpeg' })

            // Upload the cropped image
            const formData = new FormData()
            formData.append('image', file)
            const uploaded = await ImageService.uploadImage(formData)
            const imageUrl = uploaded.data.url
            setImageId(uploaded.data.public_id)
            handleChange('main_image')({ target: { value: imageUrl } })

            handleClose()
        } catch (error) {
            console.error('Error uploading cropped image:', error)
        }
    }


     function readFile(file) {
        return new Promise((resolve) => {
            const reader = new FileReader()
            reader.addEventListener('load', () => resolve(reader.result), false)
            reader.readAsDataURL(file)
        })
    }

    const onImageSelect = async (file, cropContext) => {
        let imageDataUrl = await readFile(file)

        try {
            const orientation = await getOrientation(file)
            const rotationAngle = ORIENTATION_TO_ANGLE[orientation]
            if (rotationAngle) {
                imageDataUrl = await getRotatedImage(imageDataUrl, rotationAngle)
            }
            setRotation(rotationAngle || 0)
        } catch (e) {
            console.warn('failed to detect the orientation')
            setRotation(0)
        }

        setImageSrc(imageDataUrl)
        setImageCropDialogOpen(true);
    }


    const handleNextButtonClick = (e) => {
        e.preventDefault()
        if (!validate()) return

        console.log('Form submitted:', formData);
        console.log(validate());
        setTempleTabManager(prev => ({
            ...prev,
            timing: true
        }))

        nextHandle()

    }
    const [sections, setSections] = useState(formData.about_temple || [{ title: '', content: '' }])
    const handleSectionChange = (index, field, value) => {
        const newSections = [...sections]
        newSections[index][field] = value
        setSections(newSections)
        handleChange('about_temple')({ target: { value: newSections } })
    }

    const addSection = () => {
        setSections([...sections, { title: '', content: '' }])
    }

    const removeSection = (index) => {
        const newSections = sections.filter((_, i) => i !== index)
        setSections(newSections)
        handleChange('about_temple')({ target: { value: newSections } })
    }

    //image upload state
    const [imageUploading, setImageUploading] = useState(false)


    return (
        <Card sx={{ p: 5 }} component="form" onSubmit={handleNextButtonClick}>
            <Typography variant="h5" sx={{ mb: 4 }}>
                Temple Overview
            </Typography>

            <Grid container spacing={4}>
                {/* Temple Name */}
                <Grid item xs={12} sm={6}>
                    <CustomTextField fullWidth required label="Temple Name" name="templeName" value={formData.temple_name} onChange={handleChange("temple_name")} error={!!errors.temple_name}
                        helperText={errors.temple_name} />
                </Grid>

                {/* Main Image Upload */}
                <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle1" sx={{ mb: 1 }}>
                        Temple Main Image*
                    </Typography>
                    <Box
                        sx={{
                            width: '100%',
                            height: 200,
                            border: `1px dashed ${errors.main_image ? 'red' : '#ccc'}`,
                            borderRadius: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'text.secondary',
                            fontSize: 14,
                            textAlign: 'center',
                        }}
                    >
                        <FileUploader
                            onFileSelect={async (file) => {
                                setImageUploading(true)
                                if (file) {
                                    onImageSelect(file)
                                }else{
                                    setImageUploading(false)
                                }
                            }}
                            imageUploading={imageUploading}
                            error_text={errors.main_image}
                            initialFile={formData.main_image}
                            imageId={imageId}
                            setImageUploading={setImageUploading}
                        />
                    </Box>
                </Grid>

                {/* About Us */}
                <Grid item xs={12}>
                    <CustomTextField
                        fullWidth
                        multiline
                        required
                        minRows={4}
                        label="About Us"
                        name="aboutUs"
                        value={formData.about_us}
                        onChange={handleChange('about_us')}
                        error={!!errors.about_us}
                        helperText={errors.about_us}
                    />
                </Grid>

                <Grid item xs={12}>
                    <Divider />
                </Grid>

                {/* Dynamic Content Section */}
                <Grid item xs={12}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography variant="h6">Additional Sections</Typography>
                        <Button variant="outlined" onClick={addSection}>
                            Add Section
                        </Button>
                    </Box>
                </Grid>

                {sections.map((section, index) => (
                    <React.Fragment key={index}>
                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                required
                                label={`Title`}
                                value={section.title}
                                onChange={(e) => handleSectionChange(index, 'title', e.target.value)}
                                error={!!errors.about_temple}
                                helperText={errors.about_temple}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <CustomTextField
                                fullWidth
                                multiline
                                required
                                minRows={3}
                                label={`Content`}
                                value={section.content}
                                onChange={(e) => handleSectionChange(index, 'content', e.target.value)}
                                error={!!errors.about_temple}
                                helperText={errors.about_temple}
                            />
                        </Grid>
                        {sections.length > 1 && (
                            <Grid item xs={12}>
                                <Box display="flex" justifyContent="flex-end">
                                    <Button color="error" onClick={() => removeSection(index)}>
                                        Delete Section
                                    </Button>
                                </Box>
                            </Grid>
                        )}
                    </React.Fragment>
                ))}


                <Grid item xs={12}>
                    <Divider />
                </Grid>

                {/* Location Fields */}
                <Grid item xs={12}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Location
                    </Typography>
                </Grid>

                <Grid item xs={12} sm={4}>
                    <CustomTextField
                        select
                        fullWidth
                        label="Country"
                        required
                        value={formData.country}
                        onChange={e => { handleChange('country')(e); getStatesbyId(e.target.value); }}
                        error={!!errors.country}
                        helperText={errors.country}
                        slotProps={{
                            select: {
                                displayEmpty: true,
                                renderValue: selected => {
                                    if (selected === '') {
                                        return <p>Select Country</p>
                                    }
                                    const selectedItem = countryList.find(item => item._id === selected)
                                    return selectedItem ? selectedItem.name : ''
                                }
                            }
                        }}
                    >
                        {Array.isArray(countryList) &&
                            countryList.map((item) => (
                                <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                            ))}
                    </CustomTextField>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <CustomTextField
                        select
                        fullWidth
                        label="State"
                        value={formData.state}
                        required
                        onChange={e => { handleChange('state')(e); getCityByStateId(e.target.value); }}
                        error={!!errors.state}
                        helperText={errors.state}
                        slotProps={{
                            select: {
                                displayEmpty: true,
                                renderValue: selected => {
                                    if (selected === '') {
                                        return <p>Select State</p>
                                    }
                                    const selectedItem = stateList.find(item => item._id === selected)
                                    return selectedItem ? selectedItem.name : ''
                                }
                            }
                        }}
                    >
                        {Array.isArray(stateList) &&
                            stateList.map((item) => (
                                <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                            ))}
                    </CustomTextField>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <CustomTextField
                        select
                        fullWidth
                        label="City"
                        required
                        value={formData.city}
                        onChange={e => handleChange('city')(e)}
                        error={!!errors.city}
                        helperText={errors.city}
                        slotProps={{
                            select: {
                                displayEmpty: true,
                                renderValue: selected => {
                                    if (selected === '') {
                                        return <p>Select City</p>
                                    }
                                    const selectedItem = cityList.find(item => item._id === selected)
                                    return selectedItem ? selectedItem.name : ''
                                }
                            }
                        }}
                    >
                        {Array.isArray(cityList) &&
                            cityList.map((item) => (
                                <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                            ))}
                    </CustomTextField>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <CustomTextField
                        fullWidth
                        label="Area"
                        required
                        name="area"
                        placeholder="Enter Address"
                        value={formData.area}
                        onChange={handleChange('area')}
                        error={!!errors.area}
                        helperText={errors.area}
                    />
                </Grid>

                {/* Google Map Section */}
                <Grid item xs={12}>

                    <Box>
                        <GoogleMapLocation />
                    </Box>
                </Grid>

                {/* Contact Number */}
                <Grid item xs={12} sm={6}>
                    <CustomTextField
                        fullWidth
                        label="Contact Number"
                        placeholder="Enter Contact Number"
                        name="contactNumber"
                        required
                        type="number"
                        inputProps={{
                            inputMode: 'numeric',
                            pattern: '[0-9]{10,12}',
                            maxLength: 12,
                            minLength: 10
                        }}
                        value={formData.contact_number}
                        onChange={handleChange('contact_number')}
                        error={!!errors.contact_number}
                        helperText={errors.contact_number}
                    />
                </Grid>
            </Grid>

            {/* Actions */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 6 }}>
                <Button variant="outlined" color="secondary" onClick={() => { resetForm(); router.push(`/en/apps/spritual/hinduism/manage/`) }} sx={{ mr: 2 }}>
                    Cancel
                </Button>
                <Button variant="contained" color="primary" type="submit">
                    Save & Continue
                </Button>
            </Box>
            {/* Image Crop Dialog */}
            <ImageCropDialog
                open={imageCropDialogOpen}
                imageSrc={imageSrc}
                crop={crop}
                setCrop={setCrop}
                onCropComplete={onCropComplete}
                handleClose={handleClose}
                showCroppedImage={showCroppedImage}
                onConfirm={handleCropConfirm}
                zoom={zoom}
                setZoom={setZoom}
                cropSize={cropSize}
            />
        </Card>
    )
}

export default TempleOverview
