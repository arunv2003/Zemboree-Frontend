'use client'

import { useEffect, useState } from 'react'
import { Card, Button, TextField, Paper, List, ListItem, ListItemText, Grid } from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'
import searchBusiness from '@/services/utsav/banner/HomeBannerServices'
import AddBankDetails from "@/services/business/manageBusiness.service"

const BankDetailsForm = ({ setModalOpen, getBankDetail, EditSelectedBanck }) => {

    console.log(EditSelectedBanck, "EditSelectedBanckEditSelectedBanck");



    const [vendorData, setVendorData] = useState([])
    const [showDropdown, setShowDropdown] = useState(false)
    const [loading, setLoading] = useState(false)
    const [inputValue, setInputValue] = useState('')

    const { control, handleSubmit, reset, formState: { errors } } = useForm({
        defaultValues: {
            businessSearchId: null,
            bankName: '',
            accountNumber: '',
            confirmAccountNumber: '',
            ifscCode: '',
            branchName: ''
        }
    })

    useEffect(() => {
        if (EditSelectedBanck) {
            reset({
                businessSearchId: EditSelectedBanck?._id || null,
                bankName: EditSelectedBanck?.banckDetails?.banckName || '',
                accountNumber: EditSelectedBanck?.banckDetails?.accountNumber || '',
                confirmAccountNumber: EditSelectedBanck?.banckDetails?.confirmAccountNumber || '',
                ifscCode: EditSelectedBanck?.banckDetails?.IFSCCode || '',
                branchName: EditSelectedBanck?.banckDetails?.branchName || ''
            })
        }
        setInputValue(EditSelectedBanck?.vendorId || null,)
    }, [EditSelectedBanck, reset])

    const fetchVendors = async (search) => {
        try {
            setLoading(true)
            const response = await searchBusiness.getsearch({ search }) // fetch all or first N
            setVendorData(response.data || [])
            setShowDropdown(true)
        } catch (err) {
            toast.error('Failed to fetch users')
        } finally {
            setLoading(false)
        }
    }

    const onSubmit = async (data) => {
        if (!data.businessSearchId) {
            toast.error('Please select a business')
            return
        }
        if (data.accountNumber !== data.confirmAccountNumber) {
            toast.error('Account numbers do not match')
            return
        }

        const bankDetails = {
            accountNumber: data?.accountNumber,
            confirmAccountNumber: data?.confirmAccountNumber,
            banckName: data?.bankName,
            IFSCCode: data?.ifscCode,
            branchName: data?.branchName
        }
        const businessId = data.businessSearchId
        const result = await AddBankDetails.addBusinessBankDetails(businessId, bankDetails)
        toast.success(result?.message)
        getBankDetail()
        setModalOpen(false)
        reset()
        setShowDropdown(false)
    }

    return (
        <Card className='p-4 shadow-none'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <Grid container spacing={6}>

                    {/* Business Selection */}
                    <Grid item xs={12} md={6}>
                        <Controller
                            name="businessSearchId"
                            control={control}
                            rules={{ required: true }}
                            render={({ field }) => (
                                <div style={{ position: 'relative' }}>
                                    <TextField
                                        fullWidth
                                        label="Select Business"
                                        placeholder="Type to search"
                                        value={inputValue} // display typed text or selected vendor name
                                        onChange={(e) => {
                                            setInputValue(e.target.value)
                                            fetchVendors(e.target.value)
                                            field.onChange(null) // reset selected business if typing
                                        }}
                                        onFocus={() => {
                                            if (vendorData.length > 0) setShowDropdown(true)
                                        }}
                                        error={!!errors.businessSearchId}
                                        helperText={errors.businessSearchId && 'Please select a business'}
                                    />

                                    {showDropdown && vendorData.length > 0 && (
                                        <Paper style={{ position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 999, maxHeight: 200, overflowY: 'auto' }}>
                                            <List>
                                                {vendorData.map((vendor) => (
                                                    <ListItem
                                                        button
                                                        key={vendor._id}
                                                        onClick={() => {
                                                            field.onChange(vendor._id) // store only ID
                                                            setInputValue(`${vendor.companyInfo?.companyName || ""} - ${vendor.vendorId}`) // display name
                                                            setShowDropdown(false)
                                                        }}
                                                    >
                                                        <ListItemText
                                                            primary={`${vendor.companyInfo?.companyName || ""} - ${vendor.vendorId}`}
                                                            secondary={vendor?.contactInfo?.phoneNo || ''}
                                                        />
                                                    </ListItem>
                                                ))}
                                            </List>
                                        </Paper>
                                    )}
                                </div>
                            )}
                        />

                    </Grid>

                    {/* Bank Name */}
                    <Grid item xs={12} md={6}>
                        <Controller
                            name="bankName"
                            control={control}
                            rules={{ required: true }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    fullWidth
                                    label="Bank Name"
                                    placeholder="Enter Bank Name"
                                    error={!!errors.bankName}
                                    helperText={errors.bankName && 'This field is required'}
                                />
                            )}
                        />
                    </Grid>

                    {/* Account Number */}
                    <Grid item xs={12} md={6}>
                        <Controller
                            name="accountNumber"
                            control={control}
                            rules={{ required: true }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    fullWidth
                                    label="Account Number"
                                    placeholder="Enter Account Number"
                                    error={!!errors.accountNumber}
                                    helperText={errors.accountNumber && 'This field is required'}
                                    onChange={(e) => field.onChange(e.target.value.replace(/\D/g, ''))}
                                    value={field.value || ''}
                                />
                            )}
                        />
                    </Grid>

                    {/* Confirm Account Number */}
                    <Grid item xs={12} md={6}>
                        <Controller
                            name="confirmAccountNumber"
                            control={control}
                            rules={{ required: true }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    fullWidth
                                    label="Confirm Account Number"
                                    placeholder="Re-enter Account Number"
                                    error={!!errors.confirmAccountNumber}
                                    helperText={errors.confirmAccountNumber && 'This field is required'}
                                    onChange={(e) => field.onChange(e.target.value.replace(/\D/g, ''))}
                                    value={field.value || ''}
                                />
                            )}
                        />
                    </Grid>

                    {/* IFSC Code */}
                    <Grid item xs={12} md={6}>
                        <Controller
                            name="ifscCode"
                            control={control}
                            rules={{ required: true }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    fullWidth
                                    label="IFSC Code"
                                    placeholder="Enter IFSC Code"
                                    inputProps={{ maxLength: 11 }}
                                    error={!!errors.ifscCode}
                                    helperText={errors.ifscCode && 'This field is required'}
                                />
                            )}
                        />
                    </Grid>

                    {/* Branch Name */}
                    <Grid item xs={12} md={6}>
                        <Controller
                            name="branchName"
                            control={control}
                            rules={{ required: true }}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    fullWidth
                                    label="Branch Name"
                                    placeholder="Enter Branch Name"
                                    error={!!errors.branchName}
                                    helperText={errors.branchName && 'This field is required'}
                                />
                            )}
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <Button type="submit" variant="contained" color="primary">
                            {EditSelectedBanck?.vendorId ? "Update Bank Details" : "Save Bank Details"}
                        </Button>
                    </Grid>

                </Grid>
            </form>
        </Card>
    )
}

export default BankDetailsForm
