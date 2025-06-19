// React Imports
import { useEffect, useState, useRef } from 'react'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import CloseIcon from '@mui/icons-material/Close'
import MenuItem from '@mui/material/MenuItem'
import { Divider, Paper, Box, IconButton, debounce } from '@mui/material'
import SearchVendar from '@/services/utsav/banner/HomeBannerServices'
import Package from "@/services/premium-listing/package.service"
import { toast } from 'react-toastify'
import { differenceInDays, parseISO, isValid, intervalToDuration, isAfter } from 'date-fns'
import CustomTextField from '@core/components/mui/TextField'
import ImageCloud from '@/services/imageService'

const BasicDetail = ({ onsuccess, besicFormData, getKeyKeyword }) => {
    const [formData, setFormData] = useState({
        vendorId: '',
        bannerPackage: '',
        perDayPrice: '',
        publishDate: new Date().toISOString().slice(0, 7),
        expireDate: '',
        validity: '',
        image: ""
    })
    const [showInfo, setShowInfo] = useState(false)
    const [errors, setErrors] = useState({
        vendorId: '',
        bannerPackage: '',
        perDayPrice: '',
        publishDate: "",
        expireDate: '',
        validity: '',
        image: ""
    })
    const [image, setImage] = useState(null)
    const [urlLoading, setUrlLoding] = useState(false)
    const [searchResults, setSearchResults] = useState([])
    const [showDropdown, setShowDropdown] = useState(false)
    const [packages, setPackage] = useState()
    const searchRef = useRef(null)
    const [keyword, setKyeword] = useState()
    getKeyKeyword(keyword)
    const debouncedSearch = debounce(async (value) => {
        if (!value || value.length <= 2) {
            setSearchResults([])
            setShowDropdown(false)
            return
        }

        try {
            const response = await SearchVendar.getsearch({ search: value })
            if (response && Array.isArray(response.data)) {
                setSearchResults(response.data)
                setShowDropdown(true)
            } else {
                setSearchResults([])
                setShowDropdown(false)
            }
        } catch (error) {
            console.error('Vendor search error:', error)
            setSearchResults([])
            setShowDropdown(false)
        }
    }, 500)

    const validateForm = () => {
        const newErrors = {};
        const { vendorId, bannerPackage, perDayPrice, publishDate, expireDate, image } = formData;

        // Vendor ID validation
        if (!vendorId) newErrors.vendorId = 'Vendor ID or Mobile Number is required';
        else if (!/^(\d{10}|[a-zA-Z0-9]+)$/.test(vendorId.toString().trim())) {
            newErrors.vendorId = 'Enter a valid mobile number (10 digits) or ID';
        }

        // Banner Package validation
        if (!bannerPackage) newErrors.bannerPackage = 'Banner package is required';

        // Per Day Price validation
        if (!perDayPrice) newErrors.perDayPrice = 'Per day price is required';
        else if (isNaN(perDayPrice) || Number(perDayPrice) <= 0) {
            newErrors.perDayPrice = 'Please enter a valid positive number';
        }

        // Publish Date validation
        if (!publishDate) newErrors.publishDate = 'Publish date is required';
        else if (!isValid(parseISO(publishDate + '-01'))) {
            newErrors.publishDate = 'Invalid publish date';
        }

        // Expire Date validation
        if (!expireDate) newErrors.expireDate = 'Expire date is required';
        else if (!isValid(parseISO(expireDate + '-01'))) {
            newErrors.expireDate = 'Invalid expire date';
        } else if (publishDate && isAfter(parseISO(publishDate + '-01'), parseISO(expireDate + '-01'))) {
            newErrors.expireDate = 'Expire date must be after publish date';
        }

        // Image validation
        if (!image) newErrors.image = 'Please upload an image';
        else if (!image) {
            newErrors.image = 'Please upload a valid image file';
        } else if (image.size > 5 * 1024 * 1024) {
            newErrors.image = 'Image size should be less than 5MB';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };


    const UploadImage = async (image) => {
        setUrlLoding(true)
        const formData = new FormData()

        formData.append('image', image)
        const Image = await ImageCloud.uploadImage(formData)
        setUrlLoding(false)
        setFormData(prev => ({
            ...prev, image: Image.data.url
        }))
    }

    const handleSave = () => {
        if (validateForm()) {
            console.log('Form is valid, submitting:', formData)
            besicFormData(formData)
            if (onsuccess) {
                onsuccess()
            }
        } else {
            toast.error('Please fix the errors in the form')
        }
    }

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))

        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    useEffect(() => {
        const { expireDate } = formData

        if (expireDate) {
            const start = new Date() // current date
            const end = parseISO(expireDate + '-01') // Adding '-01' to make it a valid date

            if (isValid(end) && end >= start) {
                const duration = intervalToDuration({ start, end })

                const { years, months, days, hours, minutes } = duration

                const parts = []
                if (years) parts.push(`${years} year${years > 1 ? 's' : ''}`)
                if (months) parts.push(`${months} month${months > 1 ? 's' : ''}`)
                if (days) parts.push(`${days} day${days > 1 ? 's' : ''}`)
                if (hours) parts.push(`${hours} hour${hours > 1 ? 's' : ''}`)
                if (minutes) parts.push(`${minutes} minute${minutes > 1 ? 's' : ''}`)

                const validityText = parts.length ? parts.join(', ') : '0 duration'
                setFormData(prev => ({ ...prev, validity: validityText }))
            } else {
                setFormData(prev => ({ ...prev, validity: 'Invalid expiry date' }))
            }
        }
    }, [formData.expireDate])

    const handleVendorSelect = (item) => {
        setKyeword(item?.keywords)
        setFormData(prev => ({
            ...prev,
            vendorId: item.vendorId,
            vendorId: item.vendorId,
            companyName: item?.companyInfo?.companyName || '',
            phoneNo: item?.contactInfo?.phoneNo || '',
            email: item?.contactInfo?.email || '',
            metaCategory: item?.companyInfo?.businessCategory?.name || '',
            businessStatus: item?.companyInfo?.businessCategory?.status || ''
        }))
        setShowDropdown(false)
        setSearchResults([])
        setShowInfo(true)
    }

    const getPackage = async () => {
        const Packages = await Package.getAllPackage()
        setPackage(Packages?.data)
    }
    useEffect(() => {
        getPackage()
    }, [])

    return (
        <Card className='shadow-none'>
            <CardContent>
                <Grid container spacing={6}>
                    <Grid size={{ xs: 12, md: 12 }}>
                        <CustomTextField
                            fullWidth
                            label="Enter Parent ID or Mobile Number"
                            placeholder="Search Business "
                            value={formData.vendorId}
                            onChange={(e) => {
                                const value = e.target.value
                                handleChange('vendorId', value)
                                debouncedSearch(value)
                            }}
                            error={!!errors.vendorId}
                            helperText={errors.vendorId}
                            inputRef={searchRef}
                        />
                    </Grid>
                    {showDropdown && searchResults.length > 0 && (
                        <Paper
                            style={{
                                position: 'absolute',
                                zIndex: 999,
                                width: searchRef.current ? searchRef.current.offsetWidth : '100%',
                                maxHeight: 200,
                                overflowY: 'auto',
                                marginTop: '40px'
                            }}
                            elevation={3}
                        >
                            {searchResults.map((item, index) => (
                                <Box
                                    key={index}
                                    p={1.5}
                                    sx={{
                                        cursor: 'pointer',
                                        '&:hover': { backgroundColor: '#f0f0f0' },
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        gap: 2, // MUI spacing (8px * 2 = 16px) - better than fixed 12px
                                        alignItems: 'center' // Vertically center items
                                    }}
                                    onClick={() => handleVendorSelect(item)}
                                >
                                    <Typography variant="body2" sx={{ width: '30%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {item.vendorId}
                                    </Typography>
                                    <Typography variant="body2" sx={{ width: '30%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {item?.contactInfo?.phoneNo ? `(${item.contactInfo.phoneNo})` : ''}
                                    </Typography>
                                    <Typography variant="body2" sx={{ width: '40%', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {item?.companyInfo?.companyName || 'N/A'}
                                    </Typography>
                                </Box>
                            ))}
                        </Paper>
                    )}

                    {showInfo && (
                        <Card className='w-full p-10  flex  flex-col '>
                            <Grid size={{ xs: 12, md: 12 }}>
                                <Divider className='my-6' />
                                <Typography variant='h6' className='mb-4'>Display Info</Typography>
                            </Grid>

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }} className='flex   justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Vendor ID</Typography>
                                    <Typography variant="body1">{formData.vendorId}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Mobile</Typography>
                                    <Typography variant="body1">{formData.phoneNo}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex  justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Business Name</Typography>
                                    <Typography variant="body1">{formData.companyName}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex  justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Email ID</Typography>
                                    <Typography variant="body1">{formData.email}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex  justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Meta Category</Typography>
                                    <Typography variant="body1">{formData.metaCategory}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex  justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Business Status</Typography>
                                    <Typography variant="body1">{formData.businessStatus}</Typography>
                                </Grid>
                            </Grid>
                        </Card>
                    )}

                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField className="text-start"
                            select
                            fullWidth
                            label="Banner Package"
                            value={formData.bannerPackage}
                            onChange={(e) => {
                                const selectedPackage = packages.find(pkg => pkg.name === e.target.value);
                                handleChange('bannerPackage', e.target.value);
                                handleChange('perDayPrice', selectedPackage ? selectedPackage.price : '');
                            }}
                            error={!!errors.bannerPackage}
                            helperText={errors.bannerPackage}
                            SelectProps={{
                                displayEmpty: true,
                                renderValue: formData.bannerPackage !== "" ? undefined : () => "Select Package"
                            }} // Added placeholder here
                        >
                            <MenuItem value="">Select Package</MenuItem>
                            {Array.isArray(packages) && packages.map((item) => (
                                <MenuItem className='px-5' key={item._id || item.name} value={item.name}>
                                    {item.name}
                                </MenuItem>
                            ))}
                        </CustomTextField>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            fullWidth
                            label="Per Day Price"
                            value={formData.perDayPrice}
                            onChange={e => handleChange('perDayPrice', e.target.value)}
                            error={!!errors.perDayPrice}
                            helperText={errors.perDayPrice}
                            type="number"
                            disabled
                            inputProps={{ min: 0 }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            fullWidth
                            type="month"
                            label="Publish Date"
                            InputLabelProps={{ shrink: true }}
                            value={formData.publishDate}
                            onChange={e => handleChange('publishDate', e.target.value)}
                            error={!!errors.publishDate}
                            helperText={errors.publishDate}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            fullWidth
                            type='month'
                            label='Expire Date'
                            InputLabelProps={{ shrink: true }}
                            value={formData.expireDate}
                            onChange={e => handleChange('expireDate', e.target.value)}
                            error={!!errors.expireDate}
                            helperText={errors.expireDate}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            fullWidth
                            label="Validity"
                            value={formData.validity}
                            disabled
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box className="flex items-center gap-4">
                            <Button
                                variant="outlined"
                                component="label"
                                className={`${!image ? 'mt-4' : ''}`}
                            >
                                Upload Banner
                                <input
                                    type="file"
                                    hidden
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0]
                                        UploadImage(file)
                                        if (file) {
                                            setImage(file)
                                            if (errors.image) {
                                                setErrors(prev => ({ ...prev, image: '' }))
                                            }
                                        }
                                    }}
                                />
                            </Button>

                            {image && (
                                <Box className="relative">
                                    <Box
                                        className="rounded-md overflow-hidden border"
                                        sx={{ width: 80, height: 80 }}
                                    >
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt="Preview"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </Box>
                                    <IconButton
                                        size="small"
                                        onClick={() => setImage(null)}
                                        disableRipple
                                        className="absolute top-5 right-5 bg-white"
                                    >
                                        <CloseIcon fontSize="small" />
                                    </IconButton>
                                </Box>
                            )}
                        </Box>

                        {errors.image && (
                            <Typography color="error" variant="caption" className="mt-1 text-red-600 text-start">
                                {errors.image}
                            </Typography>
                        )}
                    </Grid>

                    <Box className='w-full'>
                        <Button
                            variant="contained"
                            color="primary"
                            disabled={urlLoading}
                            onClick={handleSave}
                        >
                            Save
                        </Button>
                    </Box>
                </Grid>
            </CardContent>
        </Card>
    )
}

export default BasicDetail
