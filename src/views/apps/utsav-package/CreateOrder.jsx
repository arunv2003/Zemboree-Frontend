'use client'

import {
  Card,
  CardHeader,
  CardContent,
  MenuItem,
  TextField,
  Button,
  Box
} from '@mui/material'
import Grid from '@mui/material/Grid'
import { useState, useEffect } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'

import CustomTextField from '@/@core/components/mui/TextField'
import userRegister from '@/services/customers/createService'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import discountCode from '@/services/utsav-packages/discountCode.service'

const CreateOrder = () => {
  const router = useRouter()

  const [packageList, setPackageList] = useState([])
  const [discountList, setDiscountList] = useState([])

  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    getValues,
    formState: { errors }
  } = useForm({
    defaultValues: {
      selectedUser: '',
      selectedPackage: '',
      currentDate: new Date().toISOString().split('T')[0],
      expireDate: '',
      totalAmount: 0,
      discountCode: '',
      payableAmount: 0,
      paymentStatus: 'PENDING',
      orderCreatedBy: ''
    }
  })

  const selectedPackage = watch('selectedPackage')
  const discountCodeValue = watch('discountCode')
  const currentDate = watch('currentDate')

  const calculateExpireDate = (dateStr) => {
    const date = new Date(dateStr)
    date.setDate(date.getDate() + 2)
    return date.toISOString().split('T')[0]
  }

  useEffect(() => {
    setValue('expireDate', calculateExpireDate(currentDate))
  }, [currentDate, setValue])

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (user?.email || user?.mobile) {
      setValue('orderCreatedBy', user.email || user.mobile)
    }
  }, [setValue])

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await createUtsavPackage.getPackage()
        const packages = Array.isArray(res?.data) ? res.data : []
        setPackageList(packages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
      } catch {
        toast.error('Failed to fetch packages')
      }
    }

    const fetchDiscounts = async () => {
      try {
        const res = await discountCode.getDiscount()
        const discounts = Array.isArray(res?.data) ? res.data : []
        setDiscountList(discounts)
      } catch {
        toast.error('Failed to fetch discount codes')
      }
    }

    fetchPackages()
    fetchDiscounts()
  }, [])

  useEffect(() => {
    const pkg = packageList.find(p => p._id === selectedPackage)
    const baseAmount = pkg?.price || 0

    const discount = discountList.find(d => d.code === discountCodeValue)
    const discountValue = discount ? parseFloat(discount.discount || 0) : 0

    const finalAmount = parseFloat((baseAmount * (1 - discountValue / 100)).toFixed(2))

    setValue('totalAmount', baseAmount)
    setValue('payableAmount', finalAmount)
  }, [selectedPackage, discountCodeValue, packageList, discountList, setValue])

  const onSubmit = async formData => {
    try {
      const payload = {
        chooseUser: formData.selectedUser,
        choosePackage: formData.selectedPackage,
        validDate: formData.expireDate,
        totalAmount: Number(formData.totalAmount),
        payableAmount: Number(formData.payableAmount),
        paymentStatus: formData.paymentStatus,
        orderCreatedBy: formData.orderCreatedBy
      }

      const response = await userRegister.createUser(payload)
      toast.success(response?.message || 'Order created successfully')
      reset()
      router.push('/en/apps/orders/order-list')
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message || 'Order creation failed')
    }
  }

  const handleReset = () => {
    const today = new Date().toISOString().split('T')[0]
    reset({
      selectedUser: '',
      selectedPackage: '',
      currentDate: today,
      expireDate: calculateExpireDate(today),
      totalAmount: 0,
      discountCode: '',
      payableAmount: 0,
      paymentStatus: 'PENDING',
      orderCreatedBy: getValues('orderCreatedBy')
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Card sx={{ p: 4 }}>
        <CardHeader title='Create Order' />
        <CardContent>
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Controller
                name='selectedUser'
                control={control}
                rules={{ required: 'User is required' }}
                render={({ field }) => (
                  <TextField {...field} fullWidth label='User Email or Mobile' error={!!errors.selectedUser} helperText={errors.selectedUser?.message} />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name='selectedPackage'
                control={control}
                rules={{ required: 'Package is required' }}
                render={({ field }) => (
                  <TextField {...field} select fullWidth label='Choose Package' error={!!errors.selectedPackage} helperText={errors.selectedPackage?.message}>
                    <MenuItem value='' disabled>Select a package</MenuItem>
                    {packageList.map(pkg => (
                      <MenuItem key={pkg._id} value={pkg._id}>
                        {pkg.name} — ₹{pkg.price}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={6}>
              <Controller
                name='currentDate'
                control={control}
                render={({ field }) => (
                  <CustomTextField {...field} fullWidth label='Current Date' type='date' InputLabelProps={{ shrink: true }} />
                )}
              />
            </Grid>

            <Grid item xs={6}>
              <Controller
                name='expireDate'
                control={control}
                render={({ field }) => (
                  <CustomTextField {...field} fullWidth label='Valid Until' type='date' disabled InputLabelProps={{ shrink: true }} />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name='totalAmount'
                control={control}
                render={({ field }) => (
                  <CustomTextField {...field} fullWidth label='Total Amount' type='number' disabled sx={{ '& .MuiInputBase-input': { color: 'red', fontWeight: 'bold' } }} />
                )}
              />
            </Grid>

            <Grid item xs={8}>
              <Controller
                name='discountCode'
                control={control}
                render={({ field }) => (
                  <TextField {...field} select fullWidth label='Discount Code'>
                    <MenuItem value=''>Select Discount Code</MenuItem>
                    {discountList.map((discount, idx) => (
                      <MenuItem key={discount._id || idx} value={discount.code}>
                        {discount.code} — {discount.discount}%
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={4}>
              <Button
                fullWidth
                variant='contained'
                disabled={!discountCodeValue}
                sx={{ height: '56px' }}
                onClick={() => {
                  const code = getValues('discountCode')
                  if (!code) return toast.error('Please select a discount code')
                  const discount = discountList.find(d => d.code === code)
                  if (!discount) return toast.error('Invalid discount code')
                  toast.success('Discount applied successfully')
                }}
              >
                APPLY
              </Button>
            </Grid>

            <Grid item xs={12}>
              <Controller
                name='payableAmount'
                control={control}
                render={({ field }) => (
                  <CustomTextField {...field} fullWidth label='Payable Amount' type='number' disabled sx={{ '& .MuiInputBase-input': { fontWeight: 'bold' } }} />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name='paymentStatus'
                control={control}
                render={({ field }) => (
                  <TextField {...field} select fullWidth label='Payment Status' disabled>
                    <MenuItem value='PENDING'>Pending</MenuItem>
                    <MenuItem value='COMPLETED'>Completed</MenuItem>
                    <MenuItem value='FAILED'>Failed</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name='orderCreatedBy'
                control={control}
                render={({ field }) => (
                  <CustomTextField {...field} fullWidth label='Order Created By' disabled />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Box display='flex' justifyContent='flex-end' gap={2}>
                <Button type='submit' variant='contained'>Create</Button>
                <Button variant='outlined' onClick={handleReset}>Cancel</Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </form>
  )
}

export default CreateOrder
