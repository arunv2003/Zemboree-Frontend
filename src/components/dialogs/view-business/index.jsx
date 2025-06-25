'use client'

import { useState } from 'react'

// MUI Imports
import Grid from '@mui/material/Grid2'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import { Box, Tab, Tabs } from '@mui/material'

// Local Component
import DialogCloseButton from '../DialogCloseButton'

const ViewBusinessDetail = ({ open, setOpen, data }) => {
    const [activeTab, setActiveTab] = useState(0)
    const handleClose = () => {
        setOpen(false)
    }

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue)
    }

    return (
        <Dialog
            fullWidth
            open={open}
            onClose={handleClose}
            maxWidth='md'
            scroll='body'
            sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
        >
            <DialogCloseButton onClick={handleClose} disableRipple>
                <i className='tabler-x' />
            </DialogCloseButton>

            <DialogTitle variant='h4' className='text-center'>
                Business Details
            </DialogTitle>

            <DialogContent dividers>
                <Tabs value={activeTab} onChange={handleTabChange} variant='scrollable' scrollButtons='auto'>
                    {/* <Tab label='Basic Info' /> */}
                    <Tab label='Company Details' />
                    <Tab label='Contact Info' />
                    <Tab label='Location' />
                    <Tab label='Timing & Payment' />
                    <Tab label='Business Images' />
                    <Tab label='Social Link' />
                </Tabs>

                <Box sx={{ mt: 3 }}>
                    {/* Basic Info Tab */}
                    {/* {activeTab === 0 && (
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Vendor ID:</Typography>
                                <Typography variant='body2'>{data?.vendorId || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Status:</Typography>
                                <Typography variant='body2'>{data?.status || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Banker Name:</Typography>
                                <Typography variant='body2'>{data?.bankerName?.name || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Personalized URL:</Typography>
                                <Typography variant='body2'>{data?.url || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Created At:</Typography>
                                <Typography variant='body2'>{data?.createdAt ? new Date(data.createdAt).toLocaleString() : 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Updated At:</Typography>
                                <Typography variant='body2'>{data?.updatedAt ? new Date(data.updatedAt).toLocaleString() : 'N/A'}</Typography>
                            </Grid>
                        </Grid>
                    )} */}

                    {activeTab === 0 && data?.companyInfo && data?.contactInfo && (
                        <Grid container spacing={2}>
                            {/* Company Info Section */}
                            <Grid size={{ xs: 12 }}>
                                <Typography variant='h6' className='font-bold py-2' color='primary'>Company Information</Typography>
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Company Name:</Typography>
                                <Typography variant='body2'>{data.companyInfo.companyName || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Establish Year:</Typography>
                                <Typography variant='body2'>{data.companyInfo.establishYear || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Company CEO:</Typography>
                                <Typography variant='body2'>{data.companyInfo.companyCeo || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Business Nature:</Typography>
                                <Typography variant='body2'>{data.companyInfo.businessNature?.name || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Business Category:</Typography>
                                <Typography variant='body2'>{data.companyInfo.businessCategory?.name || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Business Subcategory:</Typography>
                                <Typography variant='body2'>{data.companyInfo.businessSubCategory?.name || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Number Of Employee:</Typography>
                                <Typography variant='body2'>{data.companyInfo.numberOfEmployee || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Business Legal Status:</Typography>
                                <Typography variant='body2'>{data.companyInfo.businessLegalStatus || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Company Website:</Typography>
                                <Typography variant='body2'>{data.companyInfo.companyWebsite || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>About Us:</Typography>
                                <Typography variant='body2'>{data.companyInfo.aboutUs || 'N/A'}</Typography>
                            </Grid>

                            {/* Divider between sections */}
                            <Grid size={{ xs: 12 }}>
                                <Divider sx={{ my: 2 }} />
                            </Grid>

                            {/* Contact Info Section */}
                            <Grid size={{ xs: 12 }}>
                                <Typography variant='h6' className='font-bold py-2' color='primary'>Contact Information</Typography>
                            </Grid>

                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Phone Number:</Typography>
                                <Typography variant='body2'>{data.contactInfo.phoneNo || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Email:</Typography>
                                <Typography variant='body2'>{data.contactInfo.email || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Home Landline:</Typography>
                                <Typography variant='body2'>{data.contactInfo.homeLandline || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Office Landline:</Typography>
                                <Typography variant='body2'>{data.contactInfo.officeLandline || 'N/A'}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>Toll Free Number:</Typography>
                                <Typography variant='body2'>{data.contactInfo.tollFreeNumber || 'N/A'}</Typography>
                            </Grid>

                            <Grid size={{ xs: 12 }}>
                                <Divider sx={{ my: 2 }} />
                            </Grid>

                            <Grid size={{ xs: 12 }}>
                                <Typography variant='h6' className='font-bold py-2' color='primary'>Personalized URL</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                <Typography className='font-bold' variant='body1' color='text.secondary'>URL:</Typography>
                                <Typography variant='body2'>{data?.url || 'N/A'}</Typography>
                            </Grid>
                        </Grid>
                    )}


                    {/* Contact Info Tab */}
                    {activeTab === 1 && data?.locationInfo && (
                        <Grid container spacing={2} direction='column'>

                            {/* Section: Location Info */}
                            <Grid size={{ xs: 12 }}>
                                <Typography variant='h6' gutterBottom>Location</Typography>
                            </Grid>

                            <Grid container spacing={2} >
                                <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                    <Typography className='font-bold' variant='body1' color='text.secondary'>Country:</Typography>
                                    <Typography variant='body2'>{data.locationInfo.country?.name || 'N/A'}</Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                    <Typography className='font-bold' variant='body1' color='text.secondary'>State:</Typography>
                                    <Typography variant='body2'>{data.locationInfo.state?.name || 'N/A'}</Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                    <Typography className='font-bold' variant='body1' color='text.secondary'>City:</Typography>
                                    <Typography variant='body2'>{data.locationInfo.city?.name || 'N/A'}</Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                    <Typography className='font-bold' variant='body1' color='text.secondary'>Area:</Typography>
                                    <Typography variant='body2'>{data.locationInfo.area?.name || 'N/A'}</Typography>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center'>
                                    <Typography className='font-bold' variant='body1' color='text.secondary'>Pincode:</Typography>
                                    <Typography variant='body2'>{data.locationInfo.pincode || 'N/A'}</Typography>
                                </Grid>
                            </Grid>

                            {/* Divider */}
                            <Grid item xs={12}>
                                <Divider />
                            </Grid>

                            {/* Section: Google Location */}
                            <Grid item xs={12}>
                                <Typography variant='h6' gutterBottom>Google Location</Typography>
                            </Grid>

                            {data.googleLocation ? (
                                <Grid container spacing={1} direction='column'>
                                    <Grid item className='flex gap-2 items-center'>
                                        <Typography className='font-bold' variant='body1' color='text.secondary'>Latitude:</Typography>
                                        <Typography variant='body2'>{data.googleLocation.latitude}</Typography>
                                    </Grid>
                                    <Grid item className='flex gap-2 items-center'>
                                        <Typography className='font-bold' variant='body1' color='text.secondary'>Longitude:</Typography>
                                        <Typography variant='body2'>{data.googleLocation.longitude}</Typography>
                                    </Grid>
                                    <Grid item className='flex gap-2 items-center'>
                                        <Typography className='font-bold' variant='body1' color='text.secondary'>Map URL:</Typography>
                                        <Typography variant='body2'>
                                            <a
                                                href={`https://www.google.com/maps?q=${data.googleLocation.latitude},${data.googleLocation.longitude}`}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                style={{ color: '#1976d2', textDecoration: 'underline' }}
                                            >
                                                View on Google Maps
                                            </a>
                                        </Typography>
                                    </Grid>
                                </Grid>
                            ) : (
                                <Grid item>
                                    <Typography variant='body2' color='text.secondary'>No Google location provided.</Typography>
                                </Grid>
                            )}
                        </Grid>
                    )}


                    {/* Business Hours */}
                    {activeTab === 2 && data?.businessHours && (
                        <Grid container spacing={2} direction="column">

                            <Grid item xs={12}>
                                <Typography variant='h6' gutterBottom>Business Hours</Typography>
                                <Grid container spacing={2}>
                                    {[...data.businessHours]
                                        .sort((a, b) => {
                                            const order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
                                            return order.indexOf(a.day) - order.indexOf(b.day);
                                        })
                                        .map((day, index) => (
                                            <Grid size={{ xs: 12, md: 6 }} key={index} className='flex gap-2 items-center'>
                                                <Typography className='font-bold' variant='body1' color='text.secondary'>
                                                    {day.day}:
                                                </Typography>
                                                <Typography variant='body2'>
                                                    {day.isClosed ? 'Closed' : `${day.openTime} - ${day.closeTime}`}
                                                </Typography>
                                            </Grid>
                                        ))}
                                </Grid>
                            </Grid>

                            {/* Divider */}
                            <Grid item xs={12}>
                                <Divider />
                            </Grid>

                            {/* Payment Options */}
                            <Grid item xs={12}>
                                <Typography variant='h6' gutterBottom>Payment Options</Typography>
                                <Grid container direction="row" spacing={1}>
                                    {data.paymentOptions?.methods?.length > 0 ? (
                                        data.paymentOptions?.methods.map((option, index) => (
                                            <Grid size={{ xs: 12, md: 6 }} className='flex gap-2 items-center' key={index}>
                                                <Typography variant='body2'>{option}</Typography>
                                            </Grid>
                                        ))
                                    ) : (
                                        <Typography variant='body2' color='text.secondary'>No payment options provided.</Typography>
                                    )}
                                </Grid>
                            </Grid>

                            {/* Banker Name */}
                            <Grid item xs={12}>
                                <Typography variant='h6' gutterBottom>Banker Name</Typography>
                                <Typography variant='body2'>{data.bankerName?.name || 'Not available'}</Typography>
                            </Grid>
                        </Grid>
                    )}

                    {/* Media Tab */}
                    {activeTab === 3 && (
                        <Grid container spacing={2}>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <div className='flex gap-2 items-center'>
                                    <Typography className='font-bold' variant='body1' color='text.secondary'>Logo:</Typography>
                                </div>
                                {data?.logo?.url ? (
                                    <img src={data.logo.url} alt='Logo' style={{ maxWidth: '200px', maxHeight: '200px', marginTop: '8px' }} />
                                ) : (
                                    <Typography variant='body2'>N/A</Typography>
                                )}
                            </Grid>
                            <Grid size={{ xs: 12, md: 6 }}>
                                <div className='flex gap-2 items-center'>
                                    <Typography className='font-bold' variant='body1' color='text.secondary'>Cover Image:</Typography>
                                </div>
                                {data?.coverImage?.url ? (
                                    <img src={data.coverImage.url} alt='Cover' style={{ maxWidth: '200px', maxHeight: '200px', marginTop: '8px' }} />
                                ) : (
                                    <Typography variant='body2'>N/A</Typography>
                                )}
                            </Grid>
                            <Grid item xs={12}>
                                <div className='flex gap-2 items-center'>
                                    <Typography className='font-bold' variant='body1' color='text.secondary'>Business Images:</Typography>
                                </div>
                                {data?.businessImages?.length > 0 ? (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '8px' }}>
                                        {data.businessImages.map((image, index) => (
                                            <img
                                                key={index}
                                                src={image.url}
                                                alt={`Business ${index + 1}`}
                                                style={{ maxWidth: '200px', maxHeight: '200px' }}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <Typography variant='body2'>N/A</Typography>
                                )}
                            </Grid>
                        </Grid>
                    )}

                    {activeTab === 4 && (
                        <Grid container spacing={2} direction="column">
                            {/* Social Media Links */}
                            {data.socialMediaLinks?.map((link, index) => (
                                <Grid ize={{ xs: 12, md: 6 }} key={link._id}>
                                    <div className='flex gap-2 items-center'>
                                        <Typography className='font-bold' variant='body1' color='text.secondary'>
                                            {link.platform.charAt(0).toUpperCase() + link.platform.slice(1)}:
                                        </Typography>
                                        <Typography variant='body2' color='primary'>
                                            <a href={link.url} target='_blank' rel='noopener noreferrer'>{link.url}</a>
                                        </Typography>
                                    </div>
                                </Grid>
                            ))}
                        </Grid>
                    )}

                </Box>
            </DialogContent>

            <DialogActions>
                <Button onClick={handleClose} variant='contained'>
                    Close
                </Button>
            </DialogActions>
        </Dialog >
    )
}

export default ViewBusinessDetail
