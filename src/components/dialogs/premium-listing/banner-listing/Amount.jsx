import React from 'react';
import { Card, CardContent, Typography, Button, Table, TableBody, TableCell, TableRow, TableHead, Divider, FormControlLabel, Checkbox } from '@mui/material';
import { Grid } from '@mui/system';

const BannerListingInvoice = () => {
    const packages = [
        { name: 'Feature Package', perDay: 5.00, days: 365, price: 1825 },
        { name: 'Ultimate Package', perDay: 10.00, days: 365, price: 3650 }
    ];

    const subtotal = 3650;
    const tax = 492.75;
    const total = 6460;

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <Card elevation={3} className="mb-6 shadow-none">
                <CardContent>
                    <Typography variant="h5" component="h1" className="font-bold mb-4">
                        Banner Listing ID: BAN-12578
                    </Typography>

                    <Divider className="my-4" />

                    <Table className="mb-6">
                        <TableHead>
                            <TableRow>
                                <TableCell className="font-bold">Package Name</TableCell>
                                <TableCell className="font-bold">Description</TableCell>
                                <TableCell className="font-bold" align="right">Per Day Value</TableCell>
                                <TableCell className="font-bold" align="right">Total Days</TableCell>
                                <TableCell className="font-bold" align="right">Price</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {packages.map((pkg, index) => (
                                <TableRow key={index}>
                                    <TableCell>{pkg.name}</TableCell>
                                    <TableCell></TableCell>
                                    <TableCell align="right">${pkg.perDay.toFixed(2)}</TableCell>
                                    <TableCell align="right">{pkg.days}</TableCell>
                                    <TableCell align="right">${pkg.price.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Grid container spacing={2} className="mb-4">
                        <Grid size={{ xs: 12, md: 6 }}></Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <div className="flex justify-between mb-2">
                                <Typography>Subtotal</Typography>
                                <Typography>${subtotal.toFixed(2)}</Typography>
                            </div>
                            <div className="flex justify-between mb-2">
                                <Typography>TAX 18%</Typography>
                                <Typography>${tax.toFixed(2)}</Typography>
                            </div>
                            <Divider className="my-2" />
                            <div className="flex justify-between mb-2 font-bold">
                                <Typography>Estimate Total (mr)</Typography>
                                <Typography>${total.toFixed(2)}</Typography>
                            </div>
                            <div className="flex justify-between mb-4">
                                <Typography>Round OFF</Typography>
                                <Typography>${total.toFixed(2)}</Typography>
                            </div>
                        </Grid>
                    </Grid>

                    <Divider className="my-4" />

                    <Grid container spacing={2} justifyContent="flex-end">
                        <Grid item>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        defaultChecked
                                        color="primary"
                                        sx={{ '& .MuiSvgIcon-root': { fontSize: 20 } }}
                                    />
                                }
                                label={
                                    <Button color="primary">
                                        Generate Invoice
                                    </Button>
                                }
                                labelPlacement="start"
                                sx={{
                                    margin: 0,
                                    '& .MuiFormControlLabel-label': {
                                        margin: 0
                                    }
                                }}
                            />
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </div>
    );
};

export default BannerListingInvoice;
