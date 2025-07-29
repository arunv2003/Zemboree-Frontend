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
import Polls from '@/services/posts/polls.service'

// Third-party Imports
import { toast } from 'react-toastify'
import getVendor from '@/services/utsav/banner/HomeBannerServices'
// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import GoogleMapLocation from './GoogleLocution'

const CreatePolls = ({ onsuccess, getData }) => {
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
        locution: '',
        locutionkm: '',
        latCoordinage: '',
        langCoordinagee: ''
    })

    // Error state
    const [errors, setErrors] = useState({
        chooseType: '',
        question: '',
        status: '',
        chooseTypeId: '',
        locution: '',
        locutionkm: ''
    })

    // Poll options state
    const [options, setOptions] = useState([])
    const [currentOption, setCurrentOption] = useState('')

    // Google Maps state
    const mapRef = useRef(null)
    const markerRef = useRef(null)
    const [lat, setLat] = useState('')
    const [lng, setLng] = useState('')
    const [isMapLoaded, setIsMapLoaded] = useState(false)
    const [googleMapData, setGoogleMapData] = useState({
        lattitute: '',
        longitude: ''
    })
    const [googleMapErrors, setGoogleMapErrors] = useState({
        lattitute: '',
        longitude: ''
    })

    // Fetch vendor data
   useEffect(() => {
    const GetVendar = async () => {
      const data = { search: query };
      const SearchVendar = await getVendor.getsearch(data);
      setVendorData(SearchVendar.data);
    };

    if (query?.trim()) {
      GetVendar();
    }
  }, [query]);

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            if (query.trim() === '') {
                setResults([])
                return
            }

            const filtered = vendorData.filter(item => {
                return (
                    item.vendorId.toLowerCase().includes(query.toLowerCase()) ||
                    item.companyInfo?.companyName?.toLowerCase().includes(query.toLowerCase()) ||
                    item.contactInfo?.phoneNo?.toLowerCase().includes(query.toLowerCase())
                )
            })

            setResults(filtered)
        }, 300)

        return () => clearTimeout(delayDebounce)
    }, [query])

    // Handle vendor detail selection
    const handleGetVendorDetail = (id) => {
        const selectedVendor = vendorData.find(item => item._id === id)
        setVendorDetail(selectedVendor)
    }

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
            // setGoogleMapData({ lattitute, longitude })
            setFormData(prev => ({
                ...prev,
                latCoordinage: lattitute,
                langCoordinagee: longitude
            }))
        })

        markerRef.current = marker
    }, [isMapLoaded, lat, lng])


    const validateForm = () => {
        const newErrors = {}
        const { chooseType, question, chooseTypeId, locution, locutionkm, status } = formData

        if (!chooseType) newErrors.chooseType = 'User Type is required'
        if (!question) newErrors.question = 'questionis required'
        if (!locution) newErrors.locution = 'Location is required'
        if (!status) newErrors.status = 'Status is required'
        if (!locutionkm) newErrors.locutionkm = 'Visibility KM is required'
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
                    lngCoordinate: formData.langCoordinagee,
                    latCoordinate: formData.latCoordinage,
                    locution: formData.locution,
                    locutionkm: formData.locutionkm,
                    status: formData.status
                };

                console.log(payload, 'sdsdsdsddw')


                const result = await Polls.addPolls(payload);
                toast.success(result.message);
                onsuccess(false)
                getData()
            } catch (error) {
                console.error('Error:', error);
                getData();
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
                    Create Polls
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
                    <Grid size={{ xs: 12, md: 9 }}>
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
                    <Grid size={{ xs: 12, md: 3 }}>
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
                            SelectProps={{
                                displayEmpty: true,
                                renderValue: (selected) => {
                                    if (!selected) {
                                        return <span>Select Sub Choose Type</span>;
                                    }
                                    // Optional: Capitalize or format
                                    return selected;
                                },
                            }}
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
                            fullWidth
                            label="Status"
                            className='text-start'
                            disabled
                            value={'PENDING'}
                            onChange={e => setFormData({ ...formData, status: "PENDING" })}
                            error={!!errors.status}
                            helperText={errors.status}
                        />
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
                                disabled={!!formData.chooseTypeId}
                            />

                            {/* Search Results */}
                            {!formData.chooseTypeId && results.length > 0 && (
                                <Paper
                                    elevation={3}
                                    sx={{
                                        mt: 1,
                                        maxHeight: 200,
                                        overflow: 'auto',
                                        borderRadius: 1
                                    }}
                                >
                                    {results.map(item => (
                                        <MenuItem
                                            key={item._id}
                                            onClick={() => {
                                                setQuery(item.vendorId);
                                                setResults([]);
                                                setFormData(prev => ({ ...prev, chooseTypeId: item._id }));
                                                setVendorDetail(item);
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
                                            <div className="flex gap-1 flex-col">
                                                <Typography variant="body1" fontWeight={500} className='text-start'>
                                                    <strong>Business Id :</strong> {item.vendorId}
                                                </Typography>
                                                {item.companyInfo?.companyName && (
                                                    <Typography variant="body2" color="text.secondary" className='text-start'>
                                                        <strong>BusinessName :</strong>  {item.companyInfo.companyName}
                                                    </Typography>
                                                )}
                                                {item.contactInfo?.phoneNo && (
                                                    <Typography variant="body2" color="text.secondary" className='text-start'>
                                                        <strong>Phone :</strong> {item.contactInfo.phoneNo}
                                                    </Typography>
                                                )}
                                            </div>
                                        </MenuItem>
                                    ))}
                                </Paper>
                            )}

                        </Grid>
                    )}


                    {/* Vendor/Mandir Details Display */}
                    {vendorDetail && (formData.chooseType === "Business" || formData.chooseType === "Mandir") && (
                        <Grid size={{ xs: 12, md: 12 }} className="mt-6">
                            <Paper elevation={0} variant="outlined" sx={{ p: 2 }}>
                                <Grid size={{ xs: 12, md: 12 }} >
                                    <Typography variant="subtitle1" fontWeight={500}>
                                        {formData.chooseType} Information
                                    </Typography>
                                </Grid>
                                <Divider />
                                <Grid container spacing={1}>
                                    <Grid item container size={{ xs: 12, md: 12 }} justifyContent="space-between">
                                        <Typography>{formData.chooseType} ID:</Typography>
                                        <Typography>{vendorDetail.vendorId || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item container size={{ xs: 12, md: 12 }} justifyContent="space-between">
                                        <Typography>Mobile:</Typography>
                                        <Typography>{vendorDetail.contactInfo?.phoneNo || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item container size={{ xs: 12, md: 12 }} justifyContent="space-between">
                                        <Typography>Business Name:</Typography>
                                        <Typography>{vendorDetail.companyInfo?.companyName || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item container size={{ xs: 12, md: 12 }} justifyContent="space-between">
                                        <Typography>Email:</Typography>
                                        <Typography>{vendorDetail.contactInfo?.email || 'N/A'}</Typography>
                                    </Grid>
                                </Grid>
                            </Paper>
                        </Grid>
                    )}

                    {/* Location Fields */}
                    {/* <Grid container spacing={4} className='mt-6 w-full' alignItems="center">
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
                                value={formData.locutionkm}
                                onChange={e => setFormData({ ...formData, locutionkm: e.target.value })}
                                error={!!errors.locutionkm}
                                helperText={errors.locutionkm}
                            />
                        </Grid>
                    </Grid> */}

                    {/* Google Maps Section */}
                    <Grid size={{ xs: 12, md: 12 }}>
                        <GoogleMapLocation formData={formData} errors={errors} googleMapData={{ latitude: formData.latCoordinage, longitude: formData.langCoordinagee }} setFormData={setFormData} />
                    </Grid>
                    {/* Submit Button */}
                    <Grid size={{ xs: 12, md: 12 }} sx={{ mt: 4 }}>
                        <Button
                            variant='contained'
                            size='large'
                            fullWidth
                            onClick={handleSubmit}
                        >
                            Create Polls
                        </Button>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}

export default CreatePolls
