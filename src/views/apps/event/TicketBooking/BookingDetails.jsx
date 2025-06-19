'use client'
import React from 'react'
import {
    Box, Typography, Grid, Card, CardContent,
    Table, TableBody, TableCell, TableHead, TableRow,
    Button, Chip
} from '@mui/material'
import PrintIcon from '@mui/icons-material/Print'

const BookingDetails = () => {
    const booking = {
        id: '66d68944cd1a1',
        event: 'Designer carrier conference',
        bookingDate: 'Tue, Sep 03, 2024 05:57am',
        startDate: 'Sat, Jan 17, 2026 10:18am',
        endDate: 'Sat, Jan 17, 2026 10:18pm',
        duration: '12h',
        discount: '0 USD',
        tax: '50.00 USD',
        customerPaid: '550 USD',
        commission: '25.00 USD',
        received: '475 USD',
        paidVia: 'PayPal',
        quantity: 9,
        paymentStatus: 'Completed',
        scanStatus: '4/9'
    }

    const billing = {
        name: 'Jone Doe',
        email: 'user@mail.com',
        phone: '202-555-0152',
        address: '33 Robin Covington Road, Rockingham, NC, 28339 United States',
        city: 'Rockingham',
        state: 'North Carolina',
        country: 'United States'
    }

    const organizer = {
        name: 'organizer',
        email: 'organizer@gmail.com',
        phone: '456 178929',
        address: 'Readsboro, North Carolina, United States',
        city: 'Readsboro',
        state: 'North Carolina',
        country: 'United States'
    }

    const tickets = [
        { name: 'Free Ticket (limited)', quantity: 1, price: '$0' },
        { name: 'Normal Ticket', quantity: 1, price: '$100' },
        { name: 'Normal Ticket', quantity: 1, price: '$100' },
        { name: 'All Tickets - Economy', quantity: 1, price: '$40' },
        { name: 'All Tickets - Economy', quantity: 1, price: '$40' },
        { name: 'All Tickets - Business', quantity: 1, price: '$50' }
    ]

    return (
        <Box p={3}>
            <Typography variant="h5" mb={2}>
                Booking Details
            </Typography>

            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1">Booking ID: #{booking.id}</Typography>
                <Button variant="contained" startIcon={<PrintIcon />}>
                    Print
                </Button>
            </Box>

            <Grid container spacing={2}>
                {/* Booking Summary */}
                <Grid item xs={12} md={6} lg={7}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Event: <Button variant="text">{booking.event}</Button>
                            </Typography>
                            <Grid container spacing={1}>
                                {[
                                    ['Booking Date', booking.bookingDate],
                                    ['Event Start Date', booking.startDate],
                                    ['Event End Date', booking.endDate],
                                    ['Duration', booking.duration],
                                    ['Coupon Discount', booking.discount],
                                    ['Tax (10%)', booking.tax + ' (Received by Admin)'],
                                    ['Customer Paid', booking.customerPaid],
                                    ['Commission (5%)', booking.commission + ' (Received by Admin)'],
                                    ['Received by Organization', booking.received],
                                    ['Paid Via', booking.paidVia],
                                    ['Quantity', booking.quantity],
                                    ['Payment Status', <Chip key={booking.id} label={booking.paymentStatus} color="success" size="small" />],
                                    ['Ticket Scan Status', booking.scanStatus]
                                ].map(([label, value], index) => (
                                    <React.Fragment key={index}>
                                        <Grid item xs={5}><Typography fontWeight="bold">{label} :</Typography></Grid>
                                        <Grid item xs={7}><Typography>{value}</Typography></Grid>
                                    </React.Fragment>
                                ))}
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Billing + Organizer */}
                <Grid item xs={12} md={6} lg={5}>
                    <Grid container spacing={2}>
                        <Grid item xs={12}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>Billing Details</Typography>
                                    {[
                                        ['Username', billing.name],
                                        ['Email', billing.email],
                                        ['Phone', billing.phone],
                                        ['Address', billing.address],
                                        ['City', billing.city],
                                        ['State', billing.state],
                                        ['Country', billing.country]
                                    ].map(([label, value], index) => (
                                        <Typography key={index}><strong>{label}:</strong> {value}</Typography>
                                    ))}
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6" gutterBottom>Organizer Details</Typography>
                                    {[
                                        ['Username', organizer.name],
                                        ['Email', organizer.email],
                                        ['Phone', organizer.phone],
                                        ['Address', organizer.address],
                                        ['City', organizer.city],
                                        ['State', organizer.state],
                                        ['Country', organizer.country]
                                    ].map(([label, value], index) => (
                                        <Typography key={index}><strong>{label}:</strong> {value}</Typography>
                                    ))}
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>

            {/* Tickets Table */}
            <Box mt={4}>
                <Typography variant="h6" gutterBottom>Tickets Info</Typography>
                <Card>
                    <CardContent>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell><strong>Ticket</strong></TableCell>
                                    <TableCell><strong>Quantity</strong></TableCell>
                                    <TableCell><strong>Price</strong></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {tickets.map((ticket, idx) => (
                                    <TableRow key={idx}>
                                        <TableCell>{ticket.name}</TableCell>
                                        <TableCell>{ticket.quantity}</TableCell>
                                        <TableCell>{ticket.price}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </Box>
        </Box>
    )
}

export default BookingDetails
