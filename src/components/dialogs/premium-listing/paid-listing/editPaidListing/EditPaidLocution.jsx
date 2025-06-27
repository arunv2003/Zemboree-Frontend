'use client'

import React, { useEffect, useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
  Checkbox,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
  MenuItem,
} from '@mui/material';

import bannerService from '@/services/premium-listing/banner.service';
import CustomTextField from '@/@core/components/mui/TextField';
import Script from 'next/script';
import { toast } from 'react-toastify';
import Location from '@/services/location/area.services';
import City from '@/services/location/city.service';
import State from '@/services/location/state.services';
import { Grid } from '@mui/system';

const EditPaidLocationSelection = ({ GetLocution, handleNextClick,data }) => {
  const [displayLocation, setDisplayLocation] = useState('');
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);

  const [formData, setFormData] = useState({
    displayLocation: '',
    selectedCity: '',
    selectedState: '',
    selectedAreas: [],
    selectedCities: []
  });



  useEffect(() => {
    if (formData) {
      GetLocution(formData);
    }
  }, [formData]);

  useEffect(() => {
    if (data) {
      const normalizedSelectedCities = data.selectedCities?.map(c => c._id || c) || [];
      const normalizedSelectedAreas = data.selectedAreas?.map(a => a._id || a) || [];

      setFormData({
        displayLocation: data.displayLocation || '',
        selectedCity: data.selectedCity?._id || '',
        selectedState: data.selectedState?._id || '',
        selectedAreas: normalizedSelectedAreas,
        selectedCities: normalizedSelectedCities,
      });
       if (data.displayLocation === 'local' && data.selectedCity) {
      // You MUST load city list from state before assigning selectedCity
      getCitys(data.selectedState || 'Uttar Pradesh').then(() => {
        handleArea(data.selectedCity._id || data.selectedCity);
      });
    }

      setDisplayLocation(data.displayLocation || '');
      setSelectedAreas(normalizedSelectedAreas);
      setSelectedCities(normalizedSelectedCities);
    }
  }, [data]);




  const [city, setCitys] = useState([]);
  const [localAreas, setLocalArea] = useState([]);
  const [cities, setStateCitys] = useState([]);
  const [states, setStates] = useState([]);

  const handleAreaToggle = (area) => {
    const newSelectedAreas = selectedAreas.includes(area)
      ? selectedAreas.filter((a) => a !== area)
      : [...selectedAreas, area];

    setSelectedAreas(newSelectedAreas);
    setFormData((prev) => ({
      ...prev,
      selectedAreas: newSelectedAreas
    }));
  };

  const handleCityToggle = (cityId) => {
    const newSelectedCities = selectedCities.includes(cityId)
      ? selectedCities.filter((c) => c !== cityId)
      : [...selectedCities, cityId];

    setSelectedCities(newSelectedCities);
    setFormData((prev) => ({
      ...prev,
      selectedCities: newSelectedCities
    }));
  };

  const currentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        if (!window.google || !window.google.maps) {
          console.error('Google Maps JavaScript API not loaded');
          return;
        }

        const geocoder = new window.google.maps.Geocoder();
        const latlng = { lat: latitude, lng: longitude };

        geocoder.geocode({ location: latlng }, (results, status) => {
          if (status === 'OK') {
            if (results[0]) {
              const state = results[0].address_components.find((item) =>
                item.types.includes('administrative_area_level_1')
              )?.long_name;

              getCitys(state);
            }
          }
        });
      },
      (error) => {
        toast.error(error.message || 'Something went wrong');
      }
    );
  };

  const getCitys = async (state) => {
    const results = await bannerService.getCitys(state);
    setCitys(results?.data);
  };

  const handleArea = async (cityId) => {
    const allArea = await Location.getAreaById(cityId);
    setLocalArea(allArea.data);
  };

  const handleStateArea = async (stateId) => {
    const stateArea = await City.getCityById(stateId);
    console.log(stateArea);
    setStateCitys(stateArea.data);
  };

  const handleNational = async () => {
    const result = await State.getIndiaState();
    setStates(result?.data);
  };

  const handleLocationChange = (e) => {
    const value = e.target.value;
    setDisplayLocation(value);

    // Reset everything on switch
    setSelectedAreas([]);
    setSelectedCities([]);
    setLocalArea([]);
    setCitys([]);
    setStates([]);
    setStateCitys([]);

    setFormData({
      displayLocation: value,
      selectedCity: '',
      selectedState: '',
      selectedAreas: [],
      selectedCities: []
    });

    // Fetch location-specific data
    if (value === 'local') currentLocation();
    else if (value === 'national') handleNational();
  };


  const handleSubmit = () => {
    GetLocution(formData);
  };
  const handleSaveAndNext = (e) => {
    handleSubmit();
    handleNextClick(e); // optional
  };

  return (
    <Card className="max-w-4xl mx-auto my-6 shadow-none">
      <CardContent>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Script
              src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
              strategy="afterInteractive"
            />
            <Card variant="outlined">
              <CardContent>
                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                  Display Location*
                </Typography>
                <FormControl component="fieldset">
                  <RadioGroup row value={displayLocation} onChange={handleLocationChange}>
                    <FormControlLabel value="local" control={<Radio />} label="Local" />
                    <FormControlLabel value="national" control={<Radio />} label="National" />
                  </RadioGroup>
                </FormControl>
              </CardContent>
            </Card>
          </Grid>

          {/* Local City Selection */}
          {displayLocation === 'local' && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="body2">City *</Typography>
                  <CustomTextField
                    select
                    fullWidth
                    value={formData.selectedCity}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        selectedCity: e.target.value
                      });
                      handleArea(e.target.value);
                    }}
                    SelectProps={{
                      displayEmpty: true,
                      renderValue: formData.selectedCity !== '' ? undefined : () => 'Select a City'
                    }}
                  >
                    <MenuItem value="" disabled>
                      Select a City
                    </MenuItem>
                    {city.map((item) => (
                      <MenuItem key={item._id} value={item._id}>
                        {item.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Local Area Selection */}
          {displayLocation === 'local' && localAreas.length > 0 && (
            <Grid size={{ xs: 12, md: 12 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Choose Display Area*
                  </Typography>
                  <Grid container spacing={1} mt={1}>
                    {localAreas.map((area) => (
                      <Grid size={{ xs: 12, md: 6 }} key={area._id}>
                        {/* <MenuItem > */}
                        <Grid item xs={12} md={6} key={city._id}>
                          <MenuItem>
                            <Checkbox
                              checked={selectedAreas.includes(area._id)}
                              onChange={() => handleAreaToggle(area._id)}
                            />
                            {area.name}
                          </MenuItem>
                        </Grid>
                        {/* </MenuItem> */}
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* National State Selection */}
          {displayLocation === 'national' && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Choose State
                  </Typography>
                  <CustomTextField
                    select
                    fullWidth
                    value={formData.selectedState}
                    onChange={(e) => {
                      const selectedValue = e.target.value;
                      setFormData({
                        ...formData,
                        selectedState: selectedValue
                      });
                      handleStateArea(selectedValue);
                    }}
                    SelectProps={{
                      displayEmpty: true,
                      renderValue: formData.selectedState !== '' ? undefined : () => 'Select a State'
                    }}
                  >
                    <MenuItem value="" disabled>
                      Select a State
                    </MenuItem>
                    {states.map((state) => (
                      <MenuItem key={state._id} value={state._id}>
                        {state.name}
                      </MenuItem>
                    ))}
                  </CustomTextField>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* National City Selection */}
          {displayLocation === 'national' && cities.length > 0 && (
            <Grid size={{ xs: 12, md: 12 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Choose Display City
                  </Typography>
                  <Grid container spacing={1} mt={1}>
                    {cities.map((city) => (
                      <Grid size={{ xs: 12, md: 6 }} key={city._id}>
                        {/* <MenuItem > */}
                        <Grid item xs={12} md={6} key={city._id}>
                          <MenuItem>
                            <Checkbox
                              checked={selectedCities.includes(city._id)}
                              onChange={() => handleCityToggle(city._id)}
                            />
                            {city.name}
                          </MenuItem>
                        </Grid>
                        {/* </MenuItem> */}
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          <Grid size={{ xs: 12, md: 12 }}>
            <Divider className="my-4" />
            <Button
              variant="contained"
              color="primary"
              disabled={formData.displayLocation === '' || (displayLocation === 'local' && selectedAreas.length === 0) || (displayLocation === 'national' && selectedCities.length === 0)}
              onClick={handleSaveAndNext}
            >
              Save & Next
            </Button>

          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default EditPaidLocationSelection;
