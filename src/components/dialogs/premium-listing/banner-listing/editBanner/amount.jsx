import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Button, Table, TableBody, TableCell, TableRow, TableHead, Divider, FormControlLabel, Checkbox } from '@mui/material';
import { Grid } from '@mui/system';
import { CheckIcon } from 'lucide-react';
import ProposalGenerateBanner from "@/services/premium-listing/banner.service"
import { toast } from 'react-toastify';


const EditBannerListingInvoice = ({ formData, getPrice, setOpen, getBanner, bannerId }) => {
    console.log(formData.status,"formDataformData");
    
    const packageName = formData?.basicDetails.bannerPackage
    const price = Number(formData?.basicDetails?.perDayPrice) || 0;
    const days = Number(formData?.basicDetails?.validity) || 0;
    const totalPrice = price * days;
    const totalPriceWithGST = totalPrice * 1.18;
    // Round to 2 decimal places (optional, for currency)
    const roundedTotal = Math.round(totalPriceWithGST * 100) / 100;
    const displayRoundedTotal = roundedTotal.toFixed(2);
    const originalPrice = totalPrice;
    const gstPercentage = 18;
    const gstAmount = ((originalPrice * gstPercentage) / 100).toFixed(2)



    let roundUpAmmount = roundedTotal

    const [isChecked, setIsChecked] = useState(false);
    const formatted = Number(gstAmount).toFixed(2); // Guarantees "111.60", "5.00", etc.
    const decimalPart = formatted.split('.')[1];
    // const decimalPart = gstAmount.toString().split('.')[1] || '00';

    if (decimalPart >= 6) {
        roundUpAmmount = Math.ceil(roundUpAmmount).toFixed(2) || '00'
    } else {

        roundUpAmmount = Math.floor(roundUpAmmount).toFixed(2) || '00'
    }

    

    const [priceData, setPriceData] = useState({
        TAX18: gstAmount || '',
        Subtotal: displayRoundedTotal || '',
        RoundOFF: decimalPart,
        EstimateTotal: roundUpAmmount || ''
    })

    useEffect(() => {
        getPrice(priceData)
    }, [])

    // console.log(roundedTotal)
    // console.log(originalPrice)
    // console.log(gstAmount)
    // console.log(decimalPart)
    // console.log(roundUpAmmount)


    const handleToggle = async () => {

        setIsChecked(!isChecked);
        const bannerIds = bannerId
        const data = {
            status: "PROPOSAL",
            proposalDate: new Date().toISOString()
        }
        const result = await ProposalGenerateBanner.proposalGenerate(bannerIds, data)
        toast.success(result.message)
        setOpen()
        getBanner()
    };

    useEffect(() => {
        if(formData.status==="PROPOSAL"){
            setIsChecked(true)
        }
    }, [formData?.status])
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

                            <TableRow >
                                <TableCell>{packageName}</TableCell>
                                <TableCell align="right">₹ {price}</TableCell>
                                <TableCell align="right">{days} days</TableCell>
                                <TableCell align="right">₹ {totalPrice}</TableCell>
                            </TableRow>

                        </TableBody>
                    </Table>

                    <Grid container spacing={2} className="mb-4 flex justify-end">
                        {/* <Grid size={{ xs: 12, md: 6 }}></Grid> */}
                        <Grid size={{ xs: 12, md: 6 }}>

                            <div className="flex justify-between mb-2">
                                <Typography>TAX 18%</Typography>
                                <Typography>₹ {gstAmount}</Typography>
                            </div>
                            <div className="flex justify-between mb-2">
                                <Typography>Subtotal</Typography>
                                <Typography>₹ {displayRoundedTotal}</Typography>
                            </div>
                            <Divider className="my-2" />
                            <div className="flex justify-between mb-2 font-bold">
                                <Typography>Round OFF</Typography>
                                <Typography>₹ 0.{decimalPart}</Typography>
                            </div>
                            <div className="flex justify-between mb-4">
                                <Typography>Estimate Total (mr)</Typography>
                                <Typography>₹ {roundUpAmmount}</Typography>
                            </div>
                        </Grid>
                    </Grid>

                    <Divider className="my-4" />

                    <Grid container spacing={2} justifyContent="flex-end">
                        {formData?.status!=="PROPOSAL"&&<Grid item>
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
                                {isChecked ? 'Proposal Ready' : 'Generate Proposal'}
                            </Button>
                        </Grid>}
                    </Grid>
                </CardContent>
            </Card>
        </div>
    );
};

export default EditBannerListingInvoice;
