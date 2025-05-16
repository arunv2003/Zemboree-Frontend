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
import { IconButton, InputAdornment, MenuItem } from '@mui/material'
import Grid from '@mui/material/Grid2'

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

function EditModal({ Editopen, handleEditClose }) {
    const [EditData, setEditData] = useState({
        category: '',
        validity: '',
        link: '',
        country: '',
        state: '',
        city: '',
        area: '',
        status: 'ACTIVE',
        latitude: null,
        longitude: null
    })




    const [categoryTypes, setcategoryTypes] = useState([])
    const [country, setCountry] = useState([])
    const [state, setState] = useState([])
    const [allCitys, setcityes] = useState([])
    const [allArea, setAllArea] = useState([])
    const [selectedPosition, setSelectedPosition] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [isSearching, setIsSearching] = useState(false)

    // Fetch category data
    useEffect(() => {
        const getcategorydata = async () => {
            const response = await categoryRoute.getcategory()
            setcategoryTypes(response.data)
        }
        getcategorydata()
        countrys()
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
        setEditData(prev => ({ ...prev, state: '', city: '', area: '' }))
    }

    // Fetch cities based on state
    const citys = async (stateId) => {
        const result = await CityService.getCityById(stateId)
        setcityes(result.data)
        setEditData(prev => ({ ...prev, city: '', area: '' }))
    }

    // Fetch areas based on city
    const area = async (cityId) => {
        const result = await areaService.getAreaById(cityId)
        setAllArea(result.data)
        setEditData(prev => ({ ...prev, area: '' }))
    }

    // Handle form field changes
    const handleChange = (e) => {
        const { name, value } = e.target
        setEditData(prev => ({ ...prev, [name]: value }))
    }

    // Handle map position selection
    const handleMapClick = (lat, lng) => {
        setSelectedPosition({ lat, lng })
        setEditData(prev => ({
            ...prev,
            latitude: lat,
            longitude: lng
        }))
    }

    // Handle location search
    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value)
        console.log(searchQuery, "hiii")
    }

    // Geocode search query to get coordinates
    const searchLocation = async () => {
        if (!searchQuery.trim()) return

        try {
            setIsSearching(true)
            // Using Nominatim OpenStreetMap API for geocoding
            const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=1`)
            const data = await response.json()

            if (data && data.length > 0) {
                const { lat, lon } = data[0]
                const latitude = parseFloat(lat)
                const longitude = parseFloat(lon)

                // Update the map position and form data
                setSelectedPosition({ lat: latitude, lng: longitude })
                setEditData(prev => ({
                    ...prev,
                    latitude,
                    longitude
                }))
            } else {
                alert('Location not found. Please try a different search term.')
            }
        } catch (error) {
            console.error('Error searching for location:', error)
            alert('Error searching for location. Please try again.')
        } finally {
            setIsSearching(false)
        }
    }

    // Handle form submission
    const handleSubmit = () => {

        const { category, validity, latitude, longitude, country, state, status, city, area, link } = EditData
        const formData = new FormData();
        formData.append("category", category);
        formData.append("validity", validity);
        formData.append("latitude", latitude);
        formData.append("longitude", longitude);
        formData.append("country", country);
        formData.append("state", state);
        formData.append("city", city);
        formData.append("area", area);
        formData.append("status", status);
        formData.append("link", link);
        if (image) {

            formData.append("webBanner", image.webBanner);
            formData.append("mobBanner", image.mobBanner);
        }

        // console.log(formData, "heyyy")
        for (let [key, value] of formData.entries()) {
            console.log(`${key}: ${value}`);
        }



        // console.log('Form submitted:', EditData)
        // Add your submission logic here
        handleEditClose()
    }

    const [image, setImage] = useState({
        webBanner: null,
        mobBanner: null,
    });

    const onchangeimage = (e) => {
        const { name, files } = e.target;

        if (files && files.length > 0) {
            const file = files[0];
            console.log(`Selected ${name}:`, file); // ✅ Debug

            setImage(prev => ({
                ...prev,
                [name]: file,  // ✅ Save the File object
            }));
        }
        // console.log(image, "file")
    };



    return (
        <Dialog
            onClose={handleEditClose}
            aria-labelledby='customized-dialog-title'
            open={Editopen}
            fullWidth
            maxWidth='md'
            PaperProps={{ sx: { overflow: 'visible' } }}
        >
            <DialogTitle id='customized-dialog-title'>
                <Typography variant='h5' component='span'>
                    Edit
                </Typography>
                <DialogCloseButton onClick={handleEditClose} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
            </DialogTitle>
            <DialogContent>
                <div className='flex justify-between my-2'>
                    <CustomTextField
                        select
                        // fullWidth
                        className='w-96'
                        name='category'
                        label='Coupon Category'
                        value={EditData.category}
                        onChange={handleChange}
                    >
                        {[...new Map(categoryTypes.map(item => [item.categoryname, item])).values()].map(type => (
                            <MenuItem key={type._id} value={type.categoryname}>
                                {type.categoryname}
                            </MenuItem>
                        ))}
                    </CustomTextField>

                    <CustomTextField
                        className='w-96'
                        name='validity'
                        type="number"
                        inputProps={{ min: 0 }}
                        label='Validity in Days'
                        value={EditData.validity}
                        onChange={handleChange}
                    />

                </div>




                <div className='flex justify-between'>



                    {/* Web thumbnail section */}
                    <div>
                        <label htmlFor='webBanner' className='text-sm' >
                            Web Banner Image
                        </label>
                        <div >
                            <Button
                                variant='outlined'
                                component='label'

                                className='w-96' // Apply width to the visible button
                            >
                                Upload File
                                <input type='file' hidden name='webBanner' onChange={onchangeimage} />
                            </Button>
                            {/* ✅ Show selected file name */}
                            {image.webBanner && (
                                <Typography variant='body2' className='mt-2 text-green-700'>
                                    Selected: {image.webBanner.name}
                                </Typography>
                            )}
                        </div>
                    </div>


                    <div>
                        <label htmlFor='mobbanner' className='text-sm' >
                            Mob Banner Image
                        </label>
                        <div>
                            <Button
                                variant='outlined'
                                component='label'
                                className='w-96' // Apply width to the visible button
                            >
                                Upload File
                                <input type='file' hidden name='mobBanner' onChange={onchangeimage} />
                            </Button>
                            {/* ✅ Show selected file name */}
                            {image.mobBanner && (
                                <Typography variant='body2' className='mt-2 text-green-700'>
                                    Selected: {image.mobBanner.name}
                                </Typography>
                            )}
                        </div>
                    </div>
                </div>

                <div className='flex justify-between my-2'>


                    <CustomTextField
                        className='w-96'
                        name='link'
                        label='Redirect Link'
                        value={EditData.link}
                        onChange={handleChange}
                    />


                    <Grid item xs={6}>
                        <CustomTextField
                            select
                            // fullWidth
                            className='w-96'
                            label="Country"
                            name='country'
                            value={EditData.country}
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
                            // fullWidth
                            className='w-96 '
                            label="State"
                            name='state'
                            value={EditData.state}
                            onChange={(e) => {
                                handleChange(e)
                                citys(e.target.value)
                            }}
                            disabled={!EditData.country}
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
                            // fullWidth
                            className='w-96'
                            label="City"
                            name='city'
                            value={EditData.city}
                            onChange={(e) => {
                                handleChange(e)
                                area(e.target.value)
                            }}
                            disabled={!EditData.state}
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
                            // fullWidth
                            className='w-96'
                            label='Area'
                            name='area'
                            value={EditData.area}
                            onChange={handleChange}
                            disabled={!EditData.city}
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
                        value={EditData.latitude || ''}
                        InputProps={{ readOnly: true }}
                    />
                    <CustomTextField
                        // fullWidth
                        className='w-96'
                        label='Longitude'
                        value={EditData.longitude || ''}
                        InputProps={{ readOnly: true }}
                    />
                </div>

                <div>
                    <CustomTextField
                        select
                        className='w-96'
                        name='status'
                        label='Status'
                        value={EditData.status}
                        onChange={handleChange}
                    >
                        <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                        <MenuItem value='PENDING'>PENDING</MenuItem>
                    </CustomTextField>
                </div>


            </DialogContent>
            <DialogActions>
                <Button onClick={handleEditClose} variant='tonal' color='secondary'>
                    Cancel
                </Button>
                <Button onClick={handleSubmit} variant='contained'>
                    Save Location
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default EditModal
