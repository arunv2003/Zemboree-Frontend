'use client'

// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'

// Component Imports
import CustomTextField from '@core/components/mui/TextField'
import DialogCloseButton from '../DialogCloseButton'
import { useEffect, useState } from 'react'
import GoogleMapLocation from '@/views/apps/spritual/islam/mosque/components/GoogleMapLocation'
import countryService from '@/services/location/country.services'
import { MenuItem } from '@mui/material'
import stateService from '@/services/location/state.services'
import CityService from '@/services/location/city.service'


const AddContent = ({ open, handleClose, handleAdd, title, loading }) => {
    const [data, setData] = useState({ name: '', area: '', city: '', state: '', country: "", coordinates: { latitude: '', longitude: '' }, address: '' })
    const [errors, setErrors] = useState({ name: '', area: '', city: '', state: '', country: '', latitude: '', longitude: '', address: '' })
    const [countryList, setCountryList] = useState([])
    const [stateList, setStateList] = useState([])
    const [cityList, setCityList] = useState([])

    const getCountry = async () => {
        const result = await countryService.getCountries()
        setCountryList(result.data)
    }

    const getStatesbyId = async (CountryId) => {
        const result = await stateService.getStateById(CountryId)
        setStateList(result.data)
    }
    const getCityByStateId = async (stateId) => {
        const result = await CityService.getCityById(stateId)
        setCityList(result.data)
    }

    useEffect(() => {
        getCountry()
    }, [])



    const handleChange = (name, value) => {
        if (name === 'latitude' || name === 'longitude') {
            setData(prev => ({ ...prev, coordinates: { ...prev.coordinates, [name]: value } }))
            setErrors(prev => ({ ...prev, [name]: '' }))
            return;
        }
        //make sure doest not update coordinates
        setData(prev => ({ ...prev, [name]: value }))
        setErrors(prev => ({ ...prev, [name]: '' }))
    }

    const validate = () => {
        const newErrors = {}
        if (!data.name) newErrors.name = `Name is required`
        if (!data.area) newErrors.area = 'Area is required'
        if (!data.city) newErrors.city = 'City is required'
        if (!data.state) newErrors.state = 'State is required'
        if (!data.country) newErrors.country = 'Country is required'
        if (!data.coordinates.latitude) newErrors.latitude = 'Latitude is required'
        if (!data.coordinates.longitude) newErrors.longitude = 'Longitude is required'
        if (!data.address) newErrors.address = 'Address is required'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = () => {
        console.log(validate());

        if (validate()) {
            console.log('Submitting data:', data);

            handleAdd(data)
        }
    }


    return (
        <>
            <DialogContent className=' px-4 pt-0 sm:px-6 scrollable-content'>
                <CustomTextField
                    fullWidth
                    label={"Name"}
                    variant='outlined'
                    value={data.name}
                    onChange={e => handleChange('name', e.target.value)}
                    placeholder={`Enter Name`}
                    className='mb-4'
                    error={!!errors.name}
                    helperText={errors.name}
                />
                <CustomTextField
                    fullWidth
                    label={'Area'}
                    variant='outlined'
                    value={data.area}
                    onChange={e => handleChange('area', e.target.value)}
                    placeholder={`Enter Area`}
                    className='mb-4'
                    error={!!errors.area}
                    helperText={errors.area}
                />
                <CustomTextField
                    select
                    fullWidth
                    label="Country"
                    required
                    value={data.country}
                    onChange={e => { handleChange('country', e.target.value); getStatesbyId(e.target.value); }}
                    error={!!errors.country}
                    helperText={errors.country}
                    className='mb-4'
                    slotProps={{
                        select: {
                            displayEmpty: true,
                            renderValue: selected => {
                                if (selected === '') {
                                    return <p>Select Country</p>
                                }
                                const selectedItem = countryList.find(item => item._id === selected)
                                return selectedItem ? selectedItem.name : ''
                            }
                        }
                    }}
                >
                    {Array.isArray(countryList) &&
                        countryList.map((item) => (
                            <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                        ))}
                </CustomTextField>
                <CustomTextField
                    select
                    fullWidth
                    label="State"
                    value={data.state}
                    required
                    onChange={e => { handleChange('state', e.target.value); getCityByStateId(e.target.value); }}
                    error={!!errors.state}
                    className='mb-4'
                    helperText={errors.state}
                    slotProps={{
                        select: {
                            displayEmpty: true,
                            renderValue: selected => {
                                if (selected === '') {
                                    return <p>Select State</p>
                                }
                                const selectedItem = stateList.find(item => item._id === selected)
                                return selectedItem ? selectedItem.name : ''
                            }
                        }
                    }}
                >
                    {Array.isArray(stateList) &&
                        stateList.map((item) => (
                            <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                        ))}
                </CustomTextField>
                <CustomTextField
                    select
                    fullWidth
                    label="City"
                    required
                    value={data.city}
                    onChange={e => handleChange('city', e.target.value)}
                    error={!!errors.city}
                    className='mb-4'
                    helperText={errors.city}
                    slotProps={{
                        select: {
                            displayEmpty: true,
                            renderValue: selected => {
                                if (selected === '') {
                                    return <p>Select City</p>
                                }
                                const selectedItem = cityList.find(item => item._id === selected)
                                return selectedItem ? selectedItem.name : ''
                            }
                        }
                    }}
                >
                    {Array.isArray(cityList) &&
                        cityList.map((item) => (
                            <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                        ))}
                </CustomTextField>
                <GoogleMapLocation errors={errors} address={data.address} coordinates={data.coordinates} handleChange={handleChange} />

            </DialogContent >
            <DialogActions className='flex flex-col sm:flex-row sm:justify-end gap-3 px-4 pb-4 sm:px-6 sm:pb-6'>
                <Button type='submit' variant='contained' onClick={handleSubmit} disabled={loading}>
                    Create
                </Button>
                <Button onClick={handleClose} variant='outlined'>
                    Cancel
                </Button>
            </DialogActions>
        </>
    )
}

const EditContent = ({ handleClose, editData, handleUpdate, title, open }) => {
    console.log('EditContent editData:', editData);
    const [data, setData] = useState({ name: editData.name, area: editData.area, city: editData.city._id, state: editData.state._id, country: editData.country._id, coordinates: { latitude: editData.coordinates.latitude, longitude: editData.coordinates.longitude }, address: editData.address, status: editData.status })
    const [errors, setErrors] = useState({ name: '', area: '', city: '', state: '', country: '', latitude: '', longitude: '', address: '' })
    const [countryList, setCountryList] = useState([])
    const [stateList, setStateList] = useState([])
    const [cityList, setCityList] = useState([])

    const getCountry = async () => {
        const result = await countryService.getCountries()
        setCountryList(result.data)
    }

    const getStatesbyId = async (CountryId) => {
        const result = await stateService.getStateById(CountryId)
        setStateList(result.data)
    }
    const getCityByStateId = async (stateId) => {
        const result = await CityService.getCityById(stateId)
        setCityList(result.data)
    }

    useEffect(() => {
        getCountry()
        getStatesbyId(editData.country._id)
        getCityByStateId(editData.state._id)
    }, [])



    const handleChange = (name, value) => {
        if (name === 'latitude' || name === 'longitude') {
            setData(prev => ({ ...prev, coordinates: { ...prev.coordinates, [name]: value } }))
            setErrors(prev => ({ ...prev, [name]: '' }))
            return;
        }
        //make sure doest not update coordinates
        setData(prev => ({ ...prev, [name]: value }))
        setErrors(prev => ({ ...prev, [name]: '' }))
    }

    const validate = () => {
        const newErrors = {}
        if (!data.name) newErrors.name = `Name is required`
        if (!data.area) newErrors.area = 'Area is required'
        if (!data.city) newErrors.city = 'City is required'
        if (!data.state) newErrors.state = 'State is required'
        if (!data.country) newErrors.country = 'Country is required'
        if (!data.coordinates.latitude) newErrors.latitude = 'Latitude is required'
        if (!data.coordinates.longitude) newErrors.longitude = 'Longitude is required'
        if (!data.address) newErrors.address = 'Address is required'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = () => {
        console.log(validate());
        if (validate()) {
            console.log('Submitting data:', data);
            handleUpdate(data)
        }
    }


    return (
        <>
            <DialogContent className=' px-4 pt-0 sm:px-6 scrollable-content'>
                <CustomTextField
                    fullWidth
                    label={"Name"}
                    variant='outlined'
                    value={data.name}
                    onChange={e => handleChange('name', e.target.value)}
                    placeholder={`Enter Name`}
                    className='mb-4'
                    error={!!errors.name}
                    helperText={errors.name}
                />
                <CustomTextField
                    fullWidth
                    label={'Area'}
                    variant='outlined'
                    value={data.area}
                    onChange={e => handleChange('area', e.target.value)}
                    placeholder={`Enter Area`}
                    className='mb-4'
                    error={!!errors.area}
                    helperText={errors.area}
                />
                <CustomTextField
                    select
                    fullWidth
                    label="Country"
                    required
                    value={data.country}
                    onChange={e => { handleChange('country', e.target.value); getStatesbyId(e.target.value); }}
                    error={!!errors.country}
                    helperText={errors.country}
                    className='mb-4'
                    slotProps={{
                        select: {
                            displayEmpty: true,
                            renderValue: selected => {
                                if (selected === '') {
                                    return <p>Select Country</p>
                                }
                                const selectedItem = countryList.find(item => item._id === selected)
                                return selectedItem ? selectedItem.name : ''
                            }
                        }
                    }}
                >
                    {Array.isArray(countryList) &&
                        countryList.map((item) => (
                            <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                        ))}
                </CustomTextField>
                <CustomTextField
                    select
                    fullWidth
                    label="State"
                    value={data.state}
                    required
                    onChange={e => { handleChange('state', e.target.value); getCityByStateId(e.target.value); }}
                    error={!!errors.state}
                    className='mb-4'
                    helperText={errors.state}
                    slotProps={{
                        select: {
                            displayEmpty: true,
                            renderValue: selected => {
                                if (selected === '') {
                                    return <p>Select State</p>
                                }
                                const selectedItem = stateList.find(item => item._id === selected)
                                return selectedItem ? selectedItem.name : ''
                            }
                        }
                    }}
                >
                    {Array.isArray(stateList) &&
                        stateList.map((item) => (
                            <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                        ))}
                </CustomTextField>
                <CustomTextField
                    select
                    fullWidth
                    label="City"
                    required
                    value={data.city}
                    onChange={e => handleChange('city', e.target.value)}
                    error={!!errors.city}
                    className='mb-4'
                    helperText={errors.city}
                    slotProps={{
                        select: {
                            displayEmpty: true,
                            renderValue: selected => {
                                if (selected === '') {
                                    return <p>Select City</p>
                                }
                                const selectedItem = cityList.find(item => item._id === selected)
                                return selectedItem ? selectedItem.name : ''
                            }
                        }
                    }}
                >
                    {Array.isArray(cityList) &&
                        cityList.map((item) => (
                            <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
                        ))}
                </CustomTextField>
                <CustomTextField select onChange={e => handleChange('status', e.target.value)} fullWidth label='Mosque Status' defaultValue={data.status}>
                    <MenuItem value='ACTIVE'>
                        Active
                    </MenuItem>
                    <MenuItem value='INACTIVE'>
                        Inactive
                    </MenuItem>
                </CustomTextField>
                <GoogleMapLocation errors={errors} address={data.address} coordinates={data.coordinates} handleChange={handleChange} />

            </DialogContent>
            <DialogActions className='flex flex-col sm:flex-row sm:justify-end gap-3 px-4 pb-4 sm:px-6 sm:pb-6'>
                <Button variant='contained' onClick={handleSubmit}>
                    Update
                </Button>
                <Button variant='outlined' onClick={handleClose}>
                    Cancel
                </Button>
            </DialogActions>
        </>
    )
}

const IslamMosqueModal = ({ open, data, handleUpdate, handleAdd, handleClose, title, loading }) => {
    if (data === null) {
        console.log('IslamAudio data: ', data);
    }

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            closeAfterTransition={false}
            maxWidth='md'
            sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
        >
            <DialogCloseButton onClick={handleClose} disableRipple>
                <i className='tabler-x' />
            </DialogCloseButton>
            <DialogTitle variant='h4' className='text-left px-4 pt-6 sm:px-6'>
                {data ? `Edit ${title}` : `Add ${title}`}
            </DialogTitle>
            {data === null ? (
                <AddContent open={open} loading={loading} handleClose={handleClose} handleAdd={handleAdd} title={title} />
            ) : (
                <EditContent open={open} handleClose={handleClose} handleUpdate={handleUpdate} editData={data} title={title} />
            )}
        </Dialog>
    )
}

export default IslamMosqueModal;
