import React, { useState } from 'react';
import {
    Card,
    CardContent,
    Typography,
    Button,
    Divider,
    Checkbox,
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
    List,
    ListItem,
    ListItemText,
    IconButton,
    Box,
    ListItemSecondaryAction,
    MenuItem
} from '@mui/material';
import bannerService from '@/services/premium-listing/banner.service'
import DeleteIcon from '@mui/icons-material/Delete';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Grid } from '@mui/system';
import CustomTextField from '@/@core/components/mui/TextField';
import axios from 'axios';
import Script from 'next/script';
import { toast } from 'react-toastify';
import Location from '@/services/location/area.services'
import City from '@/services/location/city.service'
import State from "@/services/location/state.services"

const LocationSelection = () => {
    const [displayLocation, setDisplayLocation] = useState('');
    const [selectedAreas, setSelectedAreas] = useState([]);
    const [selectedCities, setSelectedCities] = useState([]);

    const [formData, setFormData] = useState({
        bannerPackage: "",
        displayLocation: "local",
        selectedCity: "Lucknow",
        selectedAreas: [],
        selectedCities: [],
        selectedState: ""
    });


    const [city, setCitys] = useState([])
    // const localAreas = [
    //     'Hazratganj', 'Charbagh', 'Aminabad', 'Chinhut',
    //     'Gomti Nagar', 'Nishatganj', 'Shakti Nagar', 'Indira Nagar'
    // ];

    const [localAreas, setLocalArea] = useState([])


    const [cities, setStateCitys] = useState([])

    // const cities = [
    //     'Lucknow', 'Sitapur', 'Barabanki', 'Raibarely',
    //     'Sultanpur', 'Amethi', 'Kanpur', 'Agra'
    // ];


    const [states, setState] = useState([])
    // const states = [
    //     { value: 'UP', label: 'Uttar Pradesh' },
    //     { value: 'DL', label: 'Delhi' },
    //     { value: 'MH', label: 'Maharashtra' },
    //     { value: 'KA', label: 'Karnataka' },
    //     { value: 'TN', label: 'Tamil Nadu' },
    //     { value: 'WB', label: 'West Bengal' },
    //     { value: 'GJ', label: 'Gujarat' },
    //     { value: 'RJ', label: 'Rajasthan' }
    // ];

    const handleAreaToggle = (area) => {
        const newSelectedAreas = selectedAreas.includes(area)
            ? selectedAreas.filter(a => a !== area)
            : [...selectedAreas, area];

        setSelectedAreas(newSelectedAreas);
        setFormData(prev => ({
            ...prev,
            selectedAreas: newSelectedAreas
        }));
    };

    const handleCityToggle = (city) => {
        const newSelectedCities = selectedCities.includes(city)
            ? selectedCities.filter(c => c !== city)
            : [...selectedCities, city];

        setSelectedCities(newSelectedCities);
        setFormData(prev => ({
            ...prev,
            selectedCities: newSelectedCities
        }));
    };

    const handleRemoveArea = (area) => {
        const newSelectedAreas = selectedAreas.filter(a => a !== area);
        setSelectedAreas(newSelectedAreas);
        setFormData(prev => ({
            ...prev,
            selectedAreas: newSelectedAreas
        }));
    };

    const handleRemoveCity = (city) => {
        const newSelectedCities = selectedCities.filter(c => c !== city);
        setSelectedCities(newSelectedCities);
        setFormData(prev => ({
            ...prev,
            selectedCities: newSelectedCities
        }));
    };






    // First, get the user's geographic coordinates
    const currentLocation = () => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                console.log(position, "position");

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                if (!window.google || !window.google.maps) {
                    console.error("Google Maps JavaScript API not loaded");
                    return;
                }

                const geocoder = new window.google.maps.Geocoder();
                const latlng = { lat: latitude, lng: longitude };

                geocoder.geocode({ location: latlng }, (results, status) => {
                    if (status === "OK") {
                        console.log(results, 'resss')
                        if (results[0]) {
                            const state = results[0].address_components.find((item) =>
                                item.types.includes("administrative_area_level_1")
                            )?.long_name;

                            console.log("Current state =", state);
                            getCitys(state)
                        } else {
                            console.error("No results found");
                        }
                    } else {
                        console.error("Geocoding failed due to:", status);
                    }
                });
            },
            (error) => {
                toast.error(error.message || "Something went wrong")
                console.error("Geolocation error:", error);
            }
        );
    };
    const getCitys = async (state) => {
        const results = await bannerService.getCitys(state)
        console.log(results, 'sssssswwewewewee')
        setCitys(results?.data)
    }

    const handleArea = async (city) => {
        console.log(city, 'ccccc')
        const cityId = city
        const allArea = await Location.getAreaById(cityId)
        console.log(allArea, 'asasasas')
        setLocalArea(allArea.data)

    }

    const handleStateArea = async (id) => {
        console.log(id, 'id')
        const stateArea = await City.getCityById(id)
        setStateCitys(stateArea.data)

    }

    const handleNational = async () => {
        const result = await State.getIndiaState()
        console.log(result, 'ssssssssssssssssssssssss')
        setState(result?.data)
    }

    const handleSubmit = () => {
        console.log("Form Data:", {
            ...formData,
            displayLocation,
            selectedAreas,
            selectedCities
        });
    };

    return (
        <Card className="max-w-4xl mx-auto my-6 shadow-none">
            <CardContent>
                <Grid container spacing={3}>
                    {/* Display Location */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Grid>
                            <Script
                                src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
                                strategy="afterInteractive"
                            />
                        </Grid>
                        <Card variant="outlined">
                            <CardContent>
                                <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                                    Display Location*
                                </Typography>
                                <FormControl component="fieldset">
                                    <RadioGroup
                                        row
                                        value={displayLocation}
                                        onChange={(e) => {
                                            setDisplayLocation(e.target.value);
                                            setFormData(prev => ({
                                                ...prev,
                                                displayLocation: e.target.value
                                            }));
                                        }}
                                    >
                                        <FormControlLabel value="local" control={<Radio />} label="Local" onClick={currentLocation} />
                                        <FormControlLabel value="national" control={<Radio />} label="National" onClick={handleNational} />
                                    </RadioGroup>
                                </FormControl>
                            </CardContent>
                        </Card>
                    </Grid>

                    {/* City Show Button */}
                    {displayLocation === 'local' && (
                        <Grid size={{ xs: 12, md: 6 }} className="flex items-center">
                            <Card variant="outlined" className="w-full">
                                <CardContent>
                                    <Typography variant="body2">City *</Typography>
                                    <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
                                        <Grid size={{ xs: 12, md: 12 }}>
                                            <CustomTextField
                                                select
                                                fullWidth
                                                value={formData.bannerPackage}
                                                onChange={(e) => {
                                                    setFormData({
                                                        ...formData,
                                                        bannerPackage: e.target.value,
                                                        selectedState: e.target.value
                                                    });
                                                    handleArea(e.target.value); // move logic here if possible
                                                }}
                                                SelectProps={{
                                                    displayEmpty: true,
                                                    renderValue: formData.bannerPackage !== "" ? undefined : () => "Select a City"
                                                }}
                                            >
                                                <MenuItem value="" disabled>
                                                    Select a package
                                                </MenuItem>
                                                {city.map((item, index) => (
                                                    <MenuItem key={item?._id || index} value={item?._id}>
                                                        {item?.name}
                                                    </MenuItem>
                                                ))}
                                            </CustomTextField>

                                        </Grid>
                                    </Box>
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
                                            <Grid item xs={12} md={6} key={area._id}> {/* Use area._id or a unique identifier */}
                                                <FormControlLabel
                                                    control={
                                                        <Checkbox
                                                            checked={selectedAreas.includes(area.name)}
                                                            onChange={() => handleAreaToggle(area.name)}
                                                        />
                                                    }
                                                    label={area.name} // or whatever you want displayed
                                                />
                                            </Grid>
                                        ))}

                                    </Grid>

                                </CardContent>
                            </Card>
                        </Grid>
                    )}

                    {/* National Selection */}
                    {displayLocation === 'national' && (
                        <>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <Card variant="outlined">
                                    <CardContent>
                                        <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                                            Choose State
                                        </Typography>
                                        <Grid container spacing={2}>
                                            <Grid size={{ xs: 12, md: 12 }}>
                                                <CustomTextField
                                                    select
                                                    fullWidth
                                                    value={formData.bannerPackage}
                                                    onChange={(e) => {
                                                        const selectedValue = e.target.value;
                                                        setFormData({
                                                            ...formData,
                                                            bannerPackage: selectedValue,
                                                            selectedState: selectedValue
                                                        });
                                                        // <-- safe here
                                                    }}
                                                    SelectProps={{
                                                        displayEmpty: true,
                                                        renderValue: formData.bannerPackage !== "" ? undefined : () => "Select a State"
                                                    }}
                                                >
                                                    <MenuItem value="" disabled>
                                                        Select a package
                                                    </MenuItem>
                                                    {states.map((state) => (
                                                        <MenuItem key={state.value} value={state.value} onClick={() => handleStateArea(state?._id)}>
                                                            {state.name}
                                                        </MenuItem>
                                                    ))}
                                                </CustomTextField>

                                            </Grid>

                                        </Grid>
                                    </CardContent>
                                </Card>
                            </Grid>

                            {/* Choose City */}
                            <Grid size={{ xs: 12, md: 12 }}>
                                {cities.length > 0 && <Card variant="outlined">
                                    <CardContent>
                                        <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                                            Choose Display City
                                        </Typography>
                                        <Grid container spacing={1} mt={1}>
                                            {cities.map((city) => (
                                                <Grid item xs={12} md={6} key={city._id}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={selectedCities.includes(city.name)}
                                                                onChange={() => handleCityToggle(city.name)}
                                                            />
                                                        }
                                                        label={city.name}
                                                    />
                                                </Grid>
                                            ))}

                                        </Grid>
                                    </CardContent>
                                </Card>}
                            </Grid>
                        </>
                    )}

                    <Box className='w-full'>
                        <Divider className="my-4" />
                        <Button
                            variant="contained"
                            color="primary"
                            onClick={handleSubmit}

                        >
                            Save
                        </Button>
                    </Box>
                </Grid>
            </CardContent>
        </Card>
    );
};

export default LocationSelection;
