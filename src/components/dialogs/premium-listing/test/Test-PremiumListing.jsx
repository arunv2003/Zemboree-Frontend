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

const CompanyCard = ({ company }) => (

    console.log(company, 'company in CompanyCard'),
    

    <Card className='shadow-md rounded-2xl bg-white p-4 flex flex-col sm:flex-row gap-4'>
        <CardMedia
            component='img'
            image={company?.vendorCoverImage?.url}
            alt={company.name}
            className='w-24 h-24 object-contain rounded'
        />
        
        {/* <CardContent className='flex-1 p-0 flex flex-col justify-between'>
            <Grid container direction='column' spacing={1}>
                <Grid>
                    <Typography variant='h6' className='font-bold'>
                        Position:  {company.position}
                    </Typography>
                </Grid>
                <Grid>
                    <Typography variant='h6' className='font-bold'>
                        Company Name :  {company.companyName}
                    </Typography>
                </Grid>
                <Grid>
                    <Grid container alignItems='center' spacing={1}>
                        <Grid>
                            <Chip
                                label={`★`}
                                className='bg-green-600 text-white font-semibold'
                                size='small'
                            />
                        </Grid>
                        <Grid>
                            <Typography variant='body2' className='text-gray-500'>
                                {" "} Ratings
                            </Typography>
                        </Grid>
                    </Grid>
                </Grid>
                <Grid>
                    <a href={`https://www.google.com/maps?q=${company.vendorGoogleLocation?.latitude},${company.vendorGoogleLocation?.longitude}`} target='_blank' rel='noopener noreferrer'>
                        <Typography variant='body2' className='text-gray-600'>
                            <LocationOnIcon fontSize='small' /> {company.location} • {company.distance} km •
                            {company?.vendorLocationInfo?.address}  {company?.vendorEstablishYear} Years in Business
                        </Typography>
                    </a>
                </Grid>
                <Grid>
                    <Grid container spacing={1}>
                        {company.vendorKeywords?.map((tag, i) => (
                            <Grid key={i}>
                                <Chip label={tag} size='small' variant='outlined' />
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>

            <Grid container spacing={1} className='mt-4'>
                <Grid xs={12} sm>
                    <Button fullWidth variant='contained' color='success' className='normal-case'>
                        {company?.vendorPhoneNo}
                    </Button>
                </Grid>
                <Grid>
                    <Button
                        variant='contained'
                        color='success'
                        startIcon={<WhatsAppIcon />}
                        className='normal-case'
                    >
                        {company?.vendorPhoneNo}
                    </Button>
                </Grid>
                <Grid>
                    <Button variant='contained' color='primary' className='normal-case'>
                        Get Best Price
                    </Button>
                </Grid>
            </Grid>
        </CardContent> */}
    </Card>
)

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

    const searchWrapperRef = useRef(null)
    const searchInputRef = useRef(null)
    const searchLocationRef = useRef(null)

    const extractLocationIds = (loc) => ({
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
                    name: business.name,
                },
                Location: {
                    areaId: location.areaId,
                    cityId: location.cityId,
                    stateId: location.stateId,
                    countryId: location.countryId
                }
            }
            try {
                setLoading(true)
                const result = await TestService.getAllFixedListing(data)
                 console.log(result, 'result in logSelection')

                setGetFixedListing(result?.data?.data || [])
            } catch (error) {
                console.error('Failed to fetch fixed listings:', error)
                setGetFixedListing([])
            } finally {
                setLoading(false)
            }
        } else {
            setGetFixedListing([]); // Clear listings if selection is incomplete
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
            setSearchLocation(locationName || ''); // Use locationName from URL if available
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
            const locationDisplayName = searchLocation || selectedLocation.name || selectedLocation.city || selectedLocation.locationName || '';
            currentParams.set('locationName', locationDisplayName);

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


    // ----------------------------------------------------------------
    // Core Search Function (Generalized)
    // ----------------------------------------------------------------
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
                setLoading(true)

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
            } finally {
                setLoading(false)
            }
        },
        [suggestionsEnabled]
    )

    const debouncedBusinessSearch = useCallback(
        debounce((value) => performSearch(value, 'business'), 500),
        [performSearch]
    )

    const debouncedLocationSearch = useCallback(
        debounce((value) => performSearch(value, 'location'), 500),
        [performSearch]
    )

    // ----------------------------------------------------------------
    // Input change handlers
    // ----------------------------------------------------------------
    const handleSearchChange = (event) => {
        const value = event.target.value
        setSearchTerm(value)
        setSelectedBusiness(null) // Clear selected business if user types again
        if (!suggestionsEnabled) setSuggestionsEnabled(true)
        debouncedBusinessSearch(value)
    }

    const handleLocationChange = (event) => {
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

    // ----------------------------------------------------------------
    // Item selection handlers
    // ----------------------------------------------------------------
    const handleBusinessSelect = useCallback(
        (item) => {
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
        (item) => {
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
            <Grid>
                <Grid container spacing={2} sx={{ maxWidth: 'lg', mx: 'auto' }} ref={searchWrapperRef}>
                    {/* Location Search Input */}
                    <Grid size={{ xs: 12, md: 4 }} sx={{ position: 'relative' }}>
                        <TextField
                            fullWidth
                            size='small'
                            value={searchLocation}
                            onChange={handleLocationChange}
                            inputRef={searchLocationRef}
                            placeholder='Enter Location'
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position='end'>
                                        {loading && <CircularProgress size={18} />}
                                        {searchLocation && (
                                            <IconButton onClick={handleClearLocationSearch} size='small'>
                                                <CloseIcon className='text-gray-500' fontSize='small' />
                                            </IconButton>
                                        )}
                                        <IconButton
                                            onClick={() => performSearch(searchLocation, 'location')}
                                            size='small'
                                        >
                                            <SearchIcon className='text-orange-500' fontSize='small' />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            className='bg-white rounded-lg'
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
                                        <Typography variant='body2'>
                                            {item?.name ?? item?.city ?? item?.locationName ?? '—'}
                                        </Typography>
                                    </Box>
                                ))}
                            </Paper>
                        )}
                    </Grid>

                    {/* Business/Service Search Input */}
                    <Grid size={{ xs: 12, md: 8 }} sx={{ position: 'relative' }}>
                        <TextField
                            fullWidth
                            size='small'
                            placeholder='Search for Business / Service'
                            value={searchTerm}
                            onChange={handleSearchChange}
                            inputRef={searchInputRef}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position='end'>
                                        {loading && <CircularProgress size={18} />}
                                        {searchTerm && (
                                            <IconButton onClick={handleClearBusinessSearch} size='small'>
                                                <CloseIcon className='text-gray-500' fontSize='small' />
                                            </IconButton>
                                        )}
                                        <IconButton
                                            onClick={() => performSearch(searchTerm, 'business')}
                                            size='small'
                                        >
                                            <SearchIcon className='text-orange-500' fontSize='small' />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            className='bg-white rounded-lg'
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
                                            justifyContent: 'space-between',
                                            gap: 2,
                                            alignItems: 'center'
                                        }}
                                        onClick={() => handleBusinessSelect(item)}
                                    >
                                        <Typography
                                            variant='body2'
                                            sx={{ width: '30%', overflow: 'hidden', textOverflow: 'ellipsis' }}
                                        >
                                            Name: {item?.name ?? '—'}
                                        </Typography>
                                        <Typography
                                            variant='body2'
                                            sx={{ width: '30%', overflow: 'hidden', textOverflow: 'ellipsis' }}
                                        >
                                            Category: {item?.category?.name ?? '—'}
                                        </Typography>
                                        <Typography
                                            variant='body2'
                                            sx={{ width: '40%', overflow: 'hidden', textOverflow: 'ellipsis' }}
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
            <Grid>
                <Grid container spacing={2} wrap='wrap'>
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
                        <Grid key={i}>
                            <Button variant='outlined' className='normal-case'>
                                {filter}
                            </Button>
                        </Grid>
                    ))}
                </Grid>
            </Grid>

            {/* Company Cards Section */}
            <Grid size={12}>
                <Grid container spacing={3}>
                    {getFixedListing?.map((company, index) => (
                        <Grid key={index} size={12}>
                            <CompanyCard company={company} />
                        </Grid>
                    ))}
                </Grid>
            </Grid>
        </Grid>
    )
}
