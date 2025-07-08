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

const LocationSelection = ({ GetLocution, handleNextClick, data,handlePreviousClick }) => {
  const [formData, setFormData] = useState({
    displayLocation: '',
    selectedCity: '',
    selectedState: '',
    selectedAreas: [],
    selectedCities: [],
  });
  const [isInitialized, setIsInitialized] = useState(false);
  const [loading, setLoading] = useState({
    cities: false,
    states: false,
    areas: false,
    stateCities: false,
  });

  // Location data lists
  const [localAreas, setLocalArea] = useState([]);
  const [cityList, setCitys] = useState([]);
  const [stateCities, setStateCitys] = useState([]);
  const [states, setStates] = useState([]);

  // Initialize form data and load necessary data
  useEffect(() => {
    const initializeData = async () => {
      if (data) {
        // First set the basic form data without selected values
        setFormData(prev => ({
          ...prev,
          displayLocation: data.displayLocation || '',
          selectedAreas: Array.isArray(data.selectedAreas) ? data.selectedAreas : [],
          selectedCities: Array.isArray(data.selectedCities) ? data.selectedCities : [],
        }));

        // Load appropriate data based on displayLocation
        if (data.displayLocation === 'local' && data.selectedCity) {
          await handleArea(data.selectedCity);
          setFormData(prev => ({
            ...prev,
            selectedCity: data.selectedCity,
          }));
        }
        else if (data.displayLocation === 'national' && data.selectedState) {
          await handleNational();
          await handleStateArea(data.selectedState);
          setFormData(prev => ({
            ...prev,
            selectedState: data.selectedState,
          }));
        }

        setIsInitialized(true);
      }
    };

    initializeData();
  }, [data]);


  // Load areas when local city changes
  useEffect(() => {
    if (formData.displayLocation === 'local' && formData.selectedCity) {
      handleArea(formData.selectedCity);
    } else {
      setLocalArea([]);
    }
  }, [formData.displayLocation, formData.selectedCity]);

  // Load cities when national state changes
  useEffect(() => {
    if (formData.displayLocation === 'national' && formData.selectedState) {
      handleStateArea(formData.selectedState);
    } else {
      setStateCitys([]);
    }
  }, [formData.displayLocation, formData.selectedState]);

  // Handle current geolocation and load cities
  const currentLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }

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

              if (state) getCitys(state);
            }
          } else {
            toast.error('Unable to get location');
          }
        });
      },
      (error) => {
        toast.error(error.message || 'Something went wrong');
      }
    );
  };

  // Fetch cities by state name
  const getCitys = async (stateName) => {
    try {
      setLoading(prev => ({ ...prev, cities: true }));
      const results = await bannerService.getCitys(stateName);
      setCitys(results?.data || []);
    } catch (err) {
      toast.error('Failed to fetch cities');
      console.error(err);
    } finally {
      setLoading(prev => ({ ...prev, cities: false }));
    }
  };

  // Fetch areas by city ID
  const handleArea = async (cityId) => {
    try {
      setLoading(prev => ({ ...prev, areas: true }));
      const allArea = await Location.getAreaById(cityId);
      setLocalArea(allArea.data || []);
    } catch (err) {
      toast.error('Failed to fetch areas');
      console.error(err);
    } finally {
      setLoading(prev => ({ ...prev, areas: false }));
    }
  };

  // Fetch cities by state ID (for national)
  const handleStateArea = async (stateId) => {
    try {
      setLoading(prev => ({ ...prev, stateCities: true }));
      const stateArea = await City.getCityById(stateId);
      setStateCitys(stateArea.data || []);
    } catch (err) {
      toast.error('Failed to fetch cities');
      console.error(err);
    } finally {
      setLoading(prev => ({ ...prev, stateCities: false }));
    }
  };

  // Fetch all states for national selection
  const handleNational = async () => {
    try {
      setLoading(prev => ({ ...prev, states: true }));
      const result = await State.getIndiaState();
      setStates(result?.data || []);
      return result;
    } catch (err) {
      toast.error('Failed to fetch states');
      console.error(err);
    } finally {
      setLoading(prev => ({ ...prev, states: false }));
    }
  };

  // Location type change handler
  const handleLocationChange = (value) => {
    const newFormData = {
      displayLocation: value,
      selectedCity: '',
      selectedState: '',
      selectedAreas: [],
      selectedCities: [],
    };

    setFormData(newFormData);

    if (value === 'local') {
      currentLocation();
    } else if (value === 'national') {
      handleNational();
    }
  };

  useEffect(() => {
    currentLocation()
  }, [formData?.displayLocation === "local"])

  // Area checkbox toggle
  const handleAreaToggle = (areaId) => {
    setFormData(prev => ({
      ...prev,
      selectedAreas: prev.selectedAreas.includes(areaId)
        ? prev.selectedAreas.filter(id => id !== areaId)
        : [...prev.selectedAreas, areaId]
    }));
  };

  // City checkbox toggle
  const handleCityToggle = (cityId) => {
    setFormData(prev => ({
      ...prev,
      selectedCities: prev.selectedCities.includes(cityId)
        ? prev.selectedCities.filter(id => id !== cityId)
        : [...prev.selectedCities, cityId]
    }));
  };

  const handleSaveAndNext = () => {
    if (formData.displayLocation === 'local' && formData.selectedAreas.length === 0) {
      toast.error('Please select at least one area');
      return;
    }

    if (formData.displayLocation === 'national' && formData.selectedCities.length === 0) {
      toast.error('Please select at least one city');
      return;
    }

    GetLocution(formData);
    handleNextClick();
  };

    const handlePriviouse=async()=>{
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
                  <RadioGroup
                    row
                    value={formData.displayLocation}
                    onChange={(e) => handleLocationChange(e.target.value)}
                  >
                    <FormControlLabel value="local" control={<Radio />} label="Local" />
                    <FormControlLabel value="national" control={<Radio />} label="National" />
                  </RadioGroup>
                </FormControl>
              </CardContent>
            </Card>
          </Grid>

          {/* Local City Selection */}
          {formData.displayLocation === 'local' && isInitialized && (
            <Grid size={{xs:12,md:6}}>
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
                      cityList.map((item) => (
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
          {formData.displayLocation === 'local' && (loading.areas ? (
            <Grid size={{ xs: 12, md: 12 }}>
              <Card variant="outlined">
                <CardContent style={{ display: 'flex', justifyContent: 'center' }}>
                  <CircularProgress />
                </CardContent>
              </Card>
            </Grid>
          ) : localAreas.length > 0 && (
            <Grid size={{ xs: 12, md: 12 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Choose Display Area*
                  </Typography>
                  <Grid container spacing={1} mt={1}>
                    {localAreas.map((area) => (
                      <Grid size={{ xs: 12, md: 6 }} key={area._id}>
                        <MenuItem>
                          <Checkbox
                            checked={formData.selectedAreas.includes(area._id)}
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
          ))}

          {/* National State Selection */}
          {formData.displayLocation === 'national' && (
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
                      const stateId = e.target.value;
                      setFormData(prev => ({
                        ...prev,
                        selectedState: stateId,
                        selectedCities: [],
                      }));
                      handleStateArea(stateId);
                    }}
                    SelectProps={{
                      displayEmpty: true,
                      renderValue:
                        formData.selectedState !== '' ? undefined : () => 'Select a State',
                    }}
                  >
                    <MenuItem value="" disabled>
                      Select a State
                    </MenuItem>
                    {loading.states ? (
                      <MenuItem disabled>
                        <CircularProgress size={20} />
                      </MenuItem>
                    ) : (
                      states.map((state) => (
                        <MenuItem key={state._id} value={state._id}>
                          {state.name}
                        </MenuItem>
                      ))
                    )}
                  </CustomTextField>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* National City Selection */}
          {formData.displayLocation === 'national' && (loading.stateCities ? (
            <Grid size={{ xs: 12, md: 6 }}>
              <Card variant="outlined">
                <CardContent style={{ display: 'flex', justifyContent: 'center' }}>
                  <CircularProgress />
                </CardContent>
              </Card>
            </Grid>
          ) : stateCities.length > 0 && (
            <Grid size={{ xs: 12, md: 12 }}>
              <Card variant="outlined">
                <CardContent>
                  <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                    Choose Display City
                  </Typography>
                  <Grid container spacing={1} mt={1}>
                    {stateCities.map((city) => (
                      <Grid size={{ xs: 12, md: 6 }} key={city._id}>
                        <MenuItem>
                          <Checkbox
                            checked={formData.selectedCities.includes(city._id)}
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
          ))}

          <Grid size={{ xs: 12, md: 12 }} className='flex justify-between '>
          
            <Button variant="outlined" onClick={handlePriviouse}>
              Previous
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveAndNext}
              disabled={
                (formData.displayLocation === 'local' && formData.selectedAreas.length === 0) ||
                (formData.displayLocation === 'national' && formData.selectedCities.length === 0)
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
