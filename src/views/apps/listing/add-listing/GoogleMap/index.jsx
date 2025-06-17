'use client'

import React, { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { Box, Button, Typography, TextField, Paper } from '@mui/material'
import { useAddListingFormContext } from '@/hooks/useAddListingForm'

const GoogleMapLocation = ({ nextHandle }) => {
  const {
    handleGoogleMapChange,
    googleMapData,
    googleMapErrors,
    validateGoogleMap
  } = useAddListingFormContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const isValid = validateGoogleMap()
    if (!isValid) return
    nextHandle()
  }

  const mapRef = useRef(null)
  const markerRef = useRef(null)
  const [isMapLoaded, setIsMapLoaded] = useState(false)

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
      const latitude = pos.lat().toFixed(6)
      const longitude = pos.lng().toFixed(6)

      handleGoogleMapChange('latitude')({ target: { value: latitude } })
      handleGoogleMapChange('longitude')({ target: { value: longitude } })
    })

    markerRef.current = marker
  }, [isMapLoaded])

  const handleUseCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(position => {
      const latitude = position.coords.latitude.toFixed(6)
      const longitude = position.coords.longitude.toFixed(6)

      handleGoogleMapChange('latitude')({ target: { value: latitude } })
      handleGoogleMapChange('longitude')({ target: { value: longitude } })

      const newPosition = new window.google.maps.LatLng(latitude, longitude)
      markerRef.current.setPosition(newPosition)
      markerRef.current.getMap().panTo(newPosition)
    })
  }

  return (
    <>
      <Script
        src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
        strategy='afterInteractive'
        onLoad={() => setIsMapLoaded(true)}
      />
      <Paper elevation={3} sx={{ p: 3, mt: 2 }} component="form" onSubmit={handleSubmit}>
        <Typography variant='h6' gutterBottom>
          Google Map
        </Typography>

        <Button variant='contained' color='warning' onClick={handleUseCurrentLocation}>
          Use Current Location
        </Button>

        <Box ref={mapRef} sx={{ height: 300, mt: 2, borderRadius: 1, overflow: 'hidden' }} />

        <Box display='flex' gap={2} mt={2}>
          <TextField
            label='Lat Coordinate'
            disabled
            value={googleMapData.latitude || ''}
            onChange={handleGoogleMapChange('latitude')}
            error={!!googleMapErrors.latitude}
            helperText={googleMapErrors.latitude}
            fullWidth
          />
          <TextField
            label='Lng Coordinate'
            disabled
            value={googleMapData.longitude || ''}
            onChange={handleGoogleMapChange('longitude')}
            error={!!googleMapErrors.longitude}
            helperText={googleMapErrors.longitude}
            fullWidth
          />
        </Box>

        <Box mt={3} display='flex' justifyContent='flex-end' gap={1}>
          <Button variant='contained' color='primary' type="submit">
            Save
          </Button>
        </Box>
      </Paper>
    </>
  )
}

export default GoogleMapLocation
