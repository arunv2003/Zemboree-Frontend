'use client'

import CustomTextField from "@/@core/components/mui/TextField"
import EmployeeService from "@/services/employee/EmployeeService"
import FollowUpService from "@/services/follow-up/followupService"
import MeetingLabelService from "@/services/follow-up/meetingLabelService"
import CouponRoute from "@/services/utsav/managecoupon/manage"
import { Autocomplete, Box, Button, MenuItem, Typography, Grid, Paper } from "@mui/material"
import { useRouter } from "next/navigation"
import Script from 'next/script'
import { useState, useCallback, useEffect } from "react"
import { toast } from "react-toastify"
import { is } from "valibot"

const debounce = (func, delay) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
};

const FollowUpMeetingCreate = () => {
    const router = useRouter()
    const [formData, setformData] = useState({
        location: {
            latitude: '',
            longitude: '',
            address: ''
        },
        meeting_with: "",
        decision_person_name: "",
        followup_followby: "",
        business_id: "",
        followup_label: "",
        isScheduled: false,
        next_followup_note: "",
        next_followup_date: '',
        otp: ''
    })
    const [formErrors, setFormErrors] = useState({})
    const [businessDetails, setBusinessDetails] = useState([])
    const [employeeDetails, setEmployeeDetails] = useState([])
    const [inputValue, setInputValue] = useState('')
    const [employee_inputValue, setEmployeeInputValue] = useState('')
    const [address, setAddress] = useState('')
    const [isMapLoaded, setIsMapLoaded] = useState(false)
    const [meetingLabel, setMeetingLabel] = useState([])

    const validateForm = () => {
        const errors = {}
        if (!formData.meeting_with) errors.meeting_with = "Meeting with is required"
        if (!formData.decision_person_name) errors.decision_person_name = "Decision person name is required"
        if (!formData.followup_label) errors.followup_label = "Follow up label is required"
        if (!formData.business_id) errors.business_id = "Business is required"
        if (!formData.otp) errors.otp = "OTP is required"
        // if (formData.isScheduled && !formData.followup_followby) errors.followup_followby = "Follow up follow by is required if scheduled"
        if (formData.isScheduled && !formData.next_followup_note) errors.next_followup_note = "Next follow up note is required if scheduled"
        if (!formData.location.latitude || !formData.location.longitude) errors.location = { latitude: "Latitude is required", longitude: "Longitude is required" }
        if (formData.isScheduled && !formData.next_followup_date) errors.next_followup_date = "Next follow up date is required if scheduled"
        setFormErrors(errors)
        return Object.keys(errors).length === 0
    }

    const handleSearch = async (searchValue) => {
        if (searchValue?.length >= 3) {
            try {
                const response = await CouponRoute.getSearchBusiness({ search: searchValue })
                setBusinessDetails(response.data || [])
            } catch (error) {
                console.error("Failed to fetch business details:", error);
                setBusinessDetails([])
            }
        } else {
            setBusinessDetails([])
        }
    }

    const handleSearchEmployee = async (searchValue) => {
        if (searchValue?.length >= 3) {
            try {
                const response = await EmployeeService.getEmployeeDetailsByMobile({ search: searchValue })
                setEmployeeDetails(response.data || [])
            } catch (error) {
                console.error("Failed to fetch employee details:", error);
                setEmployeeDetails([])
            }
        } else {
            setEmployeeDetails([])
        }
    }

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        if (type === 'checkbox') {
            setformData(prev => ({ ...prev, [name]: checked }))
        } else if (name === 'latitude' || name === 'longitude') {
            setformData(prev => ({ ...prev, location: { ...prev.location, [name]: value } }))
        } else {
            setformData(prev => ({ ...prev, [name]: value }))
        }
        setFormErrors(prev => ({ ...prev, [name]: '' }))
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await MeetingLabelService.get()
                setMeetingLabel(response.data)
            } catch (error) {
                console.error('Error fetching data:', error)
            }
        }
        fetchData()
    }, [])

    const reverseGeocode = (lat, lng) => {
        if (!isMapLoaded) return Promise.reject('Google Maps not loaded yet')
        const geocoder = new window.google.maps.Geocoder()
        const latlng = { lat: parseFloat(lat), lng: parseFloat(lng) }

        return new Promise((resolve, reject) => {
            geocoder.geocode({ location: latlng }, (results, status) => {
                if (status === 'OK' && results[0]) {
                    resolve(results[0].formatted_address)
                } else {
                    reject('Geocoding failed')
                }
            })
        })
    }

    const handleUseCurrentLocation = () => {
        navigator.geolocation.getCurrentPosition(async position => {
            const lat = position.coords.latitude.toFixed(6)
            const lng = position.coords.longitude.toFixed(6)
            setformData(prev => ({ ...prev, location: { latitude: lat, longitude: lng } }))
            try {
                if (!isMapLoaded) {toast.error('Google Maps not loaded yet, Please retry of reload the page'); return}
                const address = await reverseGeocode(lat, lng)
                setformData(prev => ({ ...prev, location: { ...prev.location, address } }))
            } catch (error) {
                console.error('Failed to get address:', error)
            }
        })
    }

    const debouncedSearch = useCallback(debounce(handleSearch, 500), [])
    const debouncedSearchEmployee = useCallback(debounce(handleSearchEmployee, 500), [])

    const handleSubmit = async () => {
        if (!validateForm()) return
        //remove followup_followby  and next followup_date if not scheduled and next followup_date is not provided
        const bodyData = { ...formData }
        if (!bodyData.isScheduled) {
            delete bodyData.followup_followby
            delete bodyData.next_followup_date
        }
        if (bodyData.followup_followby === '') {
            delete bodyData.followup_followby
        }
        try {
            await FollowUpService.create(bodyData)
            router.back()
        } catch (error) {
            console.error("Failed to create follow up:", error)
        }
    }
    console.log("Form Data:", formData);
    return (
        <Box>
            <Script
                src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
                strategy="afterInteractive"
                onLoad={() => setIsMapLoaded(true)}
            />

            <Typography variant="h4" sx={{ mb: 4, textAlign: { xs: 'center', sm: 'left' } }}>
                Create Follow Up Meeting
            </Typography>
            
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                <Grid container spacing={3}>
                    <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField name="meeting_with" label="Meeting With" placeholder="E.g. John Doe" fullWidth value={formData.meeting_with} onChange={handleChange} error={Boolean(formErrors.meeting_with)} helperText={formErrors.meeting_with} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField name="decision_person_name" label="Decision Maker Name" placeholder="E.g. Jane Doe" fullWidth value={formData.decision_person_name} onChange={handleChange} error={Boolean(formErrors.decision_person_name)} helperText={formErrors.decision_person_name} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField name="latitude" label="Latitude" fullWidth value={formData.location.latitude} disabled error={Boolean(formErrors?.location?.latitude)} helperText={formErrors?.location?.latitude} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField name="longitude" label="Longitude" fullWidth value={formData.location.longitude} disabled error={Boolean(formErrors?.location?.longitude)} helperText={formErrors?.location?.longitude} />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <Button fullWidth variant="contained" onClick={handleUseCurrentLocation}>Use Current Location</Button>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField label="Current Address" fullWidth value={formData.location.address} disabled />
                    </Grid>
                    {formData.isScheduled && <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField name="next_followup_date" label="Next Follow Up Date" type="date" fullWidth value={formData.next_followup_date} onChange={handleChange} error={Boolean(formErrors.next_followup_date)} helperText={formErrors.next_followup_date} />
                    </Grid>}
                    {formData.isScheduled && <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField name="next_followup_note" label="Next Follow Up Note" fullWidth value={formData.next_followup_note} onChange={handleChange} error={Boolean(formErrors.next_followup_note)} helperText={formErrors.next_followup_note} />
                    </Grid>}
                    <Grid item xs={12} sm={6} md={3}>
                        <Autocomplete
                            options={businessDetails}
                            filterOptions={(x) => x}
                            getOptionLabel={(option) => typeof option === 'string' ? option : `${option.companyInfo?.companyName}` || option.vendorId || ''}
                            value={businessDetails.find(b => b._id === formData.business_id) || null}
                            onChange={(e, newVal) => setformData(prev => ({ ...prev, business_id: newVal?._id || '' }))}
                            inputValue={inputValue}
                            onInputChange={(e, newInputValue, reason) => {
                                setInputValue(newInputValue)
                                if (reason === 'input') {
                                    setFormErrors(prev => ({ ...prev, business_id: '' })) // Clear error when typing
                                    debouncedSearch(newInputValue)
                                }
                            }}
                            renderInput={(params) => <CustomTextField {...params} label="Search Business" placeholder="Type at least 3 characters" error={Boolean(formErrors.business_id)} helperText={formErrors.business_id} />}
                            renderOption={(props, option) => (
                                <li {...props} key={option._id}>
                                    {option.companyInfo?.companyName} - {option.vendorId}
                                </li>
                            )}
                            noOptionsText={inputValue.length < 3 ? "Type at least 3 characters to search" : "No businesses found"}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <input type="checkbox" name="isScheduled" checked={formData.isScheduled} onChange={handleChange} style={{ marginRight: 8 }} />
                            <Typography variant="body1">Is Scheduled?</Typography>
                        </label>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField name="followup_label" label="Follow Up Label" select fullWidth value={formData.followup_label} onChange={handleChange} error={Boolean(formErrors.followup_label)} helperText={formErrors.followup_label}>
                            {meetingLabel.map(label => (
                                <MenuItem key={label._id} value={label._id}>{label.name}</MenuItem>
                            ))}
                        </CustomTextField>
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Autocomplete
                            options={employeeDetails}
                            filterOptions={(x) => x}
                            getOptionLabel={(option) => typeof option === 'string' ? option : option.name || option.employee_id || ''}
                            value={employeeDetails.find(e => e._id === formData.followup_followby) || null}
                            onChange={(e, newVal) => setformData(prev => ({ ...prev, followup_followby: newVal?._id || '' }))}
                            inputValue={employee_inputValue}
                            onInputChange={(e, newInputValue, reason) => {
                                setEmployeeInputValue(newInputValue)
                                if (reason === 'input') {
                                    setFormErrors(prev => ({ ...prev, followup_followby: '' })) // Clear error when typing
                                    debouncedSearchEmployee(newInputValue)
                                }
                            }}
                            renderInput={(params) => <CustomTextField {...params} label="Followed By Employee" placeholder="Type at least 3 characters" error={Boolean(formErrors.followup_followby)} helperText={formErrors.followup_followby} />}
                            renderOption={(props, option) => (
                                <li {...props} key={option._id}>
                                    {option.name} - {option.employee_id}
                                </li>
                            )}
                            noOptionsText={employee_inputValue.length < 3 ? "Type at least 3 characters to search" : "No employees found"}
                        />
                    </Grid>

                    <Grid item xs={12} sm={6} md={3}>
                        <Button fullWidth variant="contained" onClick={()=> FollowUpService.sendOTP()}>Send OTP</Button>
                    </Grid>
                    <Grid item xs={12} sm={6} md={3}>
                        <CustomTextField name="otp" label="OTP" fullWidth value={formData.otp} onChange={handleChange} error={Boolean(formErrors.otp)} helperText={formErrors.otp} />
                    </Grid>
                    



                    <Grid item xs={12}>
                        <Button variant="contained" onClick={handleSubmit}>Create Follow Up</Button>
                    </Grid>
                </Grid>
            </Paper>
        </Box>
    )
}

export default FollowUpMeetingCreate
