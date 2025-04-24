import React, { useState } from 'react'
import CustomTextField from '@/@core/components/mui/TextField'
import { Button, Card, Box } from '@mui/material'
import { Grid } from '@mui/system'

const AddEmployee = ({ handleAddView }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
    })

    const [errors, setErrors] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
    })

    const validate = () => {
        let valid = true
        const newErrors = {
            name: '',
            email: '',
            phone: '',
            address: '',
        }

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required'
            valid = false
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required'
            valid = false
        }

        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone is required'
            valid = false
        }

        if (!formData.address.trim()) {
            newErrors.address = 'Address is required'
            valid = false
        }

        setErrors(newErrors)
        return valid
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!validate()) return

        console.log('Form submitted:', formData)
        handleAddView()
    }

    const handleChange = (field) => (e) => {
        setFormData({ ...formData, [field]: e.target.value })
        setErrors({ ...errors, [field]: '' }) // Clear error on change
    }

    return (
        <Card>
            <Box component="form" onSubmit={handleSubmit} sx={{ p: 2 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <CustomTextField
                            fullWidth
                            label="Name"
                            name="name"
                            placeholder="Enter Name"
                            value={formData.name}
                            onChange={handleChange('name')}
                            error={!!errors.name}
                            helperText={errors.name}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <CustomTextField
                            fullWidth
                            label="Email"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange('email')}
                            error={!!errors.email}
                            helperText={errors.email}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <CustomTextField
                            fullWidth
                            label="Phone"
                            name="phone"
                            placeholder="Enter Phone Number"
                            value={formData.phone}
                            onChange={handleChange('phone')}
                            error={!!errors.phone}
                            helperText={errors.phone}
                        />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <CustomTextField
                            fullWidth
                            label="Address"
                            name="address"
                            placeholder="Enter Address"
                            value={formData.address}
                            onChange={handleChange('address')}
                            error={!!errors.address}
                            helperText={errors.address}
                        />
                    </Grid>
                </Grid>

                <Button type="submit" variant="contained" color="primary" sx={{ mt: 3 }}>
                    Submit
                </Button>
            </Box>
        </Card>
    )
}

export default AddEmployee
