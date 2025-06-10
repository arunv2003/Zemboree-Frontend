'use client'
import React, { useState, useEffect } from 'react'
import {
    Button, Typography, Box,
    Grid,
    Radio,
    RadioGroup,
    FormControlLabel,
    FormControl,
    FormLabel,
    MenuItem,
    TextField,
    Chip,
} from '@mui/material'
import CustomTextField from '@core/components/mui/TextField'
import dynamic from 'next/dynamic'
import { toast } from 'react-toastify'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import BannerRoute from '@/services/utsav/banner/bannerServices'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'

// Dynamically import datepicker to avoid SSR issues
// const AppReactDatepicker = dynamic(
//     () => import('@/libs/styles/AppReactDatepicker'),
//     {
//         ssr: false,
//         loading: () => <CustomTextField label="Date & Time" fullWidth disabled />
//     }
// )

const categories = ['Music', 'Art', 'Technology', 'Health', 'Education']
function Add() {


    const [isClient, setIsClient] = useState(false)
    const [imageName, setImageName] = useState('')
    const [formData, setFormData] = useState({
        dateType: 'single',
        countdownStatus: 'ACTIVE',
        startDateTime: new Date(),
        endDateTime: new Date(),
        artists: [],
        logo: '',
        status: 'ACTIVE',

    })
    const [formErrors, setFormErrors] = useState({})

    useEffect(() => {
        setIsClient(true)
    }, [])

    const handleInputChange = e => {
        const { name, value } = e.target

        // Reset date fields when switching between types
        if (name === 'dateType') {
            setFormData(prev => ({
                ...prev,
                dateType: value,
                startDateTime: value === 'multiple' ? [new Date()] : new Date(),
                endDateTime: value === 'multiple' ? [new Date()] : new Date(),
            }))
            return
        }

        setFormData(prev => ({ ...prev, [name]: value }))

        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    const handleImageChange = async e => {
        const file = e.target.files[0]
        if (!file) return
        setImageName(file.name)
        try {
            const res = await Image.uploadImage({ image: file })
            if (res.data.url) {
                setFormData(prev => ({ ...prev, logo: res.data.url }))
                setFormErrors(prev => ({ ...prev, logo: '' }))
            }
        } catch {
            toast.error('Failed to upload photo')
        }
    }

    console.log(formData, "formData")

    // if (!isClient) return null


    // search
    const [inputValue, setInputValue] = useState('');
    const [SearchData, setSearchData] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const onSearch = (e) => {
        setSearchValue({ ...searchValue, [e.target.name]: e.target.value });
    }

    const handleSearch = async (searchValue) => {
        if (searchValue?.length >= 3) { // Only search when at least 3 characters are entered
            const response = await BannerRoute.getsearch({ search: searchValue });
            if (response.success === true) {
                setSearchData(response.data);
            }
        } else {
            setSearchData([]); // Clear results when search term is too short
        }
    };

    useEffect(() => { handleSearch() }, [searchValue]);

    const filter = createFilterOptions();


    const selected = [{
        name: 'John Doe',
        id: 1
    }, {
        name: 'Jane Doe',
        id: 2
    }]

    return (
        <div>
            <div className='text-center text-2xl font-bold'>Create Event</div>

            <div className='flex flex-col gap-2'>
                {/* Thumbnail Image Upload */}
                <div className='flex flex-col'>
                    <label htmlFor='thumbnail' className='text-sm'>
                        Thumbnail Image
                    </label>
                    <div>
                        <Button
                            variant='outlined'
                            component='label'
                            className='w-96'
                        >
                            Upload Thumbnail Image
                            <input
                                type='file'
                                hidden
                                name='logo'
                                onChange={handleImageChange}
                                key={imageName ? 'file-selected' : 'file-empty'}
                                accept='image/*'
                            />
                        </Button>
                        {formData.logo && (
                            <Typography variant='body2' className='mt-2 text-green-700'>
                                Selected: {imageName}
                            </Typography>
                        )}
                        {formErrors.logo && (
                            <Typography variant='body2' className='text-red-500'>
                                {formErrors.logo}
                            </Typography>
                        )}
                    </div>
                </div>

                {/* Gallery Image Upload */}
                <div className='flex flex-col'>
                    <label htmlFor='gallery' className='text-sm'>
                        Gallery Image
                    </label>
                    <div>
                        <Button
                            variant='outlined'
                            component='label'
                            className='w-96'
                        >
                            Upload Gallery Image
                            <input
                                type='file'
                                hidden
                                name='gallery'
                                onChange={handleImageChange}
                                key={imageName ? 'file-selected' : 'file-empty'}
                                accept='image/*'
                            />
                        </Button>
                        {formData.gallery && (
                            <Typography variant='body2' className='mt-2 text-green-700'>
                                Selected: {imageName}
                            </Typography>
                        )}
                        {formErrors.gallery && (
                            <Typography variant='body2' className='text-red-500'>
                                {formErrors.gallery}
                            </Typography>
                        )}
                    </div>
                </div>

                {/* Date Type Selection */}
                <Box sx={{ p: 4 }}>
                    <FormControl>
                        <FormLabel>Date Type</FormLabel>
                        <RadioGroup
                            row
                            value={formData.dateType}
                            name="dateType"
                            onChange={handleInputChange}
                        >
                            <FormControlLabel
                                value="single"
                                control={<Radio />}
                                label="Single Date"
                            />
                            <FormControlLabel
                                value="multiple"
                                control={<Radio />}
                                label="Multiple Date"
                            />
                        </RadioGroup>
                    </FormControl>

                    <Grid container spacing={2} mt={2}>
                        {formData.dateType === 'single' && (
                            <div className='flex flex-col gap-2'>
                                <FormControl fullWidth>
                                    <FormLabel>Countdown Status</FormLabel>
                                    <RadioGroup
                                        row
                                        value={formData.countdownStatus}
                                        name="countdownStatus"
                                        onChange={handleInputChange}
                                    >
                                        <FormControlLabel
                                            value="ACTIVE"
                                            control={<Radio />}
                                            label="ACTIVE"
                                        />
                                        <FormControlLabel
                                            value="INACTIVE"
                                            control={<Radio />}
                                            label="INACTIVE"
                                        />
                                    </RadioGroup>
                                </FormControl>

                                <div className='flex justify-between gap-2'>

                                    <Grid item xs={12} lg={6}>
                                        <AppReactDatepicker
                                            showTimeSelect
                                            className='w-96'
                                            timeFormat="HH:mm"
                                            timeIntervals={15}
                                            selected={formData.startDateTime}
                                            onChange={(date) =>
                                                setFormData(prev => ({ ...prev, startDateTime: date }))
                                            }
                                            customInput={<CustomTextField label="Start Date & Time" fullWidth />}
                                            dateFormat="MM/dd/yyyy h:mm aa"
                                        />
                                    </Grid>

                                    <Grid item xs={12} lg={6}>
                                        <AppReactDatepicker
                                            showTimeSelect
                                            className='w-96 mx-3'
                                            timeFormat="HH:mm"
                                            timeIntervals={15}
                                            selected={formData.endDateTime}
                                            onChange={(date) =>
                                                setFormData(prev => ({ ...prev, endDateTime: date }))
                                            }
                                            customInput={<CustomTextField label="End Date & Time" fullWidth />}
                                            dateFormat="MM/dd/yyyy h:mm aa"
                                        />
                                    </Grid>


                                </div>



                            </div>
                        )}



                        {formData.dateType === 'multiple' && (
                            <>
                                {formData.dateType === 'multiple' && (
                                    <>
                                        {formData.startDateTime.map((startDate, index) => (
                                            <Grid container spacing={2} key={index} mb={2}>
                                                {/* <Grid item xs={12} sm={6}> */}
                                                <div className='flex flex-row mt-2'>

                                                    <AppReactDatepicker
                                                        showTimeSelect
                                                        timeFormat="HH:mm"
                                                        className='w-96 mx-2'
                                                        timeIntervals={15}
                                                        selected={startDate}
                                                        onChange={(date) => {
                                                            const updatedStart = [...formData.startDateTime]
                                                            updatedStart[index] = date
                                                            setFormData(prev => ({ ...prev, startDateTime: updatedStart }))
                                                        }}
                                                        customInput={<CustomTextField label={`Start Date And Time ${index + 1}`} fullWidth />}
                                                        dateFormat="MM/dd/yyyy h:mm aa"
                                                    />
                                                    {/* </Grid> */}

                                                    {/* <Grid item xs={12} sm={6}> */}
                                                    <AppReactDatepicker
                                                        showTimeSelect
                                                        timeFormat="HH:mm"
                                                        className='w-96 mx-6 '
                                                        timeIntervals={15}
                                                        selected={formData.endDateTime[index]}
                                                        onChange={(date) => {
                                                            const updatedEnd = [...formData.endDateTime]
                                                            updatedEnd[index] = date
                                                            setFormData(prev => ({ ...prev, endDateTime: updatedEnd }))
                                                        }}
                                                        customInput={<CustomTextField label={`End Date And Time ${index + 1}`} fullWidth />}
                                                        dateFormat="MM/dd/yyyy h:mm aa"
                                                    />
                                                </div>
                                                {/* </Grid> */}
                                            </Grid>
                                        ))}
                                        <div className='flex flex-col gap-2'>

                                            <div className='flex gap-2'>
                                                <Button
                                                    variant='outlined'
                                                    className='w-18 h-10'
                                                    onClick={() => {
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            startDateTime: [...prev.startDateTime, new Date()],
                                                            endDateTime: [...prev.endDateTime, new Date()]
                                                        }))
                                                    }}
                                                >
                                                    + Add Date Set
                                                </Button>


                                                {formData.startDateTime.length > 1 && (
                                                    <Button
                                                        variant='outlined'
                                                        color='error'
                                                        className='w-18 h-10'
                                                        onClick={() => {
                                                            setFormData(prev => ({
                                                                ...prev,
                                                                startDateTime: prev.startDateTime.slice(0, -1),
                                                                endDateTime: prev.endDateTime.slice(0, -1)
                                                            }))
                                                        }}
                                                    >
                                                        - Remove Last
                                                    </Button>
                                                )}
                                            </div>



                                        </div>
                                    </>
                                )}


                            </>

                        )}
                    </Grid>
                </Box>


                <div className='flex flex-row justify-between gap-2 ml-2 '>


                    <CustomTextField
                        select
                        className='w-96'
                        name='is_feature'
                        label='Is Feature'
                        value={formData.is_feature || ''}
                        onChange={handleInputChange}
                        error={!!formErrors.is_feature}
                        helperText={formErrors.is_feature}
                    >
                        <MenuItem value='Yes'>Yes</MenuItem>
                        <MenuItem value='No'>No</MenuItem>
                    </CustomTextField>








                    <CustomTextField
                        select
                        className='w-96'
                        name='status'
                        label='Status'
                        value={formData.status || ''}
                        onChange={handleInputChange}
                        error={!!formErrors.status}
                        helperText={formErrors.status}
                    >
                        <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                        <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
                    </CustomTextField>


                    <Autocomplete
                        className="w-96"
                        freeSolo
                        options={SearchData}
                        filterOptions={(options, state) => {
                            const input = state.inputValue.toLowerCase();
                            return options.filter((option) => {
                                const companyName = option.companyInfo?.companyName?.toLowerCase() || '';
                                const vendorId = option.vendorId?.toLowerCase() || '';
                                const phoneNo = option.contactInfo?.phoneNo?.toLowerCase() || '';
                                return (
                                    companyName.includes(input) ||
                                    vendorId.includes(input) ||
                                    phoneNo.includes(input)
                                );
                            });
                        }}

                        getOptionLabel={(option) =>
                            option.companyInfo?.companyName ||
                            option.vendorId ||
                            option.contactInfo?.phoneNo ||
                            ''
                        }
                        onInputChange={(event, newInputValue) => {
                            setInputValue(newInputValue);
                            handleSearch(newInputValue);
                        }}
                        onChange={(event, newValue) => {
                            if (newValue && newValue._id) {
                                setFormData(prev => ({
                                    ...prev,
                                    organizer: newValue._id
                                }));
                                setFormErrors(prev => ({ ...prev, organizer: '' }));
                            }
                        }}
                        renderInput={(params) => (
                            <CustomTextField
                                {...params}
                                className='w-96'

                                label="Search Organizer/Vendor"
                                variant="outlined"
                                placeholder="Type at least 3 characters"
                            // error={!!formErrors.organizer}
                            // helperText={formErrors.organizer}
                            />
                        )}
                        renderOption={(props, option) => (
                            <li {...props} key={option._id}>
                                {option.companyInfo?.companyName} - {option.vendorId} - {option.contactInfo?.phoneNo}
                            </li>
                        )}
                        noOptionsText={
                            inputValue.length < 3
                                ? "Type at least 3 characters to search"
                                : "No Organizer/Vendor found"
                        }
                    />


                </div>




                <FormControl className='w-96 mx-2'>
                    <FormLabel>Attendees</FormLabel>
                    <RadioGroup
                        row
                        value={formData.attendees}
                        name="attendees"
                        onChange={handleInputChange}
                    >
                        <FormControlLabel
                            value="hide"
                            control={<Radio />}
                            label="Hide"
                        />
                        <FormControlLabel
                            value="show"
                            control={<Radio />}
                            label="Show"
                        />
                    </RadioGroup>
                </FormControl>


                <Typography variant="h5" className='ml-2' mb={3} fontWeight="bold">
                    Event Details
                </Typography>
                <div className='flex flex-col gap-2'>
                    <div className='flex justify-between mx-2 '>
                        {/* Event Title */}

                        <CustomTextField
                            required
                            className='w-96'
                            name='event_title'
                            value={formData.event_title || ''}
                            onChange={handleInputChange}
                            error={!!formErrors.event_title}
                            helperText={formErrors.event_title}
                            label="Event Title"
                            placeholder="Enter Event Name"
                            variant="outlined"
                        />


                        {/* Category */}

                        <CustomTextField
                            required
                            className='w-96'
                            select
                            name='event_category'
                            value={formData.event_category || ''}
                            onChange={handleInputChange}
                            error={!!formErrors.event_category}
                            helperText={formErrors.event_category}
                            label="Category"
                            variant="outlined"
                        >
                            <MenuItem value="">Select Category</MenuItem>
                            {categories.map((category, index) => (
                                <MenuItem key={index} value={category}>
                                    {category}
                                </MenuItem>
                            ))}
                        </CustomTextField>

                        {/* Address */}

                        <CustomTextField
                            required
                            className='w-96'
                            label="Address"
                            placeholder="Enter Address"
                            variant="outlined"
                        />



                    </div>


                    <div className='flex justify-between mx-2 '>

                        {/* Country */}

                        <CustomTextField
                            required
                            className='w-96'
                            label="Country"
                            placeholder="Enter Country"
                            variant="outlined"
                        />


                        {/* State */}

                        <CustomTextField
                            className='w-96'
                            label="State"
                            placeholder="Enter State"
                            variant="outlined"
                        />


                        {/* City */}

                        <CustomTextField
                            required
                            className='w-96'
                            label="City"
                            placeholder="Enter City"
                            variant="outlined"
                        />

                    </div>

                    {/* Zip/Post Code */}

                    <CustomTextField
                        className='w-96 mx-2'
                        label="Zip/Post Code"
                        placeholder="Enter Zip/Post Code"
                        variant="outlined"
                    />

                    <CustomTextField
                        fullWidth
                        name='description'
                        className=' mx-2 mt-1'
                        label="Description:"
                        placeholder=" Description"
                        multiline
                        rows={6}
                        variant="outlined"
                        value={formData.description || ''}
                        onChange={handleInputChange}
                        error={!!formErrors.description}
                        helperText={formErrors.description}
                    />

                    <CustomTextField
                        fullWidth
                        name='terms_and_conditions'
                        className=' mx-2 mt-1 '
                        label="Terms & Conditions:"
                        placeholder=" Terms & Conditions"
                        multiline
                        rows={6}
                        variant="outlined"
                        value={formData.terms_and_conditions || ''}
                        onChange={handleInputChange}
                        error={!!formErrors.terms_and_conditions}
                        helperText={formErrors.terms_and_conditions}
                    />




                    <Autocomplete
                        multiple
                        options={selected}
                        className='w-96 mx-2'
                        value={formData.artists}
                        onChange={(e, newValue) => setFormData(prev => ({ ...prev, artists: newValue }))}
                        getOptionLabel={(option) => option.name}
                        isOptionEqualToValue={(option, value) => option.name === value.name}
                        filterOptions={(options, { inputValue }) => {
                            // Only show options when input has 3 or more characters
                            if (inputValue.length < 3) {
                                return [];
                            }

                            const searchValue = inputValue.toLowerCase();
                            return options.filter((option) =>
                                option.name.toLowerCase().includes(searchValue)
                            );
                        }}
                        noOptionsText={
                            // Custom message based on input length
                            (inputValue) => inputValue && inputValue.length < 3
                                ? "Type at least 3 characters to search"
                                : "No options found"
                        }
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Artists"
                                variant="outlined"
                                fullWidth
                                placeholder="Type at least 3 characters..."
                            />
                        )}
                        renderTags={(selected, getTagProps) =>
                            selected.map((option, index) => (
                                <Chip key={index} label={option.name} {...getTagProps({ index })} />
                            ))
                        }
                    />




                </div>






            </div>
        </div>
    )
}

export default Add
