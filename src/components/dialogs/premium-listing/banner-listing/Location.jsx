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

const LocationSelection = () => {
    const [displayLocation, setDisplayLocation] = useState('');
    const [selectedAreas, setSelectedAreas] = useState([]);
    const [selectedCities, setSelectedCities] = useState([]);
    const [state, setState] = useState('');

    const [formData, setFormData] = useState({
        bannerPackage: "",
        displayLocation: "local",
        selectedCity: "Lucknow",
        selectedAreas: [],
        selectedCities: [],
        selectedState: ""
    });


    const [city,setCitys]=useState([])
    console.log(city,'ssssssssssss')
    const localAreas = [
        'Hazratganj', 'Charbagh', 'Aminabad', 'Chinhut',
        'Gomti Nagar', 'Nishatganj', 'Shakti Nagar', 'Indira Nagar'
    ];

    const cities = [
        'Lucknow', 'Sitapur', 'Barabanki', 'Raibarely',
        'Sultanpur', 'Amethi', 'Kanpur', 'Agra'
    ];

    const states = [
        { value: 'UP', label: 'Uttar Pradesh' },
        { value: 'DL', label: 'Delhi' },
        { value: 'MH', label: 'Maharashtra' },
        { value: 'KA', label: 'Karnataka' },
        { value: 'TN', label: 'Tamil Nadu' },
        { value: 'WB', label: 'West Bengal' },
        { value: 'GJ', label: 'Gujarat' },
        { value: 'RJ', label: 'Rajasthan' }
    ];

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
        const getCitys=async(state)=>{
        const results=await bannerService.getCitys(state)
        console.log(results,'sssssswwewewewee')
        setCitys(results?.data)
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
                                        <FormControlLabel value="national" control={<Radio />} label="National" />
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
                                                onChange={(e) => setFormData({
                                                    ...formData,
                                                    bannerPackage: e.target.value,
                                                    selectedState: e.target.value
                                                })}
                                                SelectProps={{
                                                    displayEmpty: true,
                                                    renderValue: formData.bannerPackage !== "" ? undefined : () => "Select a City"
                                                }}
                                            >
                                                <MenuItem value="" disabled>
                                                    Select a package
                                                </MenuItem>
                                                {city.map((city,index) => (
                                                    <MenuItem key={index} value={city?.name}>
                                                        {city.name}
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
                    {displayLocation === 'local' && (
                        <>
                            <Grid size={{ xs: 12, md: 12 }}>
                                <Card variant="outlined">
                                    <CardContent>
                                        <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                                            Choose Display Area*
                                        </Typography>

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={selectedAreas.length === localAreas.length}
                                                    indeterminate={selectedAreas.length > 0 && selectedAreas.length < localAreas.length}
                                                    onChange={() => {
                                                        const newSelectedAreas = selectedAreas.length === localAreas.length ? [] : [...localAreas];
                                                        setSelectedAreas(newSelectedAreas);
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            selectedAreas: newSelectedAreas
                                                        }));
                                                    }}
                                                />
                                            }
                                            label="All Area"
                                        />

                                        <Grid container spacing={1} mt={1}>
                                            {localAreas.map((area) => (
                                                <Grid size={{ xs: 12, md: 6 }} key={area}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={selectedAreas.includes(area)}
                                                                onChange={() => handleAreaToggle(area)}
                                                            />
                                                        }
                                                        label={area}
                                                    />
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </CardContent>
                                </Card>
                            </Grid>

                            {/* Selected Areas */}
                            {selectedAreas.length > 0 && (
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Card variant="outlined">
                                        <CardContent>
                                            <Typography variant="subtitle2" gutterBottom>
                                                Selected Areas
                                            </Typography>
                                            <List dense>
                                                {selectedAreas.map((area) => (
                                                    <ListItem key={area} divider>
                                                        <ListItemText primary={area} />
                                                        <ListItemSecondaryAction>
                                                            <IconButton edge="end" onClick={() => handleRemoveArea(area)}>
                                                                <DeleteIcon fontSize="small" />
                                                            </IconButton>
                                                        </ListItemSecondaryAction>
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            )}
                        </>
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
                                                    onChange={(e) => setFormData({
                                                        ...formData,
                                                        bannerPackage: e.target.value,
                                                        selectedState: e.target.value
                                                    })}
                                                    SelectProps={{
                                                        displayEmpty: true,
                                                        renderValue: formData.bannerPackage !== "" ? undefined : () => "Select a State"
                                                    }}
                                                >
                                                    <MenuItem value="" disabled>
                                                        Select a package
                                                    </MenuItem>
                                                    {states.map((state) => (
                                                        <MenuItem key={state.value} value={state.value}>
                                                            {state.label}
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
                                <Card variant="outlined">
                                    <CardContent>
                                        <Typography variant="subtitle1" fontWeight="medium" gutterBottom>
                                            Choose Display City
                                        </Typography>

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={selectedCities.length === cities.length}
                                                    indeterminate={selectedCities.length > 0 && selectedCities.length < cities.length}
                                                    onChange={() => {
                                                        const newSelectedCities = selectedCities.length === cities.length ? [] : [...cities];
                                                        setSelectedCities(newSelectedCities);
                                                        setFormData(prev => ({
                                                            ...prev,
                                                            selectedCities: newSelectedCities
                                                        }));
                                                    }}
                                                />
                                            }
                                            label="All Cities"
                                        />

                                        <Grid container spacing={1} mt={1}>
                                            {cities.map((city) => (
                                                <Grid size={{ xs: 12, md: 6 }} key={city}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                checked={selectedCities.includes(city)}
                                                                onChange={() => handleCityToggle(city)}
                                                            />
                                                        }
                                                        label={city}
                                                    />
                                                </Grid>
                                            ))}
                                        </Grid>
                                    </CardContent>
                                </Card>
                            </Grid>

                            {/* Selected Cities */}
                            {selectedCities.length > 0 && (
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <Card variant="outlined">
                                        <CardContent>
                                            <Typography variant="subtitle2" gutterBottom>
                                                Selected Cities
                                            </Typography>
                                            <List dense>
                                                {selectedCities.map((city) => (
                                                    <ListItem key={city} divider>
                                                        <ListItemText primary={city} />
                                                        <ListItemSecondaryAction>
                                                            <IconButton edge="end" onClick={() => handleRemoveCity(city)}>
                                                                <DeleteIcon fontSize="small" />
                                                            </IconButton>
                                                        </ListItemSecondaryAction>
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            )}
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
