'use client'
import React, { useCallback, useState, useRef, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation' // Assuming Next.js for useRouter and useSearchParams

// ------------------------------------------------------------------
// MUI IMPORTS
// ------------------------------------------------------------------
import {
    Button,
    TextField,
    InputAdornment,
    IconButton,
    Card,
    CardContent,
    CardMedia,
    Chip,
    Typography,
    Paper,
    Box,
    CircularProgress
} from '@mui/material'
import { debounce } from '@mui/material/utils'
import Grid from '@mui/material/Grid2'

import LocationOnIcon from '@mui/icons-material/LocationOn'
import SearchIcon from '@mui/icons-material/Search'
import CloseIcon from '@mui/icons-material/Close'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'

import TestService from '@/services/premium-listing/test.service'
import Location from '@/services/location/area.services'

const CompanyCard = ({ getFixedListing, getPaidListing, getFreeListing }) => {
    // console.log(getPaidListing,"getFixedListinggetFixedListinggetFixedListing");
    
    const hasData =
        (getFixedListing?.length || 0) > 0 || (getPaidListing?.length || 0) > 0 || (getFreeListing?.length || 0) > 0

    if (!hasData) {
        return <p>No Data Available</p>
    }

    return (
        <Card className='shadow-md rounded-2xl bg-white p-4 gap-4 shadow-none'>
            {/* Fixed Listing */}
            {getFixedListing?.length > 0 &&
                getFixedListing.map((company, index) => (
                    <Card key={`fixed-${index}`} className='flex flex-col sm:flex-row gap-4 p-4 mb-4 w-full'>
                        <CardMedia
                            component='img'
                            image={company?.vendorCoverImage?.url || ''}
                            alt={company.companyName || 'Company Image'}
                            className='w-full sm:w-44 h-48 sm:h-auto object-contain rounded shadow-sm'
                        />
                        <CardContent className='flex-1 p-0 flex flex-col justify-between'>
                            <Grid container direction='column' spacing={1}>
                                <Grid item>
                                    <Typography variant='h6' className='font-bold'>
                                        BusinessId: {company.vendorId}
                                    </Typography>
                                </Grid>
                                <Grid item>
                                    <Typography variant='h6' className='font-bold'>
                                        Position: {company.position}
                                    </Typography>
                                </Grid>
                                <Grid item>
                                    <Typography variant='h6' className='font-bold'>
                                        Company Name: {company.companyName}
                                    </Typography>
                                </Grid>
                                <Grid item>
                                    <Grid container alignItems='center' spacing={1}>
                                        <Grid item>
                                            <Chip label='★' className='bg-green-600 text-white font-semibold' size='small' />
                                        </Grid>
                                        <Grid item>
                                            <Typography variant='body2' className='text-gray-500'>
                                                Ratings
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </Grid>
                                <Grid item>
                                    <a
                                        href={`https://www.google.com/maps?q=${company?.vendorGoogleLocation?.latitude},${company?.vendorGoogleLocation?.longitude}`}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                    >
                                        <Typography variant='body2' className='text-gray-600'>
                                            <LocationOnIcon fontSize='small' /> {company.location} • {company.distance} km •{' '}
                                            {company?.vendorLocationInfo?.address} • {company?.vendorEstablishYear} Years in Business
                                        </Typography>
                                    </a>
                                </Grid>
                                <Grid item>
                                    <Grid container spacing={1}>
                                        {company?.vendorKeywords?.map((tag, i) => (
                                            <Grid item key={i}>
                                                <Chip label={tag} size='small' variant='outlined' />
                                            </Grid>
                                        ))}
                                    </Grid>
                                </Grid>
                            </Grid>

                            <Grid container spacing={1} className='mt-4'>
                                <Grid item xs={12} sm>
                                    <Button fullWidth variant='contained' color='success' className='normal-case'>
                                        {company?.vendorPhoneNo}
                                    </Button>
                                </Grid>
                                <Grid item>
                                    <Button variant='contained' color='success' startIcon={<WhatsAppIcon />} className='normal-case'>
                                        {company?.vendorPhoneNo}
                                    </Button>
                                </Grid>
                                <Grid item>
                                    <Button variant='contained' color='primary' className='normal-case'>
                                        Get Best Price
                                    </Button>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>
                ))}

            {/* Paid Listing */}
            {getPaidListing?.length > 0 &&
                getPaidListing.map((company, index) => {
                    const vendor = company?.basicDetails?.vendor
                    return (
                        <Card key={`paid-${index}`} className='flex flex-col sm:flex-row gap-4 p-4 mb-4 w-full'>
                            <CardMedia
                                component='img'
                                image={vendor?.coverImage?.url || ''}
                                alt={vendor?.companyInfo?.companyName || 'Company Image'}
                                className='w-full sm:w-44 h-48 sm:h-auto object-contain rounded shadow-sm'
                            />
                            <CardContent className='flex-1 p-0 flex flex-col justify-between'>
                                <Grid container direction='column' spacing={1}>
                                    <Grid item>
                                        <Typography variant='h6' className='font-bold'>
                                            Company Name: {vendor?.companyInfo?.companyName}
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography variant='h6' className='font-bold'>
                                            Company CEO: {vendor?.companyInfo?.companyCeo}
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography variant='h6' className='font-bold'>
                                            Company Id: {company.basicDetails.vendorId}
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography variant='h6' className='font-bold'>
                                            Order: {company?.basicDetails?.order}
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Grid container alignItems='center' spacing={1}>
                                            <Grid item>
                                                <Chip label='★' className='bg-green-600 text-white font-semibold' size='small' />
                                            </Grid>
                                            <Grid item>
                                                <Typography variant='body2' className='text-gray-500'>
                                                    Ratings
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                    <Grid item>
                                        {vendor?.googleLocation?.latitude && vendor?.googleLocation?.longitude && (
                                            <a
                                                href={`https://www.google.com/maps?q=${vendor.googleLocation.latitude},${vendor.googleLocation.longitude}`}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                <Typography variant='body2' className='text-gray-600'>
                                                    <LocationOnIcon fontSize='small' /> {vendor?.locationInfo?.address} • {vendor?.distance} km
                                                </Typography>
                                            </a>
                                        )}
                                    </Grid>
                                    <Grid item>
                                        <Grid container spacing={1}>
                                            {vendor?.keywords?.map((tag, i) => (
                                                <Grid item key={i}>
                                                    <Chip label={tag} size='small' variant='outlined' />
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Grid>
                                </Grid>

                                <Grid container spacing={1} className='mt-4'>
                                    <Grid item xs={12} sm>
                                        <Button fullWidth variant='contained' color='success' className='normal-case'>
                                            {vendor?.contactInfo?.phoneNo}
                                        </Button>
                                    </Grid>
                                    <Grid item>
                                        <Button variant='contained' color='success' startIcon={<WhatsAppIcon />} className='normal-case'>
                                            {vendor?.contactInfo?.phoneNo}
                                        </Button>
                                    </Grid>
                                    <Grid item>
                                        <Button variant='contained' color='primary' className='normal-case'>
                                            Get Best Price
                                        </Button>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    )
                })}

            {/* Free Listing */}
            {getFreeListing?.length > 0 &&
                getFreeListing.map((company, index) => {
                    return (
                        <Card key={`free-${index}`} className='flex flex-col sm:flex-row gap-4 p-4 mb-4 w-full'>
                            {/* Company Image */}
                            <CardMedia
                                component='img'
                                image={company?.coverImage?.url || ''}
                                alt={company?.companyInfo?.companyName || 'Company Image'}
                                className='w-full sm:w-44 h-48 sm:h-auto object-contain rounded shadow-sm'
                            />

                            {/* Content */}
                            <CardContent className='flex-1 p-0 flex flex-col justify-between'>
                                <Grid container direction='column' spacing={1}>
                                    <Grid item>
                                        <Typography variant='h6' className='font-bold text-lg sm:text-xl'>
                                            Company Name: {company?.companyInfo?.companyName}
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography variant='h6' className='font-bold text-lg sm:text-xl'>
                                            Company Id: {company?.vendorId}
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Typography variant='h6' className='font-bold text-base sm:text-lg'>
                                            CEO: {company?.companyInfo?.companyCeo}
                                        </Typography>
                                    </Grid>
                                    <Grid item>
                                        <Grid container alignItems='center' spacing={1}>
                                            <Grid item>
                                                <Chip label='★' className='bg-green-600 text-white font-semibold' size='small' />
                                            </Grid>
                                            <Grid item>
                                                <Typography variant='body2' className='text-gray-500'>
                                                    Ratings
                                                </Typography>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                    <Grid item>
                                        {company?.googleLocation?.latitude && company?.googleLocation?.longitude && (
                                            <a
                                                href={`https://www.google.com/maps?q=${company.googleLocation.latitude},${company.googleLocation.longitude}`}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                            >
                                                <Typography variant='body2' className='text-gray-600 break-words text-sm sm:text-base'>
                                                    <LocationOnIcon fontSize='small' /> {company.location} • {company.distance} km •{' '}
                                                    {company?.locationInfo?.address} • {company?.vendorEstablishYear} Years in Business
                                                </Typography>
                                            </a>
                                        )}
                                    </Grid>
                                    <Grid item>
                                        <Grid container spacing={1}>
                                            {company?.keywords?.map((tag, i) => (
                                                <Grid item key={i}>
                                                    <Chip label={tag} size='small' variant='outlined' />
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </Grid>
                                </Grid>

                                {/* Buttons */}
                                <Grid container spacing={1} className='mt-4'>
                                    <Grid item xs={12} sm>
                                        <Button fullWidth variant='contained' color='success' className='normal-case text-sm sm:text-base'>
                                            {company?.contactInfo?.phoneNo}
                                        </Button>
                                    </Grid>
                                    <Grid item xs={6} sm='auto'>
                                        <Button
                                            variant='contained'
                                            color='success'
                                            startIcon={<WhatsAppIcon />}
                                            className='normal-case w-full sm:w-auto text-sm sm:text-base'
                                        >
                                            {company?.contactInfo?.phoneNo}
                                        </Button>
                                    </Grid>
                                    <Grid item xs={6} sm='auto'>
                                        <Button
                                            variant='contained'
                                            color='primary'
                                            className='normal-case w-full sm:w-auto text-sm sm:text-base'
                                        >
                                            Get Best Price
                                        </Button>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    )
                })}
        </Card>
    )
}

// ------------------------------------------------------------------
// HomePage Component
// ------------------------------------------------------------------
export default function HomePage() {
    const router = useRouter()
    const searchParams = useSearchParams()

    const [searchTerm, setSearchTerm] = useState('')
    const [searchLocation, setSearchLocation] = useState('')

    const [businessSearchResults, setBusinessSearchResults] = useState([])
    const [locationSearchResults, setLocationSearchResults] = useState([])

    const [showBusinessDropdown, setShowBusinessDropdown] = useState(false)
    const [showLocationDropdown, setShowLocationDropdown] = useState(false)

    const [loading, setLoading] = useState(false)
    const [suggestionsEnabled, setSuggestionsEnabled] = useState(true)

    const [selectedBusiness, setSelectedBusiness] = useState(null)
    const [selectedLocation, setSelectedLocation] = useState(null)
    const [getFixedListing, setGetFixedListing] = useState([])
    const [getPaidListing, setGetPaidListing] = useState([])
    const [getFreeListing, setGetFreeListing] = useState([])

    const searchWrapperRef = useRef(null)
    const searchInputRef = useRef(null)
    const searchLocationRef = useRef(null)

    const extractLocationIds = loc => ({
        areaId: loc?._id ?? loc?.id ?? '',
        cityId: loc?.city ?? loc?.cityId ?? '',
        stateId: loc?.state ?? loc?.stateId ?? '',
        countryId: loc?.country ?? loc?.countryId ?? ''
    })

    const logSelection = useCallback(async (business, location) => {
        if (business && location) {
            const data = {
                Business: {
                    id: business._id,
                    name: business.name
                },
                Location: {
                    areaId: location.areaId,
                    cityId: location.cityId,
                    stateId: location.stateId,
                    countryId: location.countryId
                }
            }
            try {
                const result = await TestService.getAllFixedListing(data)
                console.log(result.data,"data");
                
                setGetFixedListing(result?.data?.fixedData || [])
                setGetPaidListing(result?.data?.paidData || [])
                setGetFreeListing(result?.data?.freeData || [])
            } catch (error) {
                console.error('Failed to fetch fixed listings:', error)
                setGetFixedListing([])
            }
        } else {
            setGetFixedListing([]) // Clear listings if selection is incomplete
        }
    }, [])

    // Effect to read URL params on initial load and set state
    useEffect(() => {
        const businessId = searchParams.get('businessId')
        const businessName = searchParams.get('businessName')
        const areaId = searchParams.get('areaId')
        const cityId = searchParams.get('cityId')
        const stateId = searchParams.get('stateId')
        const countryId = searchParams.get('countryId')
        const locationName = searchParams.get('locationName')

        let initialBusiness = null
        if (businessId && businessName) {
            initialBusiness = { _id: businessId, name: businessName }
            setSearchTerm(businessName)
            setSelectedBusiness(initialBusiness)
        }

        let initialLocation = null
        if (areaId || cityId || stateId || countryId) {
            initialLocation = { areaId, cityId, stateId, countryId }
            setSearchLocation(locationName || '') // Use locationName from URL if available
            setSelectedLocation(initialLocation)
        }

        // Trigger search if both business and location are present in URL
        if (initialBusiness && initialLocation) {
            logSelection(initialBusiness, initialLocation)
        }
    }, [searchParams, logSelection])

    // Update URL query parameters when selectedBusiness or selectedLocation changes
    useEffect(() => {
        const currentParams = new URLSearchParams(searchParams.toString())

        if (selectedBusiness) {
            currentParams.set('businessId', selectedBusiness._id)
            currentParams.set('businessName', selectedBusiness.name)
        } else {
            currentParams.delete('businessId')
            currentParams.delete('businessName')
        }

        if (selectedLocation) {
            currentParams.set('areaId', selectedLocation.areaId)
            currentParams.set('cityId', selectedLocation.cityId)
            currentParams.set('stateId', selectedLocation.stateId)
            currentParams.set('countryId', selectedLocation.countryId)
            // Also store the display name of the location
            const locationDisplayName =
                searchLocation || selectedLocation.name || selectedLocation.city || selectedLocation.locationName || ''
            currentParams.set('locationName', locationDisplayName)
        } else {
            currentParams.delete('areaId')
            currentParams.delete('cityId')
            currentParams.delete('stateId')
            currentParams.delete('countryId')
            currentParams.delete('locationName')
        }

        // Update the URL without a full page reload
        router.push(`?${currentParams.toString()}`, undefined, { shallow: true })
    }, [selectedBusiness, selectedLocation, searchLocation, router, searchParams])

    const performSearch = useCallback(
        async (search, type) => {
            if (!suggestionsEnabled) return
            if (!search.trim()) {
                if (type === 'location') {
                    setLocationSearchResults([])
                    setShowLocationDropdown(false)
                } else {
                    setBusinessSearchResults([])
                    setShowBusinessDropdown(false)
                }
                return
            }

            try {
                if (type === 'location') {
                    const locationResult = await Location.getAllAreas(search)
                    const locationData = Array.isArray(locationResult?.data) ? locationResult.data : []
                    setLocationSearchResults(locationData)
                    setShowLocationDropdown(locationData.length > 0)
                } else {
                    const result = await TestService.getTest(search)
                    const data = Array.isArray(result?.data) ? result.data : []
                    setBusinessSearchResults(data)
                    setShowBusinessDropdown(data.length > 0)
                }
            } catch (err) {
                console.error('Search failed', err)
                if (type === 'location') {
                    setLocationSearchResults([])
                    setShowLocationDropdown(false)
                } else {
                    setBusinessSearchResults([])
                    setShowBusinessDropdown(false)
                }
            }
        },
        [suggestionsEnabled]
    )

    const debouncedBusinessSearch = useCallback(
        debounce(value => performSearch(value, 'business'), 500),
        [performSearch]
    )

    const debouncedLocationSearch = useCallback(
        debounce(value => performSearch(value, 'location'), 500),
        [performSearch]
    )

    // ----------------------------------------------------------------
    // Input change handlers
    // ----------------------------------------------------------------
    const handleSearchChange = event => {
        const value = event.target.value
        setSearchTerm(value)
        setSelectedBusiness(null) // Clear selected business if user types again
        if (!suggestionsEnabled) setSuggestionsEnabled(true)
        debouncedBusinessSearch(value)
    }

    const handleLocationChange = event => {
        const value = event.target.value
        setSearchLocation(value)
        setSelectedLocation(null) // Clear selected location if user types again
        if (!suggestionsEnabled) setSuggestionsEnabled(true)
        debouncedLocationSearch(value)
    }

    const handleClearBusinessSearch = () => {
        setSearchTerm('')
        setBusinessSearchResults([])
        setShowBusinessDropdown(false)
        setSuggestionsEnabled(true)
        setSelectedBusiness(null)
        debouncedBusinessSearch.clear?.()
        searchInputRef.current?.focus()
    }

    const handleClearLocationSearch = () => {
        setSearchLocation('')
        setLocationSearchResults([])
        setShowLocationDropdown(false)
        setSuggestionsEnabled(true)
        setSelectedLocation(null)
        debouncedLocationSearch.clear?.()
        searchLocationRef.current?.focus()
    }
    const handleBusinessSelect = useCallback(
        item => {
            const label = item?.name ?? ''
            setSearchTerm(label)
            setShowBusinessDropdown(false)
            setBusinessSearchResults([])
            setSelectedBusiness(item)
            debouncedBusinessSearch.clear?.()
            // Trigger logSelection if a location is already selected
            if (selectedLocation) {
                logSelection(item, selectedLocation)
            }
        },
        [debouncedBusinessSearch, selectedLocation, logSelection]
    )

    const handleLocationSelect = useCallback(
        item => {
            const label = item?.name ?? item?.city ?? item?.locationName ?? ''
            setSearchLocation(label)
            setShowLocationDropdown(false)
            setLocationSearchResults([])

            const normalized = extractLocationIds(item)
            setSelectedLocation(normalized)
            debouncedLocationSearch.clear?.()
            // Trigger logSelection if a business is already selected
            if (selectedBusiness) {
                logSelection(selectedBusiness, normalized)
            }
        },
        [debouncedLocationSearch, selectedBusiness, logSelection]
    )

    return (
        <Grid container direction='column' spacing={4} className='p-6 bg-gray-50 min-h-screen'>
            {/* Search Section */}
            <Grid >
                <Grid
                    container
                    spacing={2}
                    sx={{
                        // maxWidth: 'lg',
                        mx: 'auto',
                        // px: { xs: 2, sm: 3, md: 4 }  // Responsive padding
                    }}
                    ref={searchWrapperRef}
                >
                    {/* Location Search Input */}
                    <Grid size={{ xs: 12, md: 6 }} sx={{ position: 'relative' }}>
                        <TextField
                            fullWidth
                            size="small"
                            value={searchLocation}
                            onChange={handleLocationChange}
                            inputRef={searchLocationRef}
                            placeholder="Enter Location"
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        {loading && <CircularProgress size={18} />}
                                        {searchLocation && (
                                            <IconButton onClick={handleClearLocationSearch} size="small">
                                                <CloseIcon className="text-gray-500" fontSize="small" />
                                            </IconButton>
                                        )}
                                        <IconButton onClick={() => performSearch(searchLocation, 'location')} size="small">
                                            <SearchIcon className="text-orange-500" fontSize="small" />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            className="bg-white rounded-lg"
                            sx={{
                                fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' } // Adjust font size for devices
                            }}
                        />

                        {showLocationDropdown && locationSearchResults.length > 0 && (
                            <Paper
                                sx={{
                                    position: 'absolute',
                                    zIndex: 999,
                                    width: '100%',
                                    maxHeight: 200,
                                    overflowY: 'auto',
                                    mt: '4px'
                                }}
                                elevation={3}
                            >
                                {locationSearchResults.map((item, index) => (
                                    <Box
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
                                        onClick={() => handleLocationSelect(item)}
                                    >
                                        <Typography variant="body2">
                                            {item?.name ?? item?.city ?? item?.locationName ?? '—'}
                                        </Typography>
                                    </Box>
                                ))}
                            </Paper>
                        )}
                    </Grid>

                    {/* Business/Service Search Input */}
                    <Grid size={{ xs: 12, md: 6 }} sx={{ position: 'relative' }}>
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search for Business / Service"
                            value={searchTerm}
                            onChange={handleSearchChange}
                            inputRef={searchInputRef}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        {loading && <CircularProgress size={18} />}
                                        {searchTerm && (
                                            <IconButton onClick={handleClearBusinessSearch} size="small">
                                                <CloseIcon className="text-gray-500" fontSize="small" />
                                            </IconButton>
                                        )}
                                        <IconButton onClick={() => performSearch(searchTerm, 'business')} size="small">
                                            <SearchIcon className="text-orange-500" fontSize="small" />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            className="bg-white rounded-lg"
                            sx={{
                                fontSize: { xs: '0.85rem', sm: '0.9rem', md: '1rem' }
                            }}
                        />

                        {showBusinessDropdown && businessSearchResults.length > 0 && (
                            <Paper
                                sx={{
                                    position: 'absolute',
                                    zIndex: 999,
                                    width: '100%',
                                    maxHeight: 200,
                                    overflowY: 'auto',
                                    mt: '4px'
                                }}
                                elevation={3}
                            >
                                {businessSearchResults.map((item, index) => (
                                    <Box
                                        key={index}
                                        p={1.5}
                                        sx={{
                                            cursor: 'pointer',
                                            '&:hover': { backgroundColor: '#f0f0f0' },
                                            display: 'flex',
                                            borderBottom: '1px solid #e0e0e0', // FIXED
                                            flexDirection: { xs: 'column', sm: 'row' }, // Stack on mobile
                                            py:2,
                                            justifyContent: 'space-between',
                                            gap: 2,
                                            alignItems: { xs: 'flex-start', sm: 'center' }
                                        }}

                                        onClick={() => handleBusinessSelect(item)}
                                    >
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                width: { xs: '100%', sm: '30%' },
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap'
                                            }}
                                        >
                                            Name: {item?.name ?? '—'}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                width: { xs: '100%', sm: '30%' },
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap'
                                            }}
                                        >
                                            Category: {item?.category?.name ?? '—'}
                                        </Typography>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                width: { xs: '100%', sm: '40%' },
                                                overflow: 'hidden',
                                                textOverflow: 'ellipsis',
                                                whiteSpace: 'nowrap'
                                            }}
                                        >
                                            Sub Category: {item?.subcategory?.name ?? 'N/A'}
                                        </Typography>
                                    </Box>
                                ))}
                            </Paper>
                        )}
                    </Grid>
                </Grid>
            </Grid>


            {/* Filters Section */}
            <Grid container className='w-full'>
                <Grid item xs={12}>
                    <Grid container spacing={1} wrap='wrap' className='flex flex-wrap gap-2 sm:gap-3 md:gap-4'>
                        {[
                            'Sort by',
                            'Top Rated',
                            'Quick Response',
                            'JD Verified',
                            'Ratings',
                            'Deals',
                            'JD Trust',
                            'All Filters'
                        ].map((filter, i) => (
                            <Grid item key={i}>
                                <Button
                                    variant='outlined'
                                    className='
              normal-case
              text-xs sm:text-sm md:text-base
              px-3 sm:px-4 md:px-5 
              py-1 sm:py-1.5 md:py-2
              min-w-[90px] sm:min-w-[100px] md:min-w-[120px]
            '
                                >
                                    {filter}
                                </Button>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>

            {/* Company Cards Section */}
            <Grid size={12}>
                <Grid container spacing={3}>
                    {/* {getFixedListing?.map((company, index) => ( */}
                    <Grid size={12}>
                        <CompanyCard
                            getFixedListing={getFixedListing}
                            getPaidListing={getPaidListing}
                            getFreeListing={getFreeListing}
                        />
                    </Grid>
                    {/* ))} */}
                </Grid>
            </Grid>
        </Grid>
    )
}
