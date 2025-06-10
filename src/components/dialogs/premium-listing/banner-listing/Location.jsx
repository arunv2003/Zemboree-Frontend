import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardHeader,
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
    TextField,
    Autocomplete,
    Box,
    ListItemSecondaryAction,
    MenuItem
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { Grid } from '@mui/system';
import CustomTextField from '@/@core/components/mui/TextField';

const LocationSelection = () => {
    const [displayLocation, setDisplayLocation] = useState('local');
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
            <CardHeader
                title="Banner Listing ID: BAN-12578"
                titleTypographyProps={{ variant: 'h5', fontWeight: 'bold' }}
            />

            <CardContent>
                <Grid container spacing={3}>
                    {/* Display Location */}
                    <Grid size={{ xs: 12, md: 6 }}>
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
                                        <FormControlLabel value="local" control={<Radio />} label="Local" />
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
                                        <Grid size={{ xs: 12, md: 6 }}>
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
                                                {states.map((state) => (
                                                    <MenuItem key={state.value} value={state.value}>
                                                        {state.label}
                                                    </MenuItem>
                                                ))}
                                            </CustomTextField>
                                        </Grid>
                                        <Button variant="outlined">Show</Button>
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
                                            <Grid size={{ xs: 12, md: 6 }}>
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
                                            <Grid size={{ xs: 12, md: 6 }}>
                                                <Button variant="outlined" fullWidth>Show</Button>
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
