'use client'
import React, { useCallback, useState, useRef, useEffect } from 'react'
import { TextField, Paper, Box, Typography, Button, Chip, CircularProgress, IconButton, Card, CardContent, CardMedia } from '@mui/material'
import { debounce } from '@mui/material/utils'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import CloseIcon from '@mui/icons-material/Close'
import Script from 'next/script'
import TestService from '@/services/premium-listing/test.service'
import { Grid } from '@mui/system'
import { useRouter, useSearchParams } from "next/navigation";


/** ----------------- CompanyCard ----------------- */
const CompanyCard = ({ getFixedListing, getPaidListing, getFreeListing }) => {
    const hasData =
        (getFixedListing?.length || 0) > 0 ||
        (getPaidListing?.length || 0) > 0 ||
        (getFreeListing?.length || 0) > 0

    if (!hasData) return <p>No Data Available</p>

    return (
        <Card className='shadow-md rounded-2xl bg-white p-4 gap-4'>
            {/* Fixed Listing */}
            {getFixedListing?.map((company, i) => (
                <Card key={`fixed-${i}`} className='flex flex-col sm:flex-row gap-4 p-4 mb-4 w-full'>
                    <CardMedia
                        component='img'
                        image={company?.vendorCoverImage?.url || ''}
                        alt={company.companyName || 'Company Image'}
                        className='w-full sm:w-44 h-48 sm:h-auto object-contain rounded shadow-sm'
                    />
                    <CardContent className='flex-1 p-0 flex flex-col justify-between'>
                        <Typography variant='h6' className='font-bold'>BusinessId: {company.vendorId}</Typography>
                        <Typography variant='h6' className='font-bold'>Position: {company.position}</Typography>
                        <Typography variant='h6' className='font-bold'>Company Name: {company.companyName}</Typography>
                        <Box className='flex items-center gap-1'>
                            <Chip label='★' className='bg-green-600 text-white font-semibold' size='small' />
                            <Typography variant='body2' className='text-gray-500'>Ratings</Typography>
                        </Box>
                        {company?.vendorGoogleLocation?.latitude && company?.vendorGoogleLocation?.longitude && (
                            <a
                                href={`https://www.google.com/maps?q=${company.vendorGoogleLocation.latitude},${company.vendorGoogleLocation.longitude}`}
                                target='_blank'
                                rel='noopener noreferrer'
                            >
                                <Typography variant='body2' className='text-gray-600'>
                                    <LocationOnIcon fontSize='small' /> {company.location} • {company.distance} km • {company?.vendorLocationInfo?.address} • {company?.vendorEstablishYear} Years in Business
                                </Typography>
                            </a>
                        )}
                        <Box className='flex flex-wrap gap-1 mt-2'>
                            {company?.vendorKeywords?.map((tag, i) => (
                                <Chip key={i} label={tag} size='small' variant='outlined' />
                            ))}
                        </Box>
                        <Box className='flex flex-wrap gap-2 mt-4'>
                            <Button fullWidth variant='contained' color='success'>{company?.vendorPhoneNo}</Button>
                            <Button variant='contained' color='success' startIcon={<WhatsAppIcon />}>{company?.vendorPhoneNo}</Button>
                            <Button variant='contained' color='primary'>Get Best Price</Button>
                        </Box>
                    </CardContent>
                </Card>
            ))}

            {/* Paid Listing */}
            {getPaidListing?.map((company, i) => {
                const vendor = company?.basicDetails?.vendor
                return (
                    <Card key={`paid-${i}`} className='flex flex-col sm:flex-row gap-4 p-4 mb-4 w-full'>
                        <CardMedia
                            component='img'
                            image={vendor?.coverImage?.url || ''}
                            alt={vendor?.companyInfo?.companyName || 'Company Image'}
                            className='w-full sm:w-44 h-48 sm:h-auto object-contain rounded shadow-sm'
                        />
                        <CardContent className='flex-1 p-0 flex flex-col justify-between'>
                            <Typography variant='h6' className='font-bold'>Company Name: {vendor?.companyInfo?.companyName}</Typography>
                            <Typography variant='h6' className='font-bold'>CEO: {vendor?.companyInfo?.companyCeo}</Typography>
                            <Typography variant='h6' className='font-bold'>Company Id: {company.basicDetails.vendorId}</Typography>
                            <Typography variant='h6' className='font-bold'>Order: {company?.basicDetails?.order}</Typography>
                            <Box className='flex items-center gap-1'>
                                <Chip label='★' className='bg-green-600 text-white font-semibold' size='small' />
                                <Typography variant='body2' className='text-gray-500'>Ratings</Typography>
                            </Box>
                            {vendor?.googleLocation?.latitude && vendor?.googleLocation?.longitude && (
                                <a
                                    href={`https://www.google.com/maps?q=${vendor.googleLocation.latitude},${vendor.googleLocation.longitude}`}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                >
                                    <Typography variant='body2' className='text-gray-600'>{vendor?.locationInfo?.address} • {vendor?.distance} km</Typography>
                                </a>
                            )}
                            <Box className='flex flex-wrap gap-1 mt-2'>
                                {vendor?.keywords?.map((tag, i) => <Chip key={i} label={tag} size='small' variant='outlined' />)}
                            </Box>
                            <Box className='flex flex-wrap gap-2 mt-4'>
                                <Button fullWidth variant='contained' color='success'>{vendor?.contactInfo?.phoneNo}</Button>
                                <Button variant='contained' color='success' startIcon={<WhatsAppIcon />}>{vendor?.contactInfo?.phoneNo}</Button>
                                <Button variant='contained' color='primary'>Get Best Price</Button>
                            </Box>
                        </CardContent>
                    </Card>
                )
            })}

            {/* Free Listing */}
            {getFreeListing?.map((company, i) => (
                <Card key={`free-${i}`} className='flex flex-col sm:flex-row gap-4 p-4 mb-4 w-full'>
                    <CardMedia
                        component='img'
                        image={company?.coverImage?.url || ''}
                        alt={company?.companyInfo?.companyName || 'Company Image'}
                        className='w-full sm:w-44 h-48 sm:h-auto object-contain rounded shadow-sm'
                    />
                    <CardContent className='flex-1 p-0 flex flex-col justify-between'>
                        <Typography variant='h6' className='font-bold'>{company?.companyInfo?.companyName}</Typography>
                        <Typography variant='body1'>Company Id: {company?.vendorId}</Typography>
                        <Typography variant='body2'>CEO: {company?.companyInfo?.companyCeo}</Typography>
                        <Box className='flex items-center gap-1 mt-2'>
                            <Chip label='★' className='bg-green-600 text-white font-semibold' size='small' />
                            <Typography variant='body2' className='text-gray-500'>Ratings</Typography>
                        </Box>
                        {company?.googleLocation?.latitude && company?.googleLocation?.longitude && (
                            <a
                                href={`https://www.google.com/maps?q=${company.googleLocation.latitude},${company.googleLocation.longitude}`}
                                target='_blank'
                                rel='noopener noreferrer'
                            >
                                <Typography variant='body2' className='text-gray-600 break-words text-sm sm:text-base'>
                                    <LocationOnIcon fontSize='small' /> {company.location} • {company.distance} km • {company?.locationInfo?.address} • {company?.vendorEstablishYear} Years
                                </Typography>
                            </a>
                        )}
                        <Box className='flex flex-wrap gap-1 mt-2'>
                            {company?.keywords?.map((tag, i) => <Chip key={i} label={tag} size='small' variant='outlined' />)}
                        </Box>
                        <Box className='flex flex-wrap gap-2 mt-4'>
                            <Button fullWidth variant='contained' color='success'>{company?.contactInfo?.phoneNo}</Button>
                            <Button variant='contained' color='success' startIcon={<WhatsAppIcon />}>{company?.contactInfo?.phoneNo}</Button>
                            <Button variant='contained' color='primary'>Get Best Price</Button>
                        </Box>
                    </CardContent>
                </Card>
            ))}
        </Card>
    )
}


const LocationAndBusinessSearch = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    const initialAddress = searchParams.get("address") ? decodeURIComponent(searchParams.get("address")) : "";
    const initialLat = searchParams.get("lat") ? parseFloat(searchParams.get("lat")) : "";
    const initialLng = searchParams.get("lng") ? parseFloat(searchParams.get("lng")) : "";

    const [formData, setFormData] = useState({
        locution: initialAddress,
        latitude: initialLat,
        langitude: initialLng,
        businessId: null,
        keywords: "",
    });
    const [searchLocation, setSearchLocation] = useState(initialAddress);








    const mapRef = useRef(null)
    const markerRef = useRef(null)
    const inputRef = useRef(null)
    const [isMapLoaded, setIsMapLoaded] = useState(true)
    const [locationSuggestions, setLocationSuggestions] = useState([])
    const [showLocationDropdown, setShowLocationDropdown] = useState(false)
    const [searchBusiness, setSearchBusiness] = useState('')
    const [businessSuggestions, setBusinessSuggestions] = useState([])
    const [showBusinessDropdown, setShowBusinessDropdown] = useState(false)
    const [loading, setLoading] = useState(false)





    const performLocationSearch = useCallback(
        debounce((value) => {
            if (!value || !window.google) return
            const service = new window.google.maps.places.AutocompleteService()
            service.getPlacePredictions({ input: value, types: ['(regions)'] }, (predictions, status) => {
                if (status === window.google.maps.places.PlacesServiceStatus.OK) {
                    setLocationSuggestions(predictions)
                    setShowLocationDropdown(predictions.length > 0)
                } else {
                    setLocationSuggestions([])
                    setShowLocationDropdown(false)
                }
            })
        }, 400),
        []
    )

    const handleLocationChange = (e) => {
        const val = e.target.value
        setSearchLocation(val)
        performLocationSearch(val)
    }

    const handleLocationSelect = async (item) => {
        setSearchLocation(item.description);
        setFormData((prev) => ({ ...prev, locution: item.description }));
        setShowLocationDropdown(false);

        if (window.google) {
            const geocoder = new window.google.maps.Geocoder();
            const { results } = await geocoder.geocode({ address: item.description });
            if (results?.[0]?.geometry?.location) {
                const lat = results[0].geometry.location.lat();
                const lng = results[0].geometry.location.lng();

                if (markerRef.current) markerRef.current.setPosition({ lat, lng });
                if (mapRef.current)
                    new window.google.maps.Map(mapRef.current, { center: { lat, lng }, zoom: 12 });

                // ✅ update formData
                const newData = {
                    ...formData,
                    locution: item.description,
                    latitude: lat,
                    langitude: lng,
                };
                setFormData(newData);

                // ✅ update query params in URL
                const params = new URLSearchParams(window.location.search);
                params.set("lat", lat);
                params.set("lng", lng);
                params.set("address", encodeURIComponent(item.description));
                router.replace(`?${params.toString()}`);
            }
        }
    };



    const performBusinessSearch = useCallback(
        debounce(async (value) => {
            if (!value) return
            setLoading(true)
            try {
                const result = await TestService.getTest(value)
                const data = Array.isArray(result?.data) ? result.data : []
                setBusinessSuggestions(data)
                setShowBusinessDropdown(data.length > 0)
            } catch {
                setBusinessSuggestions([])
                setShowBusinessDropdown(false)
            } finally {
                setLoading(false)
            }
        }, 500),
        []
    )

    const handleBusinessChange = (e) => {
        const val = e.target.value

        setSearchBusiness(val)
        performBusinessSearch(val)
    }

    const handleBusinessSelect = (item) => {
        setSearchBusiness(item.name)
        setFormData(prev => ({ ...prev, keywords: item.name }))
        setShowBusinessDropdown(false)
    }


    useEffect(() => {
        if (!isMapLoaded || !window.google) return;

        const options = {
            componentRestrictions: { country: "in" }, // restrict autocomplete to India
            fields: ["geometry", "name", "formatted_address"],
           
        };

        // Only fallback if no query params exist
        if (!formData.latitude || !formData.langitude) {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(async (position) => {
                    const userLat = position.coords.latitude;
                    const userLng = position.coords.longitude;

                    const geocoder = new window.google.maps.Geocoder();
                    const { results } = await geocoder.geocode({
                        location: { lat: userLat, lng: userLng },
                    });

                    const userAddress = results?.[0]?.formatted_address || "";
                    const countryComponent = results?.[0]?.address_components.find(
                        (c) => c.types.includes("country")
                    );

                    // Only set if country is India
                    if (countryComponent?.short_name === "IN") {
                        setFormData({
                            locution: userAddress,
                            latitude: userLat,
                            langitude: userLng,
                            businessId: null,
                        });
                        setSearchLocation(userAddress);

                        // Update query params in URL
                        const params = new URLSearchParams();
                        params.set("lat", userLat);
                        params.set("lng", userLng);
                        params.set("address", encodeURIComponent(userAddress));
                        router.replace(`?${params.toString()}`);
                    }
                });
            }
        }
    }, [isMapLoaded]);

    



    useEffect(() => {
        const data = {
            userLat: formData.latitude,
            userLng: formData.langitude,
            keyword: formData.keywords,
        };

        const fetchData = async () => {
            if (!data.userLat || !data.userLng || !data.keyword) return;
            else {
                console.log(data, "ddddddddddddddddd");
                const result = await TestService.getAllFixedListing(data);
                console.log(result);
            }
        };

        fetchData(data);
    }, [formData.latitude, formData.langitude, formData.keywords]);






    return (
        <>
            <Script
                src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
                strategy="afterInteractive"
                onLoad={() => setIsMapLoaded(true)}
            />
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }} >
                    <TextField
                        fullWidth
                        value={searchBusiness}
                        onChange={handleBusinessChange}
                        placeholder="Search Business / Service"
                        InputProps={{
                            endAdornment: (
                                <>
                                    {loading && <CircularProgress size={18} />}
                                    <IconButton onClick={() => setSearchBusiness('')}><CloseIcon /></IconButton>
                                </>
                            )
                        }}
                    />
                    {showBusinessDropdown && (
                        <Paper>
                            {businessSuggestions.map((item, idx) => (
                                <Box key={idx} onClick={() => handleBusinessSelect(item)} className="p-2 hover:bg-gray-100 cursor-pointer">
                                    <Typography>{item.name}</Typography>
                                </Box>
                            ))}
                        </Paper>
                    )}
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                        fullWidth
                        inputRef={inputRef}
                        value={searchLocation}
                        onChange={handleLocationChange}
                        placeholder="Search Location"
                    />
                    {showLocationDropdown && (
                        <Paper>
                            {locationSuggestions.map((item, idx) => (
                                <Box key={idx} onClick={() => handleLocationSelect(item)} className="p-2 hover:bg-gray-100 cursor-pointer">
                                    <Typography>{item.description}</Typography>
                                </Box>
                            ))}
                        </Paper>
                    )}
                </Grid>
                {/* <Grid item xs={12}>
          <Box ref={mapRef} sx={{ width: '100%', height: 300, border: '1px solid #ccc' }} />
        </Grid> */}
            </Grid>
        </>
    )
}

export { CompanyCard }
export default LocationAndBusinessSearch
