// 'use client'

// import React from 'react'
// import { useForm } from 'react-hook-form'
// import vocherType from '@/services/utsav-packages/voucherTypeService'
// import { useRouter } from 'next/navigation'
// import { Button, Card, Typography, Box, Grid, Container } from '@mui/material'
// import CustomTextField from '@/@core/components/mui/TextField'
// import { toast } from 'react-toastify'
// import { useAuth } from '@/contexts/AuthContext'


// const CouponType = () => {
//   const router = useRouter()
//   const { hasPermission } = useAuth()
  

//   const {
//     register,
//     handleSubmit,
//     formState: { errors, isValid },
//     reset
//   } = useForm({
//     mode: 'onChange'
//   })

//   const onSubmit = async formData => {
//     try {
//       const response = await vocherType.createVocher(formData)

//       toast.success('Voucher Type Created Successfully')
//       reset()

//       router.push('/en/apps/utsav-package/voucher-list')
//     } catch (error) {
//       console.error('Submit error:', error)

//       const errorMessage = error.response?.data?.message || error.message || 'Failed to create voucher type'
//       toast.error(errorMessage)
//     }
//   }

//   return (
//     <Container maxWidth='sm' sx={{ mt: 4, mb: 4 }}>
//       <Card sx={{ p: 3 }}>
//         <Typography variant='h5' sx={{ mb: 3 }}>
//           Add New Voucher Type
//         </Typography>

//         <form onSubmit={handleSubmit(onSubmit)}>
//           <Grid container spacing={2} alignItems='center'>
//             <Grid item xs={12} sm={8}>
//               <CustomTextField
//                 fullWidth
//                 label='Enter Voucher Type'
//                 {...register('voucherType', { required: 'Voucher type is required' })}
//                 placeholder='ENTER DISCOUNT CODE'
//                 error={!!errors.voucherType}
//                 helperText={errors.voucherType?.message}
//               />
//             </Grid>

//             <Grid item xs={12} sm={4}>
//               <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
//                <Button
//                   variant='contained'
//                   type='submit'
//                   disabled={!isValid}
//                   sx={{
//                     height: '40px',
//                     minWidth: '100%',
//                     whiteSpace: 'nowrap',
//                     mt: 4
//                   }}
//                 >
//                   Add Voucher Type
//                 </Button>
//               </Box>
//             </Grid>
//           </Grid>
//         </form>
//       </Card>
//     </Container>
//   )
// }

// export default CouponType
