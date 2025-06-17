'use client'
import React, { useEffect, useState } from 'react'
// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { Autocomplete, createFilterOptions, IconButton, InputAdornment, MenuItem, TextField } from '@mui/material'
import Grid from '@mui/material/Grid2'
import Image from "@/services/imageService"

// Map Imports
import dynamic from 'next/dynamic'
const MapWithNoSSR = dynamic(() => import('./MapPicker'), {
    ssr: false
})

// Services
import categoryRoute from '@/services/utsav/category'
import countryService from '@/services/location/country.services'
import stateService from '@/services/location/state.services'
import CityService from '@/services/location/city.service'
import areaService from '@/services/location/area.services'
import { searchForIcon } from '@iconify/utils'
import BannerRoute from '@/services/utsav/banner/bannerServices'
import { set } from 'date-fns'
import { toast } from 'react-toastify'
import manageBusinessService from '@/services/business/manageBusiness.service'
import { useAuth } from '@/contexts/AuthContext'

function AddModal({ open, getdata, handleClose }) {
    const [AddData, setAddData] = useState({
        category: '',
        validity: '',
        BusinessId: '',
        country: '',
        state: '',
        city: '',
        area: '',
        status: 'PENDING',
        latitude: null,
        longitude: null
    })

    const [formErrors, setFormErrors] = useState({});
    const [categoryTypes, setcategoryTypes] = useState([])
    const [country, setCountry] = useState([])
    const [state, setState] = useState([])
    const [allCitys, setcityes] = useState([])
    const [allArea, setAllArea] = useState([])
    const [selectedPosition, setSelectedPosition] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [isSearching, setIsSearching] = useState(false)
    const [image, setImage] = useState({
        webBanner: null,
        mobBanner: null,
    });
    const [inputValue, setInputValue] = useState('');
    const [BusinessData, setBusinessData] = useState([]);

    const { hasPermission } = useAuth();

    // Validation function
    const validateFields = (data) => {
        let errors = {};

        if (!data.category) errors.category = 'Category is required';
        if (!data.validity) errors.validity = 'Validity in Days is required';
        if (!data.latitude) errors.latitude = 'Please select a location on the map';
        if (!data.longitude) errors.longitude = 'Please select a location on the map';
        if (!data.country) errors.country = 'Country is required';
        if (!data.state) errors.state = 'State is required';
        if (!data.city) errors.city = 'City is required';
        if (!data.area) errors.area = 'Area is required';
        if (!data.BusinessId) errors.BusinessId = 'Business is required';
        if (!data.status) errors.status = 'Status is required';
        if (!image.mobBanner) errors.mobBanner = 'Mobile banner is required';
        if (!image.webBanner) errors.webBanner = 'Web banner is required';

        return errors;
    };

    // Fetch category data
    useEffect(() => {
        const getcategorydata = async () => {
            const response = await categoryRoute.getcategory()
            setcategoryTypes(response.data)
        }
        getcategorydata()
        countrys()
        business()
    }, [])

    // Fetch countries
    const countrys = async () => {
        const result = await countryService.getCountries()
        setCountry(result.data)
    }

    // Fetch states based on country
    const states = async (CountryId) => {
        const result = await stateService.getStateById(CountryId)
        setState(result.data)
        setAddData(prev => ({ ...prev, state: '', city: '', area: '' }))
        setFormErrors(prev => ({ ...prev, state: '', city: '', area: '' }))
    }

    // Fetch cities based on state
    const citys = async (stateId) => {
        const result = await CityService.getCityById(stateId)
        setcityes(result.data)
        setAddData(prev => ({ ...prev, city: '', area: '' }))
        setFormErrors(prev => ({ ...prev, city: '', area: '' }))
    }

    // Fetch areas based on city
    const area = async (cityId) => {
        const result = await areaService.getAreaById(cityId)
        setAllArea(result.data)
        setAddData(prev => ({ ...prev, area: '' }))
        setFormErrors(prev => ({ ...prev, area: '' }))
    }

    // Handle form field changes
    const handleChange = (e) => {
        const { name, value } = e.target
        setAddData(prev => ({ ...prev, [name]: value }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    // Handle map position selection
    const handleMapClick = (lat, lng) => {
        setSelectedPosition({ lat, lng })
        setAddData(prev => ({
            ...prev,
            latitude: lat,
            longitude: lng
        }))
        // Clear latitude/longitude errors when user selects a location
        setFormErrors(prev => ({
            ...prev,
            latitude: '',
            longitude: ''
        }))
    }

    // Handle location search
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value)
    }

    // Geocode search query to get coordinates
    const searchLocation = async () => {
        if (!searchQuery.trim()) return

        try {
            setIsSearching(true)
            const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=1`)
            const data = await response.json()

            if (data && data.length > 0) {
                const { lat, lon } = data[0]
                const latitude = parseFloat(lat)
                const longitude = parseFloat(lon)

                setSelectedPosition({ lat: latitude, lng: longitude })
                setAddData(prev => ({
                    ...prev,
                    latitude,
                    longitude
                }))
                // Clear latitude/longitude errors when location is found
                setFormErrors(prev => ({
                    ...prev,
                    latitude: '',
                    longitude: ''
                }))
            } else {
                setFormErrors(prev => ({
                    ...prev,
                    latitude: 'Location not found',
                    longitude: 'Location not found'
                }))
            }
        } catch (error) {
            console.error('Error searching for location:', error)
            setFormErrors(prev => ({
                ...prev,
                latitude: 'Error searching location',
                longitude: 'Error searching location'
            }))
        } finally {
            setIsSearching(false)
        }
    }

    // image upload handler
    const onchangeimage = async (e) => {
        const { name, files } = e.target;
        const image = {
            image: e.target.files[0]
        }
        const result = await Image.uploadImage(image)
        console.log(result)
        if (result.data.url) {
            setImage(prev => ({
                ...prev,
                [name]: result.data.url,
            }));
            // Clear error when file is selected
            if (formErrors[name]) {
                setFormErrors(prev => ({ ...prev, [name]: '' }))
            }
        }
    };

    // Handle form submission
    const handleSubmit = async () => {
        const errors = validateFields({ ...AddData, ...image });
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }


        const formData = new FormData();
        formData.append("category", AddData.category);
        formData.append("validity", AddData.validity);
        formData.append("latitude", AddData.latitude);
        formData.append("longitude", AddData.longitude);
        formData.append("country", AddData.country);
        formData.append("state", AddData.state);
        formData.append("city", AddData.city);
        formData.append("area", AddData.area);
        formData.append("status", AddData.status);
        // formData.append("BusinessId", AddData.BusinessId);
        formData.append("mobBanner", image.mobBanner);
        formData.append("webBanner", image.webBanner);

        try {
            const response = await BannerRoute.PostBanner(formData);
            console.log(response)
            if (response.success === true) {
                toast.success(response.message)
                getdata();
                handleClose()
                setAddData({});
                setImage({ webBanner: null, mobBanner: null });
                setFormErrors({});
            }
        } catch (error) {
            toast.error("Failed to add banner")
            console.error(error);
        }
    }

    // Fetch business data
    const business = async () => {
        const response = await manageBusinessService.getAllBusiness();
        setBusinessData(response.data);
    }

    // search
    const [SearchData, setSearchData] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const onSearch = (e) => {
        setSearchValue({ ...searchValue, [e.target.name]: e.target.value });
    }

    const handleSearch = async (searchValue) => {
        if (searchValue?.length >= 3) { // Only search when at least 3 characters are entered
            const response = await BannerRoute.getsearch({ search: searchValue });
            if (response.success === true) {
                setSearchData(response.data);
            }
        } else {
            setSearchData([]); // Clear results when search term is too short
        }
    };

    useEffect(() => { handleSearch() }, [searchValue]);

    const filter = createFilterOptions();

    return (
        <Dialog
            onClose={handleClose}
            aria-labelledby='customized-dialog-title'
            open={open}
            fullWidth
            maxWidth='md'
            PaperProps={{ sx: { overflow: 'visible' } }}
        >
            <DialogTitle id='customized-dialog-title'>
                <Typography variant='h5' component='span'>
                    Add Promotional Banner
                </Typography>
                <DialogCloseButton onClick={handleClose} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
            </DialogTitle>
            <DialogContent>
                <div className='flex justify-between my-2'>
                    <div >
                        <CustomTextField
                            className=' w-96'
                            select
                            name='category'
                            label='Utsav Category'
                            id='controlled-select'
                            value={AddData.category}
                            onChange={e => setAddData({ ...AddData, category: e.target.value })}
                            error={!!formErrors.category}
                            helperText={formErrors.category}
                        >
                            {[...new Map(categoryTypes.map(item => [item.categoryname, item])).values()]
                                .filter(type => type.status === 'ACTIVE')
                                .map(type => (
                                    <MenuItem key={type._id} value={type._id}>
                                        {type.categoryname}
                                    </MenuItem>
                                ))}
                        </CustomTextField>
                    </div>


                    <CustomTextField
                        className='w-96'
                        name='validity'
                        type="number"
                        inputProps={{ min: 0 }}
                        label='Validity in Days'
                        value={AddData.validity}
                        onChange={handleChange}
                        error={!!formErrors.validity}
                        helperText={formErrors.validity}
                    />
                </div>

                <div className='flex justify-between'>
                    {/* Web thumbnail section */}
                    <div>
                        <label htmlFor='webBanner' className='text-sm'>
                            Web Banner Image
                        </label>
                        <div>
                            <Button
                                variant='outlined'
                                component='label'
                                className='w-96'
                                error={!!formErrors.webBanner}
                            >
                                Upload File
                                <input type='file' hidden name='webBanner' onChange={onchangeimage} />
                            </Button>
                            {image.webBanner && (
                                <Typography variant='body2' className='mt-2 text-green-700 truncate inline-block w-96 align-bottom '>
                                    Selected: {image.webBanner}
                                </Typography>
                            )}
                            {formErrors.webBanner && (
                                <Typography variant='body2' color="error">
                                    {formErrors.webBanner}
                                </Typography>
                            )}
                        </div>
                    </div>

                    <div>
                        <label htmlFor='mobbanner' className='text-sm'>
                            Mob Banner Image
                        </label>
                        <div>
                            <Button
                                variant='outlined'
                                component='label'
                                className='w-96'
                                error={!!formErrors.mobBanner}
                            >
                                Upload File
                                <input type='file' hidden name='mobBanner' onChange={onchangeimage} />
                            </Button>

                            {image.mobBanner && (
                                <Typography variant='body2' className='mt-2 text-green-700 truncate inline-block w-52 align-bottom'>
                                    Selected: {image.mobBanner}
                                </Typography>
                            )}
                            {formErrors.mobBanner && (
                                <Typography variant='body2' color="error">
                                    {formErrors.mobBanner}
                                </Typography>
                            )}
                        </div>
                    </div>
                </div>
                {/* search */}
                <div className='flex justify-between my-2'>
                    <Autocomplete
                        className="w-96"
                        freeSolo
                        options={SearchData}
                        filterOptions={(options, state) => {
                            const input = state.inputValue.toLowerCase();
                            return options.filter((option) => {
                                const companyName = option.companyInfo?.companyName?.toLowerCase() || '';
                                const vendorId = option.vendorId?.toLowerCase() || '';
                                const phoneNo = option.contactInfo?.phoneNo?.toLowerCase() || '';
                                return (
                                    companyName.includes(input) ||
                                    vendorId.includes(input) ||
                                    phoneNo.includes(input)
                                );
                            });
                        }}

                        getOptionLabel={(option) =>
                            option.companyInfo?.companyName ||
                            option.vendorId ||
                            option.contactInfo?.phoneNo ||
                            ''
                        }
                        onInputChange={(event, newInputValue) => {
                            setInputValue(newInputValue);
                            handleSearch(newInputValue);
                        }}
                        onChange={(event, newValue) => {
                            if (newValue && newValue._id) {
                                setAddData(prev => ({
                                    ...prev,
                                    BusinessId: newValue._id
                                }));
                                setFormErrors(prev => ({ ...prev, BusinessId: '' }));
                            }
                        }}
                        renderInput={(params) => (
                            <CustomTextField
                                {...params}
                                className='w-96'

                                label="Search Business"
                                variant="outlined"
                                placeholder="Type at least 3 characters"
                            // error={!!formErrors.BusinessId}
                            // helperText={formErrors.BusinessId}
                            />
                        )}
                        renderOption={(props, option) => (
                            <li {...props} key={option._id}>
                                {option.companyInfo?.companyName} - {option.vendorId} - {option.contactInfo?.phoneNo}
                            </li>
                        )}
                        noOptionsText={
                            inputValue.length < 3
                                ? "Type at least 3 characters to search"
                                : "No businesses found"
                        }
                    />

                    {/*  */}

                    {/* <Grid size={{ xs: 12, md: 2 }}>
                        <CustomTextField id='form-props-search'
                            className='w-96'
                            label='Search field'
                            name='searchvalue'
                            onChange={onSearch}
                            type='search' />
                    </Grid> */}



                    <Grid item xs={6}>
                        <CustomTextField
                            select
                            className='w-96'
                            label="Country"
                            name='country'
                            value={AddData.country}
                            error={!!formErrors.country}
                            helperText={formErrors.country}
                            onChange={(e) => {
                                handleChange(e)
                                states(e.target.value)
                            }}
                        >
                            <MenuItem value='' disabled>Select Country</MenuItem>
                            {country.map((item) => (
                                <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                            ))}
                        </CustomTextField>
                    </Grid>
                </div>

                <div className='flex justify-between my-2'>
                    <Grid item xs={6}>
                        <CustomTextField
                            select
                            className='w-96'
                            label="State"
                            name='state'
                            value={AddData.state}
                            error={!!formErrors.state}
                            helperText={formErrors.state}
                            onChange={(e) => {
                                handleChange(e)
                                citys(e.target.value)
                            }}
                            disabled={!AddData.country}
                        >
                            <MenuItem value='' disabled>Select State</MenuItem>
                            {state.map((item) => (
                                <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                            ))}
                        </CustomTextField>
                    </Grid>

                    <Grid item xs={6}>
                        <CustomTextField
                            select
                            className='w-96'
                            label="City"
                            name='city'
                            value={AddData.city}
                            error={!!formErrors.city}
                            helperText={formErrors.city}
                            onChange={(e) => {
                                handleChange(e)
                                area(e.target.value)
                            }}
                            disabled={!AddData.state}
                        >
                            <MenuItem value='' disabled>Select City</MenuItem>
                            {allCitys.map((city) => (
                                <MenuItem key={city._id} value={city._id}>{city.name}</MenuItem>
                            ))}
                        </CustomTextField>
                    </Grid>
                </div>

                <div className='flex justify-between my-2'>
                    <Grid item xs={6}>
                        <CustomTextField
                            select
                            className='w-96'
                            label='Area'
                            name='area'
                            value={AddData.area}
                            error={!!formErrors.area}
                            helperText={formErrors.area}
                            onChange={handleChange}
                            disabled={!AddData.city}
                        >
                            <MenuItem value='' disabled>Select Area</MenuItem>
                            {allArea.map((area) => (
                                <MenuItem key={area._id} value={area._id}>{area.name}</MenuItem>
                            ))}
                        </CustomTextField>
                    </Grid>

                    <Grid size={{ xs: 12, md: 2 }}>
                        <CustomTextField
                            className='w-96'
                            id='location-search'
                            label='Search Location'
                            value={searchQuery}
                            onChange={handleSearchChange}
                            placeholder='Enter location name to find coordinates'
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            edge="end"
                                            onClick={searchLocation}
                                            disabled={isSearching || !searchQuery.trim()}
                                        >
                                            <i className='tabler-search' />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && searchQuery.trim()) {
                                    e.preventDefault()
                                    searchLocation()
                                }
                            }}
                        />
                    </Grid>
                </div>

                {/* Map at the bottom */}
                <div className='h-96 w-full border rounded-lg overflow-hidden mt-4'>
                    <MapWithNoSSR
                        onPositionSelect={handleMapClick}
                        initialPosition={selectedPosition}
                    />
                </div>

                <div className='flex justify-between my-2'>
                    <CustomTextField
                        className='w-96'
                        label='Latitude'
                        value={AddData.latitude || ''}
                        InputProps={{ readOnly: true }}
                        error={!!formErrors.latitude}
                        helperText={formErrors.latitude}
                    />
                    <CustomTextField
                        className='w-96'
                        label='Longitude'
                        value={AddData.longitude || ''}
                        error={!!formErrors.longitude}
                        helperText={formErrors.longitude}
                        InputProps={{ readOnly: true }}
                    />
                </div>

                <div>
                    <CustomTextField
                        select
                        className='w-96'
                        name='status'
                        label='Status'
                        value={AddData.status}
                        onChange={handleChange}
                        error={!!formErrors.status}
                        helperText={formErrors.status}
                    >
                        <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                        <MenuItem value='PENDING'>PENDING</MenuItem>
                    </CustomTextField>
                </div>
            </DialogContent>
            <DialogActions>

                <Button onClick={handleClose} variant='tonal' color='secondary'>
                    Cancel
                </Button>

                {hasPermission("utsav_promotional_banner:add") &&
                    <Button onClick={handleSubmit} variant='contained'>
                        Add Promotional Banner
                    </Button>
                }
                {/* {image.webBanner && image.mobBanner ?:
                    <Button onClick={handleSubmit} variant='contained' disabled>
                        Add Promotional Banner
                    </Button>
                } */}

            </DialogActions>
        </Dialog>
    )
}

export default AddModal
