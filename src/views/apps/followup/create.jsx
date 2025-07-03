'use client'

import CustomTextField from "@/@core/components/mui/TextField"
import EmployeeService from "@/services/employee/EmployeeService"
import CouponRoute from "@/services/utsav/managecoupon/manage"
import { Autocomplete, Box, Typography } from "@mui/material"
import { Grid } from "@mui/system"
import { useState, useCallback } from "react"

// A simple debounce utility function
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
    const [formData, setformData] = useState({
        employeeId: "",
        location: {
            latitude: null,
            longitude: null,
        },
        meeting_with: "",
        decision_person_name: "",
        followup_followby: "",
        business_id: "",
        followup_label: "",
        isScheduled: false,
        next_followup_date: null,
    })
    const [businessDetails, setBusinessDetails] = useState([])
    const [employeeDetails, setEmployeeDetails] = useState([])
    const [inputValue, setInputValue] = useState('')
    const [selectedBusinessName, setSelectedBusinessName] = useState('');


    // This function will fetch the data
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

    // Create a debounced version of the search handler
    // useCallback ensures the debounced function is not recreated on every render
    const debouncedSearch = useCallback(debounce(handleSearch, 500), []); // 500ms delay

    return (
        <Box>
            <Typography variant="h3">Create Follow Up Meeting</Typography>
            <Box sx={{ mt: 2 }}>
                <Grid container spacing={4}>
                    {/* Form components will go here */}
                    <Grid item xs={12} sm={6}>
                        <CustomTextField
                            label="Meeting With"
                            fullWidth
                            placeholder="E.g. John Doe"
                            value={formData.meeting_with}
                            onChange={(e) => setformData(prev => ({ ...prev, meeting_with: e.target.value }))}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <CustomTextField
                            label="Decision Maker Name"
                            placeholder="E.g. John Doe"
                            fullWidth
                            value={formData.decision_person_name}
                            onChange={(e) => setformData(prev => ({ ...prev, decision_person_name: e.target.value }))}
                        />
                    </Grid>

                    {/* Container for the Autocomplete */}
                    <Grid item xs={12} sm={6}>
                        {formData.business_id && selectedBusinessName ? (
                            <Grid container alignItems="center" justifyContent="space-between" sx={{ p: 2, border: '1px solid #ccc', borderRadius: 1 }}>
                                <Typography variant="body1">
                                    Business Name: {selectedBusinessName}
                                </Typography>
                                <button onClick={() => {
                                    setformData(prev => ({ ...prev, business_id: '' }));
                                    setSelectedBusinessName('');
                                    setInputValue('');
                                    setBusinessDetails([]);
                                }} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                    <i className="tabler-x" />
                                </button>
                            </Grid>
                        ) : (
                            <Autocomplete
                                fullWidth
                                freeSolo
                                options={businessDetails}
                                filterOptions={(options) => options} // Disable client-side filtering
                                getOptionLabel={(option) =>
                                    typeof option === 'string'
                                        ? option
                                        : option.companyInfo?.companyName || option.vendorId || ''
                                }
                                onInputChange={(event, newInputValue) => {
                                    debouncedSearch(newInputValue); // Use the debounced search function
                                }}
                                onChange={(event, newValue) => {
                                    if (newValue && newValue._id) {
                                        setformData(prev => ({ ...prev, business_id: newValue._id }));
                                        setSelectedBusinessName(newValue.companyInfo?.companyName || '');
                                    }
                                }}
                                renderInput={(params) => (
                                    <CustomTextField
                                        {...params}
                                        label="Search Business"
                                        fullWidth
                                        className='w-80'
                                        variant="outlined"
                                        placeholder="Type at least 3 characters"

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
                        )}
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <CustomTextField
                            label="Decision Maker Name"
                            placeholder="E.g. John Doe"
                            fullWidth
                            value={formData.decision_person_name}
                            onChange={(e) => setformData(prev => ({ ...prev, decision_person_name: e.target.value }))}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Autocomplete
                            value={value}
                            onChange={(event, newValue) => {
                                setValue(newValue);
                            }}
                            
                            inputValue={inputValue}
                            onInputChange={(event, newInputValue) => {
                                setInputValue(newInputValue);
                            }}
                            id="controllable-states-demo"
                            options={options}
                            sx={{ width: 300 }}
                            renderInput={(params) => <TextField {...params} label="Controllable" />}
                        />
                    </Grid>
                </Grid>
            </Box>
        </Box>
    )
}

export default FollowUpMeetingCreate
