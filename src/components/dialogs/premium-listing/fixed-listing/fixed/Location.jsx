'use client'

import React, { useEffect, useState, useCallback } from 'react';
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
  CircularProgress,
} from '@mui/material';
import bannerService from '@/services/premium-listing/banner.service';
import CustomTextField from '@/@core/components/mui/TextField';
import Script from 'next/script';
import { toast } from 'react-toastify';
import Location from '@/services/location/area.services';
import City from '@/services/location/city.service';
import State from '@/services/location/state.services';
import { Grid } from '@mui/system';

const LocationSelection = ({ GetLocution, handleNextClick, data ,handlePreviousClick}) => {
  const [displayLocation, setDisplayLocation] = useState('');
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectedCities, setSelectedCities] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const [formData, setFormData] = useState({
    displayLocation: '',
    selectedCity: '',
    selectedState: '',
    selectedAreas: [],
    selectedCities: []
  });

  const [loading, setLoading] = useState({
    cities: false,
    states: false,
    areas: false,
    stateCities: false,
  });

  const [city, setCitys] = useState([]);
  const [localAreas, setLocalArea] = useState([]);
  const [cities, setStateCitys] = useState([]);
  const [states, setStates] = useState([]);

  // Memoized handlers
  const handleAreaToggle = useCallback((area) => {
    setSelectedAreas(prev => {
      const newSelectedAreas = prev.includes(area)
        ? prev.filter((a) => a !== area)
        : [...prev, area];

      setFormData(form => ({
        ...form,
        selectedAreas: newSelectedAreas
      }));

      return newSelectedAreas;
    });
  }, []);

  const handleCityToggle = useCallback((cityId) => {
    setSelectedCities(prev => {
      const newSelectedCities = prev.includes(cityId)
        ? prev.filter((c) => c !== cityId)
        : [...prev, cityId];

      setFormData(form => ({
        ...form,
        selectedCities: newSelectedCities
      }));

      return newSelectedCities;
    });
  }, []);

  // Form submission handler
  const handleSubmit = useCallback(() => {
    if (isInitialized) {
      GetLocution(formData);
    }
  }, [formData, isInitialized, GetLocution]);

  const handeleSaveandNext = useCallback(() => {
    handleSubmit();
    handleNextClick();
  }, [handleSubmit, handleNextClick]);

  // Effect for form data changes
  useEffect(() => {
    if (isInitialized) {
      const timer = setTimeout(() => {
        GetLocution(formData);
      }, 300); // Debounce to prevent rapid updates

      return () => clearTimeout(timer);
    }
  }, [
    formData.displayLocation,
    formData.selectedCity,
    formData.selectedState,
    formData.selectedAreas,
    formData.selectedCities,
    isInitialized,
    GetLocution
  ]);

  // Initialization effect
  useEffect(() => {
    if (data && !isInitialized) {
      const initializeData = async () => {
        const initialFormData = {
          displayLocation: data.displayLocation || '',
          selectedAreas: Array.isArray(data.selectedAreas) ? data.selectedAreas : [],
          selectedCities: Array.isArray(data.selectedCities) ? data.selectedCities : [],
          selectedCity: data.selectedCity || '',
          selectedState: data.selectedState || ''
        };

        setFormData(initialFormData);
        setDisplayLocation(data.displayLocation || '');
        setSelectedAreas(initialFormData.selectedAreas);
        setSelectedCities(initialFormData.selectedCities);

        if (data.displayLocation === 'local' && data.selectedCity) {
          await handleArea(data.selectedCity);
        } else if (data.displayLocation === 'national' && data.selectedState) {
          await handleNational();
          await handleStateArea(data.selectedState);
        }

        setIsInitialized(true);
      };

      initializeData();
    }
  }, [data, isInitialized]);

  // Location functions
  const currentLocation = useCallback(() => {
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
          if (status === 'OK' && results[0]) {
            const state = results[0].address_components.find((item) =>
              item.types.includes('administrative_area_level_1')
            )?.long_name;

            if (state) {
              getCitys(state);
            }
          }
        });
      },
      (error) => {
        toast.error(error.message || 'Something went wrong');
      }
    );
  }, []);

  const getCitys = useCallback(async (state) => {
    setLoading(prev => ({ ...prev, cities: true }));
    try {
      const results = await bannerService.getCitys(state);
      setCitys(results?.data || []);
    } catch (error) {
      toast.error('Failed to fetch cities');
    } finally {
      setLoading(prev => ({ ...prev, cities: false }));
    }
  }, []);

  const handleArea = useCallback(async (cityId) => {
    setLoading(prev => ({ ...prev, areas: true }));
    try {
      const allArea = await Location.getAreaById(cityId);
      setLocalArea(allArea.data || []);
    } catch (error) {
      toast.error('Failed to fetch areas');
    } finally {
      setLoading(prev => ({ ...prev, areas: false }));
    }
  }, []);

  const handleStateArea = useCallback(async (stateId) => {
    setLoading(prev => ({ ...prev, stateCities: true }));
    try {
      const stateArea = await City.getCityById(stateId);
      setStateCitys(stateArea.data || []);
    } catch (error) {
      toast.error('Failed to fetch state cities');
    } finally {
      setLoading(prev => ({ ...prev, stateCities: false }));
    }
  }, []);

  const handleNational = useCallback(async () => {
    setLoading(prev => ({ ...prev, states: true }));
    try {
      const result = await State.getIndiaState();
      setStates(result?.data || []);
    } catch (error) {
      toast.error('Failed to fetch states');
    } finally {
      setLoading(prev => ({ ...prev, states: false }));
    }
  }, []);

  const handleLocationChange = useCallback((e) => {
    const value = e.target.value;
    setDisplayLocation(value);

    // Reset all selections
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
    if (value === 'local') {
      currentLocation();
    } else if (value === 'national') {
      handleNational();
    }
  }, [currentLocation, handleNational]);

  useEffect(() => {
    currentLocation()
  }, [formData?.displayLocation === "local"])

   const handlePrivious=async()=>{
    handlePreviousClick()
  }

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
          {formData.displayLocation === 'local' && isInitialized && (
            <Grid size={{ xs: 12, md: 6 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="body2">City *</Typography>
                  <CustomTextField
                    select
                    fullWidth
                    value={formData.selectedCity}
                    onChange={(e) => {
                      const cityId = e.target.value;
                      if (!cityId || cityId === formData.selectedCity) return;

                      setFormData(prev => ({
                        ...prev,
                        selectedCity: cityId,
                        selectedAreas: [],
                      }));

                      handleArea(cityId);
                    }}
                    SelectProps={{
                      displayEmpty: true,
                      renderValue:
                        formData.selectedCity !== '' ? undefined : () => 'Select a City',
                    }}
                  >
                    <MenuItem value="" disabled>
                      Select a City
                    </MenuItem>
                    {loading.cities ? (
                      <MenuItem disabled>
                        <CircularProgress size={20} />
                      </MenuItem>
                    ) : (
                      city.map((item) => (
                        <MenuItem key={item._id} value={item._id}>
                          {item.name}
                        </MenuItem>
                      ))
                    )}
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
                      <Grid item xs={12} md={6} key={area._id}>
                        <MenuItem>
                          <Checkbox
                            checked={selectedAreas.includes(area._id)}
                            onChange={() => handleAreaToggle(area._id)}
                          />
                          {area.name}
                        </MenuItem>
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
                      setFormData(prev => ({
                        ...prev,
                        selectedState: selectedValue,
                        selectedCities: []
                      }));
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
                        <MenuItem>
                          <Checkbox
                            checked={selectedCities.includes(city._id)}
                            onChange={() => handleCityToggle(city._id)}
                          />
                          {city.name}
                        </MenuItem>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          )}

          <Grid size={{ xs: 12, md: 12 }} className='flex justify-between '>
            <Button variant="outlined" onClick={handlePrivious} >
              Previous
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handeleSaveandNext}
              disabled={
                (displayLocation === 'local' && selectedAreas.length === 0) ||
                (displayLocation === 'national' && selectedCities.length === 0)
              }
            >
              Save & Next
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default LocationSelection;
