import React, { useState } from 'react';
import { Card, CardContent, Typography, Button, Table, TableBody, TableCell, TableRow, TableHead, Divider, FormControlLabel, Checkbox } from '@mui/material';
import { Grid } from '@mui/system';
import { CheckIcon } from 'lucide-react';
const BannerListingInvoice = ({ businessKeyword }) => {
    
    console.log(businessKeyword,'businessKeywordbusinessKeyword')
    const packages = [
        { name: 'Feature Package', description: "dd,mfdkjbjsjdhsdjasnduhs m", perDay: 5.00, days: 365, price: 1825 },
    ];

    const [isChecked, setIsChecked] = useState(false);

    const handleToggle = () => {
        setIsChecked(!isChecked);
        // Add invoice generation logic when toggled ON
        if (!isChecked) {
            console.log('Invoice generation initiated');
            // Your API call or logic here
        }
    };

    const subtotal = 3650;
    const tax = 492.75;
    const total = 6460;

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <Card elevation={3} className="mb-6 shadow-none">
                <CardContent>
                    <Table className="mb-6">
                        <TableHead>
                            <TableRow>
                                <TableCell className="font-bold">Package Name</TableCell>
                                <TableCell className="font-bold" align="right">Per Day Value</TableCell>
                                <TableCell className="font-bold" align="right">Total Days</TableCell>
                                <TableCell className="font-bold" align="right">Price</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {packages.map((pkg, index) => (
                                <TableRow key={index}>
                                    <TableCell>{pkg.name}</TableCell>
                                    <TableCell align="right">${pkg.perDay.toFixed(2)}</TableCell>
                                    <TableCell align="right">{pkg.days}</TableCell>
                                    <TableCell align="right">${pkg.price.toFixed(2)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    <Grid container spacing={2} className="mb-4 flex justify-end">
                        {/* <Grid size={{ xs: 12, md: 6 }}></Grid> */}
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
                            <Button
                                variant={isChecked ? 'contained' : 'outlined'}
                                color="primary"
                                startIcon={isChecked ? <CheckIcon /> : null}
                                onClick={handleToggle}
                                sx={{
                                    textTransform: 'none',
                                    transition: 'all 0.3s ease',
                                    fontWeight: isChecked ? 'bold' : 'normal'
                                }}
                            >
                                {isChecked ? 'Invoice Ready' : 'Generate Invoice'}
                            </Button>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </div>
    );
};

export default BannerListingInvoice;
