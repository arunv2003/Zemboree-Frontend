'use client'
import React, { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { Box, Button, Typography, TextField, Paper } from '@mui/material'

const GoogleMapLocation = () => {
  const mapRef = useRef(null)
  const markerRef = useRef(null)
  const [lat, setLat] = useState('')
  const [lng, setLng] = useState('')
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
      setLat(pos.lat().toFixed(6))
      setLng(pos.lng().toFixed(6))
    })

    markerRef.current = marker
  }, [isMapLoaded])

  const handleUseCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(position => {
      const newLat = position.coords.latitude
      const newLng = position.coords.longitude

      setLat(newLat.toFixed(6))
      setLng(newLng.toFixed(6))

      const newPosition = new window.google.maps.LatLng(newLat, newLng)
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
      <Paper elevation={3} sx={{ p: 3, mt: 2 }}>
        <Typography variant='h6' gutterBottom>
          Google Map
        </Typography>

        <Button variant='contained' color='warning' onClick={handleUseCurrentLocation}>
          Use Current Location
        </Button>

        <Box ref={mapRef} sx={{ height: 300, mt: 2, borderRadius: 1, overflow: 'hidden' }} />

        <Box display='flex' gap={2} mt={2}>
          <TextField label='Lat Coordinate' value={lat} fullWidth onChange={e => setLat(e.target.value)} />
          <TextField label='Lng Coordinate' value={lng} fullWidth onChange={e => setLng(e.target.value)} />
        </Box>

        <Box mt={3} display='flex' justifyContent='flex-end' gap={1}>
          <Button variant='outlined'>Cancel</Button>
          <Button variant='contained' color='primary'>
            Save & Next
          </Button>
        </Box>
      </Paper>
    </>
  )
}

export default GoogleMapLocation
