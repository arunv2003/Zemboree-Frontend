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
import { Divider, Paper, Box, IconButton, debounce, Tabs } from '@mui/material'
import SearchVendar from '@/services/utsav/banner/HomeBannerServices'
import GetPaidPackages from "@/services/premium-listing/paidPackage.service"
import { toast } from 'react-toastify'
import { parseISO, isValid, intervalToDuration, addMonths, format, addDays } from 'date-fns'
import CustomTextField from '@core/components/mui/TextField'
import ImageCloud from '@/services/imageService'

const EditPaidBasicDetail = ({ onsuccess, besicFormData, getKeyKeyword, data, handleNextClick }) => {
    console.log(data, 'datadata');


    const [formData, setFormData] = useState({
        vendorId: '',
        paidListingPackage: '',
        perDayPrice: '',
        publishDate: format(new Date(), 'yyyy-MM'),
        validity: '',
    })

    const [showInfo, setShowInfo] = useState(false)
    const [errors, setErrors] = useState({
        vendorId: '',
        paidListingPackage: '',
        perDayPrice: '',
    })
    const [image, setImage] = useState(null)
    const [urlLoading, setUrlLoding] = useState(false)
    const [searchResults, setSearchResults] = useState([])
    const [showDropdown, setShowDropdown] = useState(false)
    const [packages, setPackage] = useState([])
    const searchRef = useRef(null)
    const [keyword, setKyeword] = useState()

    useEffect(() => {
        getKeyKeyword(keyword)
    }, [keyword, getKeyKeyword])

    // New useEffect to set keyword when formData.vendorId is available
    useEffect(() => {
        if (formData.vendorId) {
            setKyeword(formData.vendorId)
        }
    }, [formData.vendorId])

    useEffect(() => {
        if (data) {
            setFormData({
                vendorId: data?.vendorId || '',
                paidListingPackage: data?.paidListingPackage || '',
                perDayPrice: data?.perDayPrice || '',
                publishDate: data?.publishDate ? format(parseISO(data.publishDate), 'yyyy-MM') : format(new Date(), 'yyyy-MM'),
                validity: data?.validity || '',
                image: data?.image || '',
                vendor: data._id,
                companyName: data?.companyInfo?.companyName || '',
                phoneNo: data?.contactInfo?.phoneNo || '',
                email: data?.contactInfo?.email || '',
                metaCategory: data?.companyInfo?.businessCategory?.name || '',
                businessStatus: data?.companyInfo?.businessCategory?.status || ''
            })
            setShowInfo(true)
            setImage(data?.image || null)
        }
    }, [data])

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
            toast.error('Failed to fetch search results')
            setSearchResults([])
            setShowDropdown(false)
        }
    }, 500)


    const validateForm = () => {
        const newErrors = {}
        const { vendorId, paidListingPackage, perDayPrice } = formData

        // Vendor ID validation
        if (!vendorId) newErrors.vendorId = 'Vendor ID or Mobile Number is required'
        else if (!/^(\d{10}|[a-zA-Z0-9]+)$/.test(vendorId.toString().trim())) {
            newErrors.vendorId = 'Enter a valid mobile number (10 digits) or ID'
        }

        // Banner Package validation
        if (!paidListingPackage) newErrors.paidListingPackage = 'Banner package is required'

        // Per Day Price validation
        if (!perDayPrice) newErrors.perDayPrice = 'Per day price is required'
        else if (isNaN(perDayPrice) || Number(perDayPrice) <= 0) {
            newErrors.perDayPrice = 'Please enter a valid positive number'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const UploadImage = async (image) => {
        setUrlLoding(true)
        const formData = new FormData()

        formData.append('image', image)
        try {
            const Image = await ImageCloud.uploadImage(formData)
            setFormData(prev => ({
                ...prev,
                image: Image.data.url
            }))
        } catch (error) {
            toast.error('Failed to upload image')
        } finally {
            setUrlLoding(false)
        }
    }

    const handleSave = () => {
        if (validateForm()) {
            besicFormData(formData)
            if (onsuccess) {
                onsuccess()
            }
        } else {
            toast.error('Please fix the errors in the form')
        }
    }

    const handleSaveAndNext = () => {
        handleSave();
        handleNextClick();
    };


    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))

        // Clear error when user starts typing
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handlePackageChange = (e) => {
        const selectedPackage = packages.find(pkg => pkg.name === e.target.value)

        if (selectedPackage) {
            try {
                const today = new Date();
                // Start from today's date, not the first day of the month
                const publishDateStart = new Date(today);
                const validityDateNum = Number(selectedPackage?.valideDate);
                const validityDays = validityDateNum;
                const expiryDate = addDays(publishDateStart, validityDays);
                if (!isValid(expiryDate)) {
                    throw new Error('Invalid expiry date calculation');
                }

                const formattedStart = format(publishDateStart, 'dd-MMM-yyyy');
                const formattedEnd = format(expiryDate, 'dd-MMM-yyyy'); // Use expiryDate here, not validityDateNum
                const validityDateRange = `${formattedStart}  To  ${formattedEnd}`;
                setFormData(prev => ({
                    ...prev,
                    paidListingPackage: e.target.value,
                    perDayPrice: selectedPackage.price,
                    validity: selectedPackage?.valideDate
                }));

                // ...rest of your code
            } catch (error) {
                toast.error('Failed to calculate package dates');
                setFormData(prev => ({
                    ...prev,
                    paidListingPackage: e.target.value,
                    perDayPrice: selectedPackage.price,
                    validity: 'Invalid date range'
                }));
            }

        } else {
            // If package not found, clear perDayPrice and set paidListingPackage anyway
            setFormData(prev => ({
                ...prev,
                paidListingPackage: e.target.value,
                perDayPrice: '',
                validity: ''
            }))
        }
    }


    const handleVendorSelect = (item) => {
        setKyeword(item?.keywords)
        setFormData(prev => ({
            ...prev,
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
        try {
            const Packages = await GetPaidPackages.getAllPaidPackage()
            setPackage(Packages?.data || [])
        } catch (error) {
            console.error('Error fetching packages:', error)
            setPackage([])
        }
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
                                debouncedSearch(value || data?.vendorId)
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
                                <Tabs
                                    key={index}
                                    p={1.5}
                                    sx={{
                                        cursor: 'pointer',
                                        '&:hover': { backgroundColor: '#f0f0f0' },
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        gap: 2,
                                        alignItems: 'center'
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
                                </Tabs >
                            ))}
                        </Paper>
                    )}

                    {showInfo && (
                        <Card className='w-full p-10 flex flex-col'>
                            <Grid size={{ xs: 12, md: 12 }}>
                                <Divider className='my-6' />
                                <Typography variant='h6' className='mb-4'>Display Info</Typography>
                            </Grid>

                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, md: 6 }} className='flex justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Vendor ID</Typography>
                                    <Typography variant="body1">{formData.vendorId}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Mobile</Typography>
                                    <Typography variant="body1">{formData.phoneNo}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Business Name</Typography>
                                    <Typography variant="body1">{formData.companyName}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Email ID</Typography>
                                    <Typography variant="body1">{formData.email}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Meta Category</Typography>
                                    <Typography variant="body1">{formData.metaCategory}</Typography>
                                </Grid>

                                <Grid size={{ xs: 12, md: 6 }} className='flex justify-between'>
                                    <Typography variant="subtitle2" className='font-bold'>Business Status</Typography>
                                    <Typography variant="body1">{formData.businessStatus}</Typography>
                                </Grid>
                            </Grid>
                        </Card>
                    )}

                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            className="text-start"
                            select
                            fullWidth
                            label="Banner Package"
                            value={formData.paidListingPackage}
                            onChange={handlePackageChange}
                            error={!!errors.paidListingPackage}
                            helperText={errors.paidListingPackage}
                            SelectProps={{
                                displayEmpty: true,
                                renderValue: formData.paidListingPackage !== "" ? undefined : () => "Select Package"
                            }}
                        >
                            <MenuItem value="">Select Package</MenuItem>
                            {packages.map((item) => (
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
                            type="number"
                            disabled
                            inputProps={{ min: 0 }}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            fullWidth
                            label="Validity"
                            value={formData.validity ? `${formData.validity} Days` : ''}
                            disabled
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <Button
                            variant="contained"
                            color="primary"
                            disabled={formData.vendorId === '' || formData.paidListingPackage === '' || formData.perDayPrice === ''}
                            onClick={handleSaveAndNext}
                        >
                            Save & Next
                        </Button>

                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}

export default EditPaidBasicDetail
