'use client'

import React, { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import {
    Box,
    Button,
    TextField,
    Paper,
    Stack
} from '@mui/material'
import { useTempleContext } from '@/contexts/TempleFormContext'

const GoogleMapLocation = ({ nextHandle }) => {
    const {
        handleGoogleMapChange,
        googleMapData,
        googleMapErrors,
        validateGoogleMap,
        handleChange
    } = useTempleContext()

    const mapRef = useRef(null)
    const markerRef = useRef(null)
    const autocompleteRef = useRef(null)
    const inputRef = useRef(null)
    const [isMapLoaded, setIsMapLoaded] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!validateGoogleMap()) return
        nextHandle()
    }

    const generateGoogleMapsUrl = (lat, lng) => `https://www.google.com/maps?q=${lat},${lng}`

    const updateLocation = (latitude, longitude) => {
        handleGoogleMapChange('latitude')({ target: { value: latitude } })
        handleGoogleMapChange('longitude')({ target: { value: longitude } })
        const googleMapsUrl = generateGoogleMapsUrl(latitude, longitude)
        handleChange('google_map_url')({ target: { value: googleMapsUrl } })

        const newPosition = new window.google.maps.LatLng(latitude, longitude)
        if (markerRef.current) {
            markerRef.current.setPosition(newPosition)
            markerRef.current.getMap().panTo(newPosition)
        }
    }

    const handleUseCurrentLocation = () => {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude.toFixed(6)
            const lng = position.coords.longitude.toFixed(6)
            updateLocation(lat, lng)
        })
    }

    useEffect(() => {
        if (window.google) setIsMapLoaded(true)
    }, [])

    useEffect(() => {
        if (!isMapLoaded || typeof window.google === 'undefined') return

        const center = {
            lat: parseFloat(googleMapData.latitude) || 40.7128,
            lng: parseFloat(googleMapData.longitude) || -74.006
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
            const lat = pos.lat().toFixed(6)
            const lng = pos.lng().toFixed(6)
            updateLocation(lat, lng)
        })

        markerRef.current = marker

        // Initialize Places Autocomplete
        if (inputRef.current) {
            autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current)
            autocompleteRef.current.setFields(['geometry'])
            autocompleteRef.current.addListener('place_changed', () => {
                const place = autocompleteRef.current.getPlace()
                if (place.geometry) {
                    const lat = place.geometry.location.lat().toFixed(6)
                    const lng = place.geometry.location.lng().toFixed(6)
                    updateLocation(lat, lng)
                }
            })
        }
    }, [isMapLoaded])

    return (
        <>
            <Script
                src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
                strategy='afterInteractive'
                onLoad={() => setIsMapLoaded(true)}
            />

            <Paper elevation={2} sx={{ p: 3, mt: 2 }}>
                <Stack spacing={3} className='flex md:flex-row flex-col'>
                    {/* Google Map */}
                    <Box
                        ref={mapRef}
                        sx={{
                            height: 200,
                            width: '100%',
                            borderRadius: 2,
                            border: '1px solid #ccc',
                        }}
                    />

                    {/* Location Fields */}
                    <Stack spacing={2} width={{ xs: '100%', sm: '50%' }} className='md:ml-5'>
                        <TextField
                            inputRef={inputRef}
                            label='Search Location'
                            placeholder='Enter a place name or address'
                            fullWidth
                        />
                        <TextField
                            label='Latitude'
                            disabled
                            value={googleMapData.latitude}
                            error={!!googleMapErrors.latitude}
                            helperText={googleMapErrors.latitude}
                            fullWidth
                        />
                        <TextField
                            label='Longitude'
                            disabled
                            value={googleMapData.longitude}
                            error={!!googleMapErrors.longitude}
                            helperText={googleMapErrors.longitude}
                            fullWidth
                        />
                        <Button variant='contained' color='warning' onClick={handleUseCurrentLocation}>
                            Use Current Location
                        </Button>
                    </Stack>
                </Stack>
            </Paper>
        </>
    )
}

export default GoogleMapLocation
