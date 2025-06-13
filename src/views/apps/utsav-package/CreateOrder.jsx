'use client'

import { Card, CardHeader, CardContent, MenuItem, TextField, Button, Autocomplete, Box } from '@mui/material'
import Grid from '@mui/material/Grid'

import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import CustomTextField from '@/@core/components/mui/TextField'
import createUtsavService from '@/services/utsav-packages/createUtsavService'

// import userService from '@/services/user/userService'

import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

const CreateOrder = () => {
    const router = useRouter()
    const [userList, setUserList] = useState([])
    const [packageList, setPackageList] = useState([])
    const [totalAmount, setTotalAmount] = useState(700)
    const [payableAmount, setPayableAmount] = useState(700)
    const [discountCode, setDiscountCode] = useState('')
    const [isDiscountApplied, setIsDiscountApplied] = useState(false)

    const {
        control,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors }
    } = useForm({
        defaultValues: {
            selectedUser: '',
            selectedPackage: '',
            currentDate: new Date().toISOString().split('T')[0],
            expireDate: '',
            totalAmount: 700,
            discountCode: '',
            payableAmount: 700,
            paymentStatus: 'Pending',
            orderCreatedBy: ''
        }
    })

    const selectedPackage = watch('selectedPackage')


    // Update total amount and payable amount when package changes
    useEffect(() => {
        if (selectedPackage) {
            const packageData = packageList.find(pkg => pkg.id === selectedPackage)
            if (packageData) {
                const amount = packageData.price || 700
                setTotalAmount(amount)
                setValue('totalAmount', amount)

                // Recalculate payable amount if discount is applied
                if (isDiscountApplied) {
                    // Apply existing discount logic
                    const discountedAmount = calculateDiscountedAmount(amount, discountCode)
                    setPayableAmount(discountedAmount)
                    setValue('payableAmount', discountedAmount)
                } else {
                    setPayableAmount(amount)
                    setValue('payableAmount', amount)
                }
            }
        }
    }, [selectedPackage, packageList, isDiscountApplied, discountCode, setValue])

    const calculateDiscountedAmount = (amount, code) => {

        if (code === 'SAVE10') {
            return amount * 0.9
        } else if (code === 'SAVE20') {
            return amount * 0.8
        }
        return amount
    }

    const handleApplyDiscount = () => {
        if (discountCode.trim()) {
            const discountedAmount = calculateDiscountedAmount(totalAmount, discountCode)
            setPayableAmount(discountedAmount)
            setValue('payableAmount', discountedAmount)
            setIsDiscountApplied(true)
            toast.success('Discount applied successfully')
        } else {
            toast.error('Please enter a discount code')
        }
    }

    const onSubmit = async data => {
        try {
            const formData = new FormData()
            formData.append('userId', data.selectedUser)
            formData.append('packageId', data.selectedPackage)
            formData.append('currentDate', data.currentDate)
            formData.append('expireDate', data.expireDate)
            formData.append('totalAmount', data.totalAmount)
            formData.append('discountCode', data.discountCode)
            formData.append('payableAmount', data.payableAmount)
            formData.append('paymentStatus', data.paymentStatus)
            formData.append('orderCreatedBy', data.orderCreatedBy)

            const response = await createUtsavService.createUtsav(formData)
            toast.success(response.message || 'Order created successfully')
            reset()
            setDiscountCode('')
            setTotalAmount(700)
            setPayableAmount(700)
            setIsDiscountApplied(false)
            router.push(`/en/apps/orders/order-list`)
        } catch (error) {
            toast.error(error.message || 'Failed to create order')
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Card sx={{ p: 4 }}>
                <CardHeader title='Create Order' />
                <CardContent>
                    <Grid container spacing={4}>
                        {/* Choose User */}
                        <Grid item xs={12}>
                            <Controller
                                name='selectedUser'
                                control={control}
                                rules={{ required: 'User selection is required' }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        select
                                        fullWidth
                                        label='Choose User'
                                        error={!!errors.selectedUser}
                                        helperText={errors.selectedUser?.message}
                                    >
                                        <MenuItem value='' disabled>Select a user</MenuItem>
                                        {userList.map((user) => (
                                            <MenuItem key={user.id} value={user.id}>
                                                {user.name || user.email}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                )}
                            />
                        </Grid>

                        {/* Choose Package */}
                        <Grid item xs={12}>
                            <Controller
                                name='selectedPackage'
                                control={control}
                                rules={{ required: 'Package selection is required' }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        select
                                        fullWidth
                                        label='Choose Package'
                                        error={!!errors.selectedPackage}
                                        helperText={errors.selectedPackage?.message}
                                    >
                                        <MenuItem value='' disabled>Select a package</MenuItem>
                                        {packageList.map((pkg) => (
                                            <MenuItem key={pkg.id} value={pkg.id}>
                                                {pkg.name} - ${pkg.price}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                )}
                            />
                        </Grid>

                        {/* Valid Dates */}
                        <Grid item xs={6}>
                            <Controller
                                name='currentDate'
                                control={control}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        fullWidth
                                        label='Current Date'
                                        type='date'
                                        InputLabelProps={{ shrink: true }}
                                        disabled
                                    />
                                )}
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <Controller
                                name='expireDate'
                                control={control}
                                rules={{ required: 'Expire date is required' }}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        fullWidth
                                        label='Expire Date'
                                        type='date'
                                        InputLabelProps={{ shrink: true }}
                                        error={!!errors.expireDate}
                                        helperText={errors.expireDate?.message}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Total Amount */}
                        <Grid item xs={12}>
                            <Controller
                                name='totalAmount'
                                control={control}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        fullWidth
                                        label='Total Amount'
                                        type='number'
                                        disabled
                                        sx={{
                                            '& .MuiInputBase-input': {
                                                color: 'red',
                                                fontWeight: 'bold'
                                            }
                                        }}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Discount Code */}
                        <Grid item xs={8}>
                            <CustomTextField
                                fullWidth
                                label='Discount Code'
                                value={discountCode}
                                onChange={(e) => setDiscountCode(e.target.value)}
                                placeholder='Enter discount code'
                            />
                        </Grid>
                        <Grid item xs={4}>
                            <Button
                                variant='contained'
                                fullWidth
                                onClick={handleApplyDiscount}
                                disabled={!discountCode.trim()}
                                sx={{
                                    height: '45px', // Standard Material-UI input height
                                    fontSize: { xs: '12px', sm: '10px' },
                                    mt: 3 // Add top margin to align with input field (accounts for label space)
                                }}
                            >
                                APPLY
                            </Button>
                        </Grid>

                        {/* Payable Amount */}
                        <Grid item xs={12}>
                            <Controller
                                name='payableAmount'
                                control={control}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        fullWidth
                                        label='Payable Amount'
                                        type='number'
                                        disabled
                                        sx={{
                                            '& .MuiInputBase-input': {
                                                fontWeight: 'bold'
                                            }
                                        }}
                                    />
                                )}
                            />
                        </Grid>

                        {/* Payment Status */}
                        <Grid item xs={12}>
                            <Controller
                                name='paymentStatus'
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        select
                                        fullWidth
                                        label='Payment Status'
                                        disabled
                                    >
                                        <MenuItem value='Pending'>Pending</MenuItem>
                                        <MenuItem value='Completed'>Completed</MenuItem>
                                        <MenuItem value='Failed'>Failed</MenuItem>
                                    </TextField>
                                )}
                            />
                        </Grid>

                        {/* Order Created By */}
                        <Grid item xs={12}>
                            <Controller
                                name='orderCreatedBy'
                                control={control}
                                render={({ field }) => (
                                    <CustomTextField
                                        {...field}
                                        fullWidth
                                        label='Order Created By'
                                        disabled
                                        placeholder='This field auto-fills if employee is logged in'
                                    />
                                )}
                            />
                        </Grid>

                        {/* Buttons */}
                        <Grid item xs={12}>
                            <Box display='flex' justifyContent='flex-end' gap={2}>
                                <Button type='submit' variant='contained' size='large'>
                                    Create
                                </Button>
                                <Button
                                    variant='outlined'
                                    size='large'
                                    onClick={() => {
                                        reset()
                                        setDiscountCode('')
                                        setTotalAmount(700)
                                        setPayableAmount(700)
                                        setIsDiscountApplied(false)
                                    }}
                                >
                                    Cancel
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </form>
    )
}

export default CreateOrder
