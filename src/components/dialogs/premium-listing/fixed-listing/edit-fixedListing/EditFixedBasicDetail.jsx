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
import GetPackages from "@/services/premium-listing/fixedPackage.service"
import { toast } from 'react-toastify'
import { parseISO, isValid, intervalToDuration, addMonths, format, addDays } from 'date-fns'
import CustomTextField from '@core/components/mui/TextField'

const EditBasicDetail = ({ onsuccess, besicFormData, getKeyKeyword, data, handleNext }) => {
    const [formData, setFormData] = useState({
        vendorId: '',
        FixedListing: '',
        perDayPrice: '',
        publishDate: format(new Date(), 'yyyy-MM'),
        validity: '',

    })
    const [showInfo, setShowInfo] = useState(false)
    const [errors, setErrors] = useState({
        vendorId: '',
        FixedListing: '',
        perDayPrice: '',
    })

    useEffect(() => {
        if (data) {
            setFormData({
                vendorId: data?.vendorId || '',
                FixedListing: data?.FixedListing || '',
                perDayPrice: data?.perDayPrice || '',
                publishDate: data?.publishDate ? format(parseISO(data.publishDate), 'yyyy-MM') : format(new Date(), 'yyyy-MM'),
                validity: data?.validity || '',
            })
            setShowInfo(true)
        }
    }, [data])

    console.log(formData, 'formData');


    const [urlLoading, setUrlLoding] = useState(false)
    const [searchResults, setSearchResults] = useState([])
    const [showDropdown, setShowDropdown] = useState(false)
    const [packages, setPackage] = useState([])
    const searchRef = useRef(null)
    const [keyword, setKyeword] = useState()

    useEffect(() => {
        getKeyKeyword(keyword)
    }, [keyword, getKeyKeyword])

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

    useEffect(() => {
        debouncedSearch(formData.vendorId)
    }, [formData.vendorId])

    const validateForm = () => {
        const newErrors = {}
        const { vendorId, FixedListing, perDayPrice } = formData

        // Vendor ID validation
        if (!vendorId) newErrors.vendorId = 'Vendor ID or Mobile Number is required'
        else if (!/^(\d{10}|[a-zA-Z0-9]+)$/.test(vendorId.toString().trim())) {
            newErrors.vendorId = 'Enter a valid mobile number (10 digits) or ID'
        }

        // Banner Package validation
        if (!FixedListing) newErrors.FixedListing = 'Banner package is required'

        // Per Day Price validation
        if (!perDayPrice) newErrors.perDayPrice = 'Per day price is required'
        else if (isNaN(perDayPrice) || Number(perDayPrice) <= 0) {
            newErrors.perDayPrice = 'Please enter a valid positive number'
        }


        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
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

    const handleNextClick = () => {
        handleNext()
        handleSave()
    }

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
                    FixedListing: e.target.value,
                    perDayPrice: selectedPackage.price,
                    validity: selectedPackage?.valideDate
                }));

                // ...rest of your code
            } catch (error) {
                toast.error('Failed to calculate package dates');
                setFormData(prev => ({
                    ...prev,
                    FixedListing: e.target.value,
                    perDayPrice: selectedPackage.price,
                    validity: 'Invalid date range'
                }));
            }

        } else {
            // If package not found, clear perDayPrice and set FixedListing anyway
            setFormData(prev => ({
                ...prev,
                FixedListing: e.target.value,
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
            const Packages = await GetPackages.getAllFixedPackage()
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
                            <Box
                                sx={{
                                    overflowX: {
                                        xs: 'auto', // Enable horizontal scroll on xs
                                        sm: 'auto', // Enable horizontal scroll on sm
                                        md: 'auto', // Enable horizontal scroll on md
                                        lg: 'hidden' // No scroll on lg+
                                    },
                                    display: 'block', // required for horizontal scroll
                                    whiteSpace: 'nowrap' // prevent wrapping
                                }}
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
                                            gap: 2,
                                            alignItems: 'center',
                                            minWidth: 600 // ensure it overflows on small screens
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
                            </Box>
                        </Paper>
                    )}


                    {showInfo && (
                        <Card className="w-full p-10 flex flex-col">
                            {/* Header */}
                            <Grid container>
                                <Grid size={{xs:12,md:12}}>
                                    <Divider className="my-6" />
                                    <Typography variant="h6" className="mb-4">
                                        Display Info
                                    </Typography>
                                </Grid>
                            </Grid>

                            {/* Responsive Scroll Wrapper */}
                            <Box
                                sx={{
                                    overflowX: {
                                        xs: 'auto',
                                        sm: 'auto',
                                        md: 'auto',
                                        lg: 'visible',
                                    },
                                    width: '100%',
                                }}
                            >
                                <Grid
                                    container
                                    spacing={2}
                                    sx={{
                                        minWidth: {
                                            xs: 600,
                                            sm: 800,
                                            md: 1000,
                                            lg: '100%',
                                        },
                                        flexWrap: {
                                            xs: 'nowrap',
                                            lg: 'wrap',
                                        },
                                    }}
                                >
                                    {[
                                        { label: 'Vendor ID', value: formData.vendorId },
                                        { label: 'Mobile', value: formData.phoneNo },
                                        { label: 'Business Name', value: formData.companyName },
                                        { label: 'Email ID', value: formData.email },
                                        { label: 'Meta Category', value: formData.metaCategory },
                                        { label: 'Business Status', value: formData.businessStatus },
                                    ].map((field, index) => (
                                        <Grid
                                            key={index}
                                            item
                                            xs={12}
                                            sm={6}
                                            md={4}
                                            lg={4}
                                            sx={{
                                                minWidth: { sm: 250, md: 300 },
                                                display: 'flex',
                                                flexDirection: {
                                                    xs: 'column', // stack on xs
                                                    sm: 'row',    // side by side on sm
                                                    md: 'column', // stack on md
                                                    lg: 'row',    // side by side on lg+
                                                },
                                                justifyContent: 'space-between',
                                                alignItems: 'flex-start',
                                                gap: 0.5,
                                                px: 2,
                                            }}
                                        >
                                            <Typography
                                                variant="subtitle2"
                                                sx={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}
                                            >
                                                {field.label}
                                            </Typography>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    overflow: 'hidden',
                                                    textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap',
                                                    color: 'text.secondary',
                                                }}
                                            >
                                                {field.value || '—'}
                                            </Typography>
                                        </Grid>
                                    ))}
                                </Grid>
                            </Box>
                        </Card>
                    )}



                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            className="text-start"
                            select
                            fullWidth
                            label="Paid Package"
                            value={formData.FixedListing || ""}
                            onChange={handlePackageChange}
                            error={!!errors.FixedListing}
                            helperText={errors.FixedListing}
                            SelectProps={{
                                displayEmpty: true,
                                renderValue: (selected) => {
                                    if (!selected) return "Select Package";
                                    return selected;
                                }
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
                            value={formData.perDayPrice ? `₹ ${formData.perDayPrice}` : ''}
                            onChange={e => handleChange('perDayPrice', e.target.value)}
                            type="text"
                            disabled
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
                            disabled={formData.vendorId === '' || formData.FixedListing === '' || formData.perDayPrice === '' || urlLoading || formData.validity === ''}
                            onClick={handleNextClick}
                        >
                            Save & Next
                        </Button>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}

export default EditBasicDetail
