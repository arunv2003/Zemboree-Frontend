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

// Third-party Imports
import { toast } from 'react-toastify'
import Image from '@/services/imageService'
import Script from 'next/script'
import Story from '@/services/posts/story.service'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import DialogCloseButton from '../../DialogCloseButton'

const EditStory = ({ EditSelectedStory, onsuccess, getData }) => {

    // State for vendor data and search
    const [vendorData, setVendorData] = useState([])
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [vendorDetail, setVendorDetail] = useState(null)

    // Form data state
    const [formData, setFormData] = useState({
        images: [],
        imgSrcList: [],
        description: '',
        chooseType: '',
        status: 'PENDING',
        chooseTypeId: '',
        locution: '',
        Visibility: '',
        locutionkm: '',
        latCoordinate: '',
        langCoordinate: ''
    })

    // Error state
    const [errors, setErrors] = useState({
        chooseType: '',
        description: '',
        status: '',
        chooseTypeId: '',
        locution: '',
        Visibility: '',
        locutionkm: ''
    })

    // Google Maps state
    const mapRef = useRef(null)
    const markerRef = useRef(null)
    const [lat, setLat] = useState('')
    const [lng, setLng] = useState('')
    const [isMapLoaded, setIsMapLoaded] = useState(false)
    const [imageLoader, setimageLoader] = useState(false)
    const [googleMapData, setGoogleMapData] = useState({
        lattitute: '',
        longitude: ''
    })
    const [googleMapErrors, setGoogleMapErrors] = useState({
        lattitute: '',
        longitude: ''
    })

    useEffect(() => {
        if (EditSelectedStory) {
            const images = EditSelectedStory.images || []
            const imgSrcList = images.map(img => {
                if (typeof img === 'string') {
                    return img.includes('http') ? img : `${process.env.NEXT_PUBLIC_URL}/${img}`
                }
                return img.url ? (img.url.includes('http') ? img.url : `${process.env.NEXT_PUBLIC_URL}/${img.url}`) : ''
            })

            setFormData({
                images: images,
                imgSrcList: imgSrcList,
                description: EditSelectedStory.description || '',
                chooseType: EditSelectedStory.chooseType || '',
                status: EditSelectedStory.status || 'PENDING',
                chooseTypeId: EditSelectedStory.chooseTypeId || '',
                locution: EditSelectedStory.locution || '',
                Visibility: EditSelectedStory.Visibility || '',
                locutionkm: EditSelectedStory.locutionkm || '',
                latCoordinate: EditSelectedStory.latCoordinate || '',
                langCoordinate: EditSelectedStory.langCoordinate || '',
            })

            setGoogleMapData({
                lattitute: EditSelectedStory.latCoordinate || '',
                longitude: EditSelectedStory.langCoordinate || '',
            })
            setQuery(EditSelectedStory.chooseTypeId?.vendorId)
            setVendorDetail(EditSelectedStory.chooseTypeId?._id)

            // Set lat/lng for map
            if (EditSelectedStory.latCoordinate && EditSelectedStory.langCoordinate) {
                setLat(EditSelectedStory.latCoordinate)
                setLng(EditSelectedStory.langCoordinate)
            }
        }
    }, [EditSelectedStory])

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
            const lattitute = pos.lat().toFixed(6)
            const longitude = pos.lng().toFixed(6)

            setLat(lattitute)
            setLng(longitude)
            setGoogleMapData({ lattitute, longitude })
            setFormData(prev => ({
                ...prev,
                latCoordinate: lattitute,
                langCoordinate: longitude
            }))
        })

        markerRef.current = marker

        return () => {
            if (markerRef.current) {
                markerRef.current.setMap(null)
            }
        }
    }, [isMapLoaded, lat, lng])

    // Handle Google Map changes
    const handleGoogleMapChange = (field) => (e) => {
        const value = e.target.value
        if (field === 'lattitute') {
            setLat(value)
        } else if (field === 'longitude') {
            setLng(value)
        }
        setGoogleMapData(prev => ({
            ...prev,
            [field]: value
        }))
        setFormData(prev => ({
            ...prev,
            latCoordinate: field === 'lattitute' ? value : prev.latCoordinate,
            langCoordinatee: field === 'longitude' ? value : prev.langCoordinate
        }))
    }

    // Handle current location
    const handleUseCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    const lattitute = position.coords.latitude.toFixed(6)
                    const longitude = position.coords.longitude.toFixed(6)

                    setLat(lattitute)
                    setLng(longitude)
                    setGoogleMapData({ lattitute, longitude })
                    setFormData(prev => ({
                        ...prev,
                        latCoordinate: lattitute,
                        langCoordinate: longitude
                    }))

                    if (markerRef.current) {
                        const newPosition = new window.google.maps.LatLng(lattitute, longitude)
                        markerRef.current.setPosition(newPosition)
                        markerRef.current.getMap().panTo(newPosition)
                    }
                },
                () => {
                    toast.error('Could not get your location')
                }
            )
        } else {
            toast.error('Geolocation is not supported by your browser')
        }
    }

    // Handle file upload
    const handleFileChange = async (event) => {
        const files = event.target.files
        const updatedFiles = Array.from(files)
        const newImageSrcList = []
        let isValid = true
        let errorMessages = []

        updatedFiles.forEach(file => {
            const fileType = file.type
            const fileSize = file.size

            if (fileType.startsWith('image') && fileSize > 5 * 1024 * 1024) {
                isValid = false
                errorMessages.push(`${file.name} exceeds the 5MB size limit for images.`)
            }

            if (fileType.startsWith('video') && fileSize > 50 * 1024 * 1024) {
                isValid = false
                errorMessages.push(`${file.name} exceeds the 50MB size limit for videos.`)
            }

            if (isValid) {
                newImageSrcList.push(URL.createObjectURL(file))
            }
        })

        setimageLoader(true)

        const ImageURL = await Image.uploadMultipleImage(updatedFiles)

        console.log(ImageURL.data)
        ImageURL.data.map((url) => {
            console.log(url?.url, 'rrrrrrrrrrrrrrrrr')

            setFormData(prev => ({
                ...prev,
                imgSrcList: [...prev.imgSrcList, url?.url],
                images: [...prev.images, url?.url],
            }))
        })
        setimageLoader(false)
    }

    // Handle image reset
    const handleResetImages = () => {
        setFormData(prev => ({ ...prev, imgSrcList: [], images: [] }))
    }

    // Handle single image delete
    const handleSingleDelete = idx => {
        setFormData(prev => ({
            ...prev,
            imgSrcList: prev.imgSrcList.filter((_, index) => index !== idx),
            images: prev.images.filter((_, index) => index !== idx)
        }))
    }

    // Validate form
    const validateForm = () => {
        const newErrors = {}
        const { chooseType, description, chooseTypeId, locution, locutionkm, status } = formData

        if (!chooseType) newErrors.chooseType = 'User Type is required'
        if (!description) newErrors.description = 'Description is required'
        if (!locution) newErrors.locution = 'Location is required'
        if (!status) newErrors.status = 'Status is required'
        if (!locutionkm) newErrors.locutionkm = 'Visibility KM is required'

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    // Handle form submission
    const handleSubmit = async () => {
        if (validateForm()) {
            try {

                const id = EditSelectedStory._id
                const result = await Story.updateStory(id, formData)
                onsuccess(false)
                getData()
                toast.success(result.message)

            } catch (error) {

                const errorMessage =
                    error.response?.data?.message || error.message || 'Something went wrong'
                toast.error(errorMessage)
            }
        } else {
            toast.error('Please fix the errors.')
        }
    }

    return (
        <Card className='shadow-none'>
            <CardContent>
                <Typography variant='h4' sx={{ mb: 4 }}>
                    Edit Story
                </Typography>

                <Grid container spacing={6}>
                    {/* File Upload Section */}
                    <Grid size={{ xs: 12 }}>
                        <div className='flex flex-grow flex-col gap-4 text-start'>
                            <div className='flex flex-col sm:flex-row gap-4'>
                                <Button component='label' variant='contained'>
                                    Upload Photos & Videos
                                    <input
                                        type='file'
                                        accept='image/png, image/jpeg, video/mp4, video/webm, video/ogg'
                                        multiple
                                        hidden
                                        onChange={handleFileChange}
                                    />
                                </Button>
                                <Button variant='outlined' color='error' onClick={handleResetImages}>
                                    Delete all
                                </Button>
                            </div>
                            <Typography variant='body2'>
                                Allowed formats: JPG, GIF, PNG, MP4, WebM, or OGG. Maximum image size: 1MB. Maximum
                                video size: 50MB each.
                            </Typography>
                        </div>
                    </Grid>

                    {/* Media Preview Section */}
                    <Grid size={{ xs: 12 }}>
                        <div className='flex flex-wrap gap-4'>
                            {formData.imgSrcList.map((item, idx) => {
                                const url = typeof item === 'string' ? item : item.url;
                                const type = typeof item === 'string'
                                    ? url.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? 'image'
                                        : url.match(/\.(mp4|webm|ogg)$/i) ? 'video'
                                            : 'unknown'
                                    : item.type;

                                return (
                                    <div
                                        key={idx}
                                        style={{
                                            width: '100px',
                                            height: '100px',
                                            overflow: 'hidden',
                                            borderRadius: '8px',
                                            border: '1px solid #ccc',
                                            position: 'relative',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: item.loading ? '#f5f5f5' : 'transparent'
                                        }}
                                    >
                                        <DialogCloseButton
                                            className="absolute right-10 top-10 z-40"
                                            onClick={() => handleSingleDelete(idx)}
                                            disableRipple
                                        >
                                            <i className='tabler-x' />
                                        </DialogCloseButton>

                                        {type === 'image' ? (
                                            <img
                                                src={url}
                                                alt={`Upload ${idx + 1}`}
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        ) : type === 'video' ? (
                                            <video
                                                src={url}
                                                controls
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        ) : (
                                            <div style={{ padding: '8px', textAlign: 'center' }}>
                                                <i className='tabler-file' style={{ fontSize: '24px' }} />
                                                <div style={{ fontSize: '12px', marginTop: '4px' }}>Unsupported file</div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </Grid>

                    {/* Description Field */}
                    <Grid size={{ xs: 12 }}>
                        <CustomTextField
                            fullWidth
                            label='Description'
                            placeholder='Enter Description'
                            value={formData.description}
                            multiline
                            rows={4}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            error={!!errors.description}
                            helperText={errors.description}
                        />
                    </Grid>

                    {/* User Type Selection */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            select
                            fullWidth
                            label='Created For'
                            className='text-start'
                            value={formData.chooseType}
                            onChange={e => setFormData({ ...formData, chooseType: e.target.value })}
                            error={!!errors.chooseType}
                            helperText={errors.chooseType}
                        >
                            <MenuItem value='' disabled>
                                -- Created For --
                            </MenuItem>
                            <MenuItem value='Admin'>Happening Bazaar</MenuItem>
                            <MenuItem value='Business'>Business</MenuItem>
                            <MenuItem value='Mandir'>Mandir</MenuItem>
                        </CustomTextField>
                    </Grid>

                    {/* Status Selection */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            fullWidth
                            label='Status'
                            className='text-start'
                            disabled
                            value={formData.status}
                            onChange={e => setFormData({ ...formData, status: e.target.value })}
                            error={!!errors.status}
                            helperText={errors.status}
                        ></CustomTextField>
                    </Grid>

                    {/* Vendor/Mandir Search */}
                    {(formData.chooseType === 'Business' || formData.chooseType === 'Mandir') && (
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
                                {results.map(item => (
                                    <MenuItem
                                        key={item._id}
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
                                                backgroundColor: 'action.hover'
                                            },
                                            '&:last-child': {
                                                borderBottom: 'none'
                                            }
                                        }}
                                    >
                                        <div className='flex flex-col'>
                                            <Typography variant='body1' fontWeight={500}>
                                                {item.vendorId}
                                            </Typography>
                                            {item.companyInfo?.companyName && (
                                                <Typography variant='body2' color='text.secondary'>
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
                    {vendorDetail && (formData.chooseType === 'Business' || formData.chooseType === 'Mandir') && (
                        <Grid size={{ xs: 12, md: 12 }} className='mt-6'>
                            <Paper elevation={0} variant='outlined' sx={{ p: 2 }}>
                                <Grid item xs={12}>
                                    <Typography variant='subtitle1' fontWeight={500}>
                                        {formData.chooseType} Information
                                    </Typography>
                                </Grid>
                                <Divider />
                                <Grid item xs={12} container direction='column' spacing={1}>
                                    <Grid container direction='row' justifyContent='space-between'>
                                        <Typography>{formData.chooseType} ID:</Typography>
                                        <Typography>{vendorDetail.vendorId || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid container direction='row' justifyContent='space-between'>
                                        <Typography>Mobile:</Typography>
                                        <Typography>{vendorDetail.contactInfo?.phoneNo || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid container direction='row' justifyContent='space-between'>
                                        <Typography>Business Name:</Typography>
                                        <Typography>{vendorDetail.companyInfo?.companyName || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid container direction='row' justifyContent='space-between'>
                                        <Typography>Email:</Typography>
                                        <Typography>{vendorDetail.contactInfo?.email || 'N/A'}</Typography>
                                    </Grid>
                                </Grid>
                            </Paper>
                        </Grid>
                    )}

                    {/* Location Fields */}
                    <Grid container spacing={4} className='mt-6 w-full' alignItems='between'>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <CustomTextField
                                fullWidth
                                label='Post Visibility Location'
                                placeholder='Enter location'
                                value={formData.locution}
                                onChange={e => setFormData({ ...formData, locution: e.target.value })}
                                error={!!errors.locution}
                                helperText={errors.locution}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <CustomTextField
                                fullWidth
                                label='Visibility Radius (in KM)'
                                placeholder='Enter radius in KM'
                                value={formData.locutionkm}
                                onChange={e => setFormData({ ...formData, locutionkm: e.target.value })}
                                error={!!errors.locutionkm}
                                helperText={errors.locutionkm}
                            />
                        </Grid>
                    </Grid>

                    {/* Google Maps Section */}
                    <Grid size={{ xs: 12, md: 12 }} className='mt-6'>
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
                                    value={googleMapData.lattitute}
                                    onChange={handleGoogleMapChange('lattitute')}
                                    error={!!googleMapErrors.lattitute}
                                    helperText={googleMapErrors.lattitute}
                                    fullWidth
                                />
                                <TextField
                                    label='Longitude'
                                    value={googleMapData.longitude}
                                    onChange={handleGoogleMapChange('longitude')}
                                    error={!!googleMapErrors.longitude}
                                    helperText={googleMapErrors.longitude}
                                    fullWidth
                                />
                            </Box>
                        </Paper>
                    </Grid>

                    {/* Submit Button */}
                    <Grid size={{ xs: 12, md: 12 }}>
                        <Button variant='contained' disabled={imageLoader} size='large' fullWidth onClick={handleSubmit}>
                            Update Story
                        </Button>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}

export default EditStory
