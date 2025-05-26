'use client'
import React, { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { Box, Button, Typography, TextField, Paper } from '@mui/material'
import { useAddListingFormContext } from "@/hooks/useAddListingForm"

const GoogleMapLocation = ({ nextHandle }) => {

  const {
    handleGoogleMapChange,
    googleMapData,
    googleMapErrors,
    validateGoogleMap
  } = useAddListingFormContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const isVAlid = validateGoogleMap()
    if (!isVAlid) return
    // console.log('image Data:', imageData)
    nextHandle()
  }

  const mapRef = useRef(null)
  const markerRef = useRef(null)
  const [lat, setLat] = useState(googleMapData.lattitute || '')
  const [lng, setLng] = useState(googleMapData.longitude || '')
  const [isMapLoaded, setIsMapLoaded] = useState(false)

  useEffect(() => {
    if (!isMapLoaded || typeof window.google === 'undefined') return

    const center = { lat: 40.7128, lng: -74.006 }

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

      // Update local state
      setLat(lattitute)
      setLng(longitude)

      // Update form context state
      handleGoogleMapChange('lattitute')({ target: { value: lattitute } })
      handleGoogleMapChange('longitude')({ target: { value: longitude } })
    })

    markerRef.current = marker
  }, [isMapLoaded])

  const handleUseCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(position => {
      const lattitute = position.coords.latitude.toFixed(6)
      const longitude = position.coords.longitude.toFixed(6)

      // Update local state
      setLat(lattitute)
      setLng(longitude)

      // Update form context state
      handleGoogleMapChange('lattitute')({ target: { value: lattitute } })
      handleGoogleMapChange('longitude')({ target: { value: longitude } })

      const newPosition = new window.google.maps.LatLng(lattitute, longitude)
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
            value={googleMapData.lattitute}
            onChange={handleGoogleMapChange('lattitute')}
            error={!!googleMapErrors.lattitute}
            helperText={googleMapErrors.lattitute}
            fullWidth
          />
          <TextField
            label='Lng Coordinate'
            disabled
            value={googleMapData.longitude}
            onChange={handleGoogleMapChange('longitude')}
            error={!!googleMapErrors.longitude}
            helperText={googleMapErrors.longitude}
            fullWidth
          />
        </Box>

        <Box mt={3} display='flex' justifyContent='flex-end' gap={1}>
          {/* <Button variant='outlined'>Cancel</Button> */}
          {/* <Button variant='contained' color='primary' onClick={handleSubmit}> */}
          <Button variant='contained' color='primary' onClick={handleSubmit}>
            Save
          </Button>
        </Box>
      </Paper>
    </>
  )
}

export default GoogleMapLocation
