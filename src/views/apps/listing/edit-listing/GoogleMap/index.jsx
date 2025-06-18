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

import { useUpdateListingFormContext } from '@/hooks/updateListingForm'

const GoogleMapLocation = ({ nextHandle }) => {
  const mapRef = useRef(null)
  const markerRef = useRef(null)
  const autocompleteRef = useRef(null)
  const inputRef = useRef(null)

  const [isMapLoaded, setIsMapLoaded] = useState(false)

  const {
    googleMapData,
    handleGoogleMapChange,
    googleMapErrors,
    validateGoogleMap
  } = useUpdateListingFormContext()

  const generateGoogleMapsUrl = (lat, lng) =>
    `https://www.google.com/maps?q=${lat},${lng}`

  const updateLocation = (lat, lng) => {
    const latitude = parseFloat(lat).toFixed(6)
    const longitude = parseFloat(lng).toFixed(6)

    handleGoogleMapChange({
      latitude,
      longitude,
      google_map_url: generateGoogleMapsUrl(latitude, longitude)
    })

    const newPosition = new window.google.maps.LatLng(latitude, longitude)
    if (markerRef.current) {
      markerRef.current.setPosition(newPosition)
      markerRef.current.getMap().panTo(newPosition)
    }
  }

  const handleUseCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude.toFixed(6)
      const lng = position.coords.longitude.toFixed(6)
      updateLocation(lat, lng)
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateGoogleMap()) return
    nextHandle?.(googleMapData)
  }

  useEffect(() => {
    if (window.google) setIsMapLoaded(true)
  }, [])

  useEffect(() => {
    console.log('Map Data Changed:', googleMapData)
  }, [googleMapData])


  useEffect(() => {
    if (!isMapLoaded || typeof window.google === 'undefined') return

    const center = {
      lat: parseFloat(googleMapData.latitude) || 20.5937,
      lng: parseFloat(googleMapData.longitude) || 78.9629
    }

    const map = new window.google.maps.Map(mapRef.current, {
      zoom: 5,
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

    if (inputRef.current) {
      autocompleteRef.current = new window.google.maps.places.Autocomplete(inputRef.current, {
        types: ['geocode']
      })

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

      <form onSubmit={handleSubmit}>
        <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
          <Stack spacing={2}>
            {/* Search Location */}
            <TextField
              inputRef={inputRef}
              label='Search Location'
              placeholder='Enter a place name or address'
              fullWidth
            />

            {/* Map */}
            <Box
              ref={mapRef}
              sx={{
                height: 300,
                width: '100%',
                borderRadius: 2,
                border: '1px solid #ccc'
              }}
            />

            {/* Latitude and Longitude */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label='Latitude'
                value={googleMapData.latitude || ''}
                disabled
                error={!!googleMapErrors.latitude}
                helperText={googleMapErrors.latitude}
                fullWidth
              />
              <TextField
                label='Longitude'
                value={googleMapData.longitude || ''}
                disabled
                error={!!googleMapErrors.longitude}
                helperText={googleMapErrors.longitude}
                fullWidth
              />
            </Stack>

            {/* Action Buttons */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant='outlined' onClick={handleUseCurrentLocation}>
                Use Current Location
              </Button>
              <Button variant='contained' type='submit'>
                Submit & Next
              </Button>
            </Stack>
          </Stack>
        </Paper>
      </form>
    </>
  )
}

export default GoogleMapLocation
