'use client'
import React, { useEffect, useRef, useState } from 'react'
import Script from 'next/script'
import { Box, Button, Typography, TextField, Paper, Stack } from '@mui/material'
import { useTempleContext } from '@/contexts/TempleFormContext'

const GoogleMapLocation = ({ nextHandle }) => {
  const {
    handleGoogleMapChange,
    googleMapData,
    googleMapErrors,
    validateGoogleMap,
    handleChange
  } = useTempleContext()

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
      lat: parseFloat(googleMapData.lattitute) || 40.7128,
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
      const lattitute = pos.lat().toFixed(6)
      const longitude = pos.lng().toFixed(6)

      handleGoogleMapChange('lattitute')({ target: { value: lattitute } })
      handleGoogleMapChange('longitude')({ target: { value: longitude } })
      const googleMapsUrl = generateGoogleMapsUrl(lattitute, longitude);
      handleChange('google_map_url')({ target: { value: googleMapsUrl } })
    })

    markerRef.current = marker
  }, [isMapLoaded])
  function generateGoogleMapsUrl(lat, lng) {
    return `https://www.google.com/maps?q=${lat},${lng}`;
  }


  const handleUseCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(position => {
      const lattitute = position.coords.latitude.toFixed(6)
      const longitude = position.coords.longitude.toFixed(6)

      handleGoogleMapChange('lattitute')({ target: { value: lattitute } })
      handleGoogleMapChange('longitude')({ target: { value: longitude } })
      const googleMapsUrl = generateGoogleMapsUrl(lattitute, longitude);
      handleChange('google_map_url')({ target: { value: googleMapsUrl } })

      const newPosition = new window.google.maps.LatLng(lattitute, longitude)
      if (markerRef.current) {
        markerRef.current.setPosition(newPosition)
        markerRef.current.getMap().panTo(newPosition)
      }
    })
  }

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

          {/* Coordinates Fields */}
          <Stack spacing={2} width={{ xs: '100%', sm: '50%' }} className='md:ml-5'>
            <TextField
              label='Latitude'
              disabled
              value={googleMapData.lattitute}
              onChange={handleGoogleMapChange('lattitute')}
              error={!!googleMapErrors.lattitute}
              helperText={googleMapErrors.lattitute}
              fullWidth
            />
            <TextField
              label='Longitude'
              disabled
              value={googleMapData.longitude}
              onChange={handleGoogleMapChange('longitude')}
              error={!!googleMapErrors.longitude}
              helperText={googleMapErrors.longitude}
              fullWidth
            />
            {/* <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="flex-end"> */}
            <Button variant='contained' color='warning' onClick={handleUseCurrentLocation}>
              Use Current Location
            </Button>
            {/* </Stack> */}
          </Stack>

          {/* Action Buttons */}

        </Stack>
      </Paper>

    </>
  )
}

export default GoogleMapLocation
