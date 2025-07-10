import React, { useEffect, useState, useCallback } from 'react';
import { Card, CardContent, Typography, Button, Table, TableBody, TableCell, TableRow, TableHead, Divider, FormControlLabel, Checkbox } from '@mui/material';
import { Grid } from '@mui/system';
import { CheckIcon } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const BannerListingInvoice = ({ formData, getPrice, handlePreviousClick }) => {
    const KeywordPrice = Number(formData?.location?.totalPrice) || 0;
    const packageName = formData?.basicDetails?.FixedListing;
    const price = Number(formData?.basicDetails?.perDayPrice) || 0;
    const days = Number(formData?.basicDetails?.validity) || 0;
    
    const FixedKeywordprice = KeywordPrice * days;
    const totalPrice = price * days;
    const displayRoundedTotal = (totalPrice + FixedKeywordprice);

    const gstPercentage = 18;
    const gstAmount = ((displayRoundedTotal * gstPercentage) / 100);
    const totalPriceWithGST = displayRoundedTotal + gstAmount;
    const formattedGstAmount = gstAmount.toFixed(2);
    const decimalPart = formattedGstAmount.split('.')[1] || '00';

    let roundUpAmmount;
    if (Number(decimalPart) >= 50) { // Standard rounding would be >= 50 for cents
        roundUpAmmount = Math.ceil(totalPriceWithGST).toFixed(2);
    } else {
        roundUpAmmount = Math.floor(totalPriceWithGST).toFixed(2);
    }

    // State to manage button visual feedback after generation
    const [invoiceGenerated, setInvoiceGenerated] = useState(false);

    const priceData = {
        TAX18: gstAmount.toFixed(2), // Ensure GST is also 2 decimal places for consistency
        Subtotal: displayRoundedTotal.toFixed(2),
        RoundOFF: `0.${decimalPart}`, // Display only the decimal part for Round OFF
        EstimateTotal: roundUpAmmount
    };
    useEffect(() => {
        getPrice(priceData);
    }, [getPrice]); 

   

    const handleGenerateInvoice = useCallback(async () => {
        setInvoiceGenerated(false); // Reset visual state before generation

        const input = document.getElementById('invoice-content');
        if (!input) {
            console.error("Invoice content element not found!");
            return;
        }
        setTimeout(async () => {
            try {
                const canvas = await html2canvas(input, {
                    scale: 2,
                    useCORS: true, 
                    logging: true, 
                });

                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');

                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();

                const imgCanvasWidth = canvas.width;
                const imgCanvasHeight = canvas.height;
                const imgPdfHeight = (imgCanvasHeight * pdfWidth) / imgCanvasWidth;

                let heightLeft = imgPdfHeight;
                let position = 0;

                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgPdfHeight);
                heightLeft -= pdfHeight;

                while (heightLeft >= 0) {
                    position = heightLeft - imgPdfHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgPdfHeight);
                    heightLeft -= pdfHeight;
                }

                pdf.save('invoice.pdf');
                console.log("PDF generated and download initiated.");
                setInvoiceGenerated(true);
            } catch (error) {
                console.error("Error generating PDF:", error);
                
            }
        }, 100);
    }, []); 

    return (
        <div className="p-4 max-w-4xl mx-auto">
            {/* The element to be converted to PDF */}
            <div id="invoice-content" className="p-4"> 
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
                                <TableRow>
                                    <TableCell>{packageName}</TableCell>
                                    <TableCell align="right">₹ {price.toFixed(2)}</TableCell>
                                    <TableCell align="right">{days} days</TableCell>
                                    <TableCell align="right">₹ {totalPrice.toFixed(2)}</TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Fixed Keyword Price</TableCell>
                                    <TableCell align="right">₹ {KeywordPrice.toFixed(2)}</TableCell>
                                    <TableCell align="right">{days} days</TableCell>
                                    <TableCell align="right">₹ {FixedKeywordprice.toFixed(2)}</TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>

                        <Grid container spacing={2} className="mb-4 flex justify-end">
                            <Grid item xs={12} md={6}> {/* Use 'item' for Grid children */}
                                <div className="flex justify-between mb-2">
                                    <Typography>Subtotal</Typography>
                                    <Typography>₹ {displayRoundedTotal.toFixed(2)}</Typography>
                                </div>
                                <div className="flex justify-between mb-2">
                                    <Typography>TAX 18%</Typography>
                                    <Typography>₹ {gstAmount.toFixed(2)}</Typography>
                                </div>
                                <Divider className="my-2" />
                                <div className="flex justify-between mb-2 font-bold">
                                    <Typography>Round OFF</Typography>
                                    <Typography>₹ 0.{decimalPart}</Typography>
                                </div>
                                <div className="flex justify-between mb-4">
                                    <Typography>Estimate Total</Typography>
                                    <Typography>₹ {roundUpAmmount}</Typography>
                                </div>
                            </Grid>
                        </Grid>
                    </CardContent>
                </Card>
            </div> {/* End of invoice-content div */}

            <Divider className="my-4" />

            <Grid container spacing={2} justifyContent="flex-end">
                <Grid item> {/* Use 'item' for Grid children */}
                    <Button
                        variant={invoiceGenerated ? 'contained' : 'outlined'}
                        color="primary"
                        startIcon={invoiceGenerated ? <CheckIcon /> : null}
                        onClick={handleGenerateInvoice}
                        sx={{
                            textTransform: 'none',
                            transition: 'all 0.3s ease',
                            fontWeight: invoiceGenerated ? 'bold' : 'normal'
                        }}
                    >
                        {invoiceGenerated ? 'Invoice Ready' : 'Generate Invoice'}
                    </Button>
                </Grid>
            </Grid>
        </div>
    );
};

export default BannerListingInvoice;
