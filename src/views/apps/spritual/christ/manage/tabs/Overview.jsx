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
import { useJainism } from '@/contexts/JainFormContext'
import { useBuddhism } from '@/contexts/BuddhaFormContext'
import { useChrist } from '@/contexts/ChristFormContext'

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
    } = useChrist()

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
                Church Overview
            </Typography>

            <Grid container spacing={4}>
                {/* Church Name */}
                <Grid item xs={12} sm={6}>
                    <CustomTextField fullWidth required label="Chruch Name" name="templeName" value={formData.temple_name} onChange={handleChange("temple_name")} error={!!errors.temple_name}
                        helperText={errors.temple_name} />
                </Grid>

                {/* Main Image Upload */}
                <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle1" sx={{ mb: 1 }}>
                        Church Main Image*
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
                                    const url = URL.createObjectURL(file)
                                    const formData = new FormData()
                                    formData.append('image', file)
                                    const uploadedFile = await ImageService.uploadImage(formData, { folder: "Spiritual/Christianity/Temple" })
                                    const imageUrl = uploadedFile.data.url
                                    setImageId(uploadedFile.data.url)
                                    handleChange('main_image')({ target: { value: imageUrl } })
                                    setImageUploading(false)
                                }
                                setImageUploading(false)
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
                    <Typography variant="subtitle1" sx={{ mb: 1 }}>
                        Google Map Location
                    </Typography>
                    <CustomTextField
                        fullWidth
                        placeholder="Paste map embed link or coordinates"
                        required
                        name="mapLocation"
                        value={formData.google_map_url}
                        onChange={handleChange('google_map_url')}
                        error={!!errors.google_map_url}
                        helperText={errors.google_map_url}
                        disabled
                    />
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
                        InputProps={{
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
                <Button variant="outlined" color="secondary" onClick={() => { handleCancel(); resetForm() }} sx={{ mr: 2 }}>
                    Cancel
                </Button>
                <Button variant="contained" color="primary" type="submit">
                    Save & Continue
                </Button>
            </Box>
        </Card>
    )
}

export default TempleOverview
