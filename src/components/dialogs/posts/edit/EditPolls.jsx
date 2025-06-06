// React Imports
import { useEffect, useState, useRef } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import { Divider, Paper, Box, TextField } from '@mui/material'

// Vendor Imports
import Vendors from '@/services/posts/post.service'
import Polls from '@/services/posts/polls.service'

// Third-party Imports
import { toast } from 'react-toastify'
import Script from 'next/script'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import { Edit } from '@mui/icons-material'

const EditPolls = ({ EditSelectedPost, onsuccess, getData }) => {
    // State for vendor data and search
    const [vendorData, setVendorData] = useState([])
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [vendorDetail, setVendorDetail] = useState(null)

    // Form data state
    const [formData, setFormData] = useState({
        question: '',
        chooseType: '',
        status: 'PENDING',
        chooseTypeId: '',
        options: [],
        location: '',
        locationKm: '',
        latCoordinate: '',
        lngCoordinate: ''
    })

    // Error state
    const [errors, setErrors] = useState({
        chooseType: '',
        question: '',
        status: '',
        chooseTypeId: '',
        location: '',
        locationKm: ''
    })

    // Poll options state
    const [options, setOptions] = useState([])
    const [currentOption, setCurrentOption] = useState('')

    // Google Maps state
    const mapRef = useRef(null)
    const markerRef = useRef(null)
    const [isMapLoaded, setIsMapLoaded] = useState(false)
    const [lat, setLat] = useState('')
    const [lng, setLng] = useState('')

    // Initialize form data from EditSelectedPost
    useEffect(() => {
        if (EditSelectedPost) {
            setFormData({
                question: EditSelectedPost.question || '',
                chooseType: EditSelectedPost.chooseType || '',
                status: EditSelectedPost.status || 'PENDING',
                chooseTypeId: EditSelectedPost.chooseTypeId || '',
                options: EditSelectedPost.options?.map(opt => opt.option) || [],
                location: EditSelectedPost.location || '',
                locationKm: EditSelectedPost.locationKm || '',
                latCoordinate: EditSelectedPost.latCoordinate || '',
                lngCoordinate: EditSelectedPost.lngCoordinate || ''
            })

            setOptions(EditSelectedPost.options?.map(opt => opt.option) || [])
            setLat(EditSelectedPost.latCoordinate || '')
            setLng(EditSelectedPost.lngCoordinate || '')
        }
    }, [EditSelectedPost])

    // Fetch vendor data
    const getVendorId = async () => {
        try {
            const result = await Vendors.getVendarId()
            setVendorData(result.data)
        } catch (error) {
            toast.error('Failed to fetch vendor data')
        }
    }

    // Fetch vendor details
    const handleGetVendorDetail = async (id) => {
        try {
            const result = await Vendors.getVendarDetails(id)
            setVendorDetail(result.data)
        } catch (error) {
            toast.error('Failed to fetch vendor details')
        }
    }

    // Initialize component
    useEffect(() => {
        getVendorId()
    }, [])

    // Handle search query
    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (query.trim() === '') {
                setResults([])
                return
            }

            const filtered = vendorData.filter(item => {
                const match = item.vendorId.toLowerCase().includes(query.toLowerCase())
                return match
            })
            setResults(filtered)
        }, 300)

        return () => clearTimeout(delayDebounce)
    }, [query, vendorData])

    // Initialize Google Map
    useEffect(() => {
        if (!isMapLoaded || typeof window.google === 'undefined') return

        const center = {
            lat: lat ? parseFloat(lat) : 40.7128,
            lng: lng ? parseFloat(lng) : -74.006
        }

        const map = new window.google.maps.Map(mapRef.current, {
            zoom: 12,
            center
        })

        const marker = new window.google.maps.Marker({
            position: center,
            map,
            draggable: true
        })

        marker.addListener('dragend', () => {
            const pos = marker.getPosition()
            const latitude = pos.lat().toFixed(6)
            const longitude = pos.lng().toFixed(6)

            setLat(latitude)
            setLng(longitude)
            setFormData(prev => ({
                ...prev,
                latCoordinate: latitude,
                lngCoordinate: longitude
            }))
        })

        markerRef.current = marker
    }, [isMapLoaded, lat, lng])

    // Handle Google Map changes
    const handleGoogleMapChange = (field) => (e) => {
        const value = e.target.value
        if (field === 'latCoordinate') {
            setLat(value)
        } else if (field === 'lngCoordinate') {
            setLng(value)
        }
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    // Handle current location
    const handleUseCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                const latitude = position.coords.latitude.toFixed(6)
                const longitude = position.coords.longitude.toFixed(6)

                setLat(latitude)
                setLng(longitude)
                setFormData(prev => ({
                    ...prev,
                    latCoordinate: latitude,
                    lngCoordinate: longitude
                }))

                if (markerRef.current) {
                    const newPosition = new window.google.maps.LatLng(latitude, longitude)
                    markerRef.current.setPosition(newPosition)
                    markerRef.current.getMap().panTo(newPosition)
                }
            }, () => {
                toast.error('Could not get your location')
            })
        } else {
            toast.error('Geolocation is not supported by your browser')
        }
    }

    const validateForm = () => {
        const newErrors = {}
        const { chooseType, question, chooseTypeId, location, locationKm, status } = formData

        if (!chooseType) newErrors.chooseType = 'User Type is required'
        if (!question) newErrors.question = 'Question is required'
        if (!location) newErrors.location = 'Location is required'
        if (!status) newErrors.status = 'Status is required'
        if (!locationKm) newErrors.locationKm = 'Visibility KM is required'
        if (options.length < 2) newErrors.options = 'At least two options are required'

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    // Handle form submission
    const handleSubmit = async () => {
        if (validateForm()) {
            try {
                const payload = {
                    question: formData.question,
                    options: options.map(option => ({ option })),
                    chooseType: formData.chooseType,
                    chooseTypeId: formData.chooseTypeId,
                    lngCoordinate: formData.lngCoordinate,
                    latCoordinate: formData.latCoordinate,
                    location: formData.location,
                    locationKm: formData.locationKm,
                    status: formData.status
                };


                const pollsId = EditSelectedPost._id
                const result = await Polls.updatepolls(payload, pollsId)
                toast.success(result.message);
                onsuccess(false);
                getData();
            } catch (error) {
                console.error('Error:', error);
                const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
                toast.error(errorMessage);
            }
        } else {
            toast.error('Please fix the errors.');
        }
    }

    // Add new poll option
    const addOption = () => {
        if (currentOption.trim() === '') {
            toast.error('Option cannot be empty')
            return
        }

        setOptions([...options, currentOption])
        setCurrentOption('')
    }

    // Remove poll option
    const removeOption = (index) => {
        const newOptions = [...options]
        newOptions.splice(index, 1)
        setOptions(newOptions)
    }

    return (
        <Card className='shadow-none'>
            <CardContent>
                <Typography variant='h4' sx={{ mb: 4 }}>
                    Edit Poll
                </Typography>

                <Grid container spacing={6}>
                    {/* question Field */}
                    <Grid size={{ xs: 12, md: 12 }}>
                        <CustomTextField
                            fullWidth
                            label="Poll Question"
                            placeholder="Enter Poll Question"
                            value={formData.question}
                            rows={4}
                            onChange={e => setFormData({ ...formData, question: e.target.value })}
                            error={!!errors.question}
                            helperText={errors.question}
                        />
                    </Grid>

                    {/* Poll Options */}
                    <Grid size={{ xs: 12, md: 8 }}>
                        <CustomTextField
                            fullWidth
                            label="Poll Options"
                            placeholder="Enter Option"
                            value={currentOption}
                            rows={4}
                            onChange={e => setCurrentOption(e.target.value)}
                            error={!!errors.options}
                            helperText={errors.options}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Button
                            variant='contained'
                            size='medium'
                            className='mt-4 py-2'
                            fullWidth
                            onClick={addOption}
                        >
                            Add Option
                        </Button>
                    </Grid>

                    {/* Display added options */}
                    {options.length > 0 && (
                        <Grid size={{ xs: 12, md: 12 }}>
                            <Paper elevation={1} sx={{ p: 2 }}>
                                <Typography variant="subtitle1" gutterBottom>
                                    Current Options:
                                </Typography>
                                {options.map((option, index) => (
                                    <Box key={index} sx={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        py: 1,
                                        borderBottom: index < options.length - 1 ? '1px solid #e0e0e0' : 'none'
                                    }}>
                                        <Typography>{option}</Typography>
                                        <Button
                                            size="small"
                                            color="error"
                                            onClick={() => removeOption(index)}
                                        >
                                            Remove
                                        </Button>
                                    </Box>
                                ))}
                            </Paper>
                        </Grid>
                    )}

                    {/* User Type Selection */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            select
                            fullWidth
                            label="Created For"
                            className='text-start'
                            value={formData.chooseType}
                            onChange={e => setFormData({ ...formData, chooseType: e.target.value })}
                            error={!!errors.chooseType}
                            helperText={errors.chooseType}
                        >
                            <MenuItem value="" disabled>-- Created For --</MenuItem>
                            <MenuItem value="Admin">Happening Bazaar</MenuItem>
                            <MenuItem value="Business">Business</MenuItem>
                            <MenuItem value="Mandir">Mandir</MenuItem>
                        </CustomTextField>
                    </Grid>

                    {/* Status Selection */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            select
                            fullWidth
                            label="Status"
                            className='text-start'
                            value={formData.status}
                            onChange={e => setFormData({ ...formData, status: e.target.value })}
                            error={!!errors.status}
                            helperText={errors.status}
                        >
                            <MenuItem value="PENDING">Pending</MenuItem>
                            <MenuItem value="APPROVED">Approved</MenuItem>
                            <MenuItem value="REJECTED">Rejected</MenuItem>
                        </CustomTextField>
                    </Grid>

                    {/* Vendor/Mandir Search */}
                    {(formData.chooseType === "Business" || formData.chooseType === "Mandir") && (
                        <Grid size={{ xs: 12, md: 12 }}>
                            <CustomTextField
                                fullWidth
                                label={`Search ${formData.chooseType} ID`}
                                placeholder={`Enter ${formData.chooseType} ID`}
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                            />

                            {/* Search Results */}
                            <Paper
                                elevation={3}
                                sx={{
                                    mt: 1,
                                    maxHeight: 200,
                                    overflow: 'auto',
                                    display: results.length ? 'block' : 'none',
                                    borderRadius: 1
                                }}
                            >
                                {results.map((item, index) => (
                                    <MenuItem
                                        key={item + index}
                                        onClick={() => {
                                            setQuery(item.vendorId)
                                            setFormData(prev => ({ ...prev, chooseTypeId: item._id }))
                                            handleGetVendorDetail(item._id)
                                            setResults([])
                                        }}
                                        sx={{
                                            py: 1.5,
                                            borderBottom: '1px solid',
                                            borderColor: 'divider',
                                            '&:hover': {
                                                backgroundColor: 'action.hover',
                                            },
                                            '&:last-child': {
                                                borderBottom: 'none'
                                            }
                                        }}
                                    >
                                        <div className="flex flex-col">
                                            <Typography variant="body1" fontWeight={500}>
                                                {item.vendorId}
                                            </Typography>
                                            {item.companyInfo?.companyName && (
                                                <Typography variant="body2" color="text.secondary">
                                                    {item.companyInfo.companyName}
                                                </Typography>
                                            )}
                                        </div>
                                    </MenuItem>
                                ))}

                            </Paper>
                        </Grid>
                    )}

                    {/* Vendor/Mandir Details Display */}
                    {vendorDetail && (formData.chooseType === "Business" || formData.chooseType === "Mandir") && (
                        <Grid item xs={12} md={12} className="mt-6">
                            <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
                                <Grid size={{ xs: 12, md: 12 }}>
                                    <Typography variant="subtitle1" fontWeight={500}>
                                        {formData.chooseType} Information
                                    </Typography>
                                </Grid>
                                <Divider />
                                <Grid container spacing={1}>
                                    <Grid container size={{ xs: 12, md: 12 }} justifyContent="space-between">
                                        <Typography>{formData.chooseType} ID:</Typography>
                                        <Typography>{vendorDetail.vendorId || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid container size={{ xs: 12, md: 12 }} justifyContent="space-between">
                                        <Typography>Mobile:</Typography>
                                        <Typography>{vendorDetail.contactInfo?.phoneNo || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid container size={{ xs: 12, md: 12 }} justifyContent="space-between">
                                        <Typography>Business Name:</Typography>
                                        <Typography>{vendorDetail.companyInfo?.companyName || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid container size={{ xs: 12, md: 12 }} justifyContent="space-between">
                                        <Typography>Email:</Typography>
                                        <Typography>{vendorDetail.contactInfo?.email || 'N/A'}</Typography>
                                    </Grid>
                                </Grid>
                            </Paper>
                        </Grid>
                    )}

                    {/* Location Fields */}
                    <Grid container spacing={4} className='mt-6 w-full' alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            <CustomTextField
                                fullWidth
                                label='Post Visibility Location'
                                placeholder="Enter location"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                                error={!!errors.location}
                                helperText={errors.location}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <CustomTextField
                                fullWidth
                                label="Visibility Radius (in KM)"
                                placeholder="Enter radius in KM"
                                value={formData.locationKm}
                                onChange={e => setFormData({ ...formData, locationKm: e.target.value })}
                                error={!!errors.locationKm}
                                helperText={errors.locationKm}
                            />
                        </Grid>
                    </Grid>

                    {/* Google Maps Section */}
                    <Grid size={{ xs: 12, md: 12 }} className="mt-6">
                        <Script
                            src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
                            strategy='afterInteractive'
                            onLoad={() => setIsMapLoaded(true)}
                        />
                        <Paper elevation={3} sx={{ p: 3 }}>
                            <Typography variant='h6' gutterBottom>
                                Location on Map
                            </Typography>
                            <Button
                                variant='contained'
                                color='primary'
                                onClick={handleUseCurrentLocation}
                                sx={{ mb: 2 }}
                            >
                                Use Current Location
                            </Button>

                            <Box
                                ref={mapRef}
                                sx={{
                                    height: 400,
                                    borderRadius: 1,
                                    overflow: 'hidden',
                                    border: '1px solid',
                                    borderColor: 'divider'
                                }}
                            />

                            <Box className='flex' gap={2} mt={2}>
                                <TextField
                                    label='Latitude'
                                    value={formData.latCoordinate}
                                    onChange={handleGoogleMapChange('latCoordinate')}
                                    fullWidth
                                />
                                <TextField
                                    label='Longitude'
                                    value={formData.lngCoordinate}
                                    onChange={handleGoogleMapChange('lngCoordinate')}
                                    fullWidth
                                />
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Submit Button */}
                    <Grid size={{ xs: 12, md: 12 }} sx={{ mt: 4 }}>
                        <Button
                            variant='contained'
                            size='large'
                            fullWidth
                            onClick={handleSubmit}

                        >
                            Update Poll
                        </Button>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}

export default EditPolls
