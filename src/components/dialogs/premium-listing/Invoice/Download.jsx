'use client';

import { useEffect, useState } from 'react';
import {
    Card,
    CardContent,
    CardHeader,
    Button,
    Stack,
    Drawer,
    TextField,
} from '@mui/material';
import { Grid } from '@mui/system';
import Image from 'next/image';
import React from 'react';
import { useParams } from 'next/navigation';
import BannerDetails from "@/services/premium-listing/banner.service"

export default function DownloadInvoice() {
    const [openSidebar, setOpenSidebar] = useState(false);
    const handleOpenSidebar = () => setOpenSidebar(true);
    const handleCloseSidebar = () => setOpenSidebar(false);
    const [data, setData] = useState()

    console.log(data, "datadata");


    const bannerId = useParams()
    // console.log(bannerId?.id, 'ddddd');


    useEffect(() => {
        const fetchBannerDetails = async () => {
            if (bannerId?.id) {
                const result = await BannerDetails.getDetails(bannerId.id);
                setData(result.data)
            }
        };

        fetchBannerDetails();
    }, [bannerId?.id]);






    return (
        <div className="bg-gray-50 min-h-screen">
            <Grid container spacing={2} >
                {/* Invoice Section */}
                <Grid size={{ xs: 12, md: 9 }}>
                    <Card className="shadow-xl">
                        <CardHeader
                            title={
                                <Grid container justifyContent="space-between" alignItems="flex-start">
                                    <Grid size={{ xs: 12, md: 6 }}>
                                        <Grid container alignItems="center" spacing={1}>
                                            <Grid item>
                                                <Image
                                                    src="/images/MyLogo/SmallLogoHappening.png"
                                                    alt="Happening"
                                                    width={24}
                                                    height={30}
                                                />
                                            </Grid>
                                            <Grid item>
                                                <h1 className="text-2xl font-bold text-gray-800">GASPL</h1>
                                            </Grid>
                                        </Grid>
                                        <div className="mt-2 text-sm text-gray-600">
                                            <p>Office 149, 450 South Brand Brooklyn</p>
                                            <p>San Diego County, CA 91905, USA</p>
                                            <p>+1 (123) 456 7891, +44 (876) 543 2198</p>
                                        </div>
                                    </Grid>
                                    <Grid size={{ xs: 12, md: 6 }} textAlign="right">
                                        <p className="font-semibold">{data?.BannerId}</p>
                                        <p>
                                            Date Issued: <strong>{data?.invoiceDate ? new Date(data.invoiceDate).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric',
                                            }) : '-'}</strong>
                                        </p>

                                        {/* <p>Date Due: <strong>May 25, 2021</strong></p> */}
                                    </Grid>
                                </Grid>
                            }
                        />
                        <CardContent className="text-sm">
                            <Grid container spacing={4}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <h2 className="font-semibold text-gray-800">Invoice To:</h2>
                                    <p>Thomas Shelby</p>
                                    <p>Shelby Company Limited</p>
                                    <p>Small Heath, B10 0HF, UK</p>
                                    <p>718-986-6062</p>
                                    <p>peakyFBlinders@gmail.com</p>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <h2 className="font-semibold text-gray-800">Bill To:</h2>
                                    <p>Total Due: <strong>$12,110.55</strong></p>
                                    <p>Bank Name: American Bank</p>
                                    <p>Country: United States</p>
                                    <p>IBAN: ETD95476213874685</p>
                                    <p>SWIFT code: BR91905</p>
                                </Grid>
                            </Grid>

                            <div className="mt-6 border border-gray-200 rounded-md overflow-hidden">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="p-3">ITEM</th>
                                            <th className="p-3">DESCRIPTION</th>
                                            <th className="p-3">COST</th>
                                            <th className="p-3">PRICE</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-t">
                                            <td className="p-3">Vuexy Admin Template</td>
                                            <td className="p-3">HTML Admin Template</td>
                                            <td className="p-3">$32</td>
                                            <td className="p-3">$32.00</td>
                                        </tr>
                                        <tr className="border-t">
                                            <td className="p-3">Frest Admin Template</td>
                                            <td className="p-3">Angular Admin Template</td>
                                            <td className="p-3">$22</td>
                                            <td className="p-3">$22.00</td>
                                        </tr>
                                        <tr className="border-t">
                                            <td className="p-3">Apex Admin Template</td>
                                            <td className="p-3">HTML Admin Template</td>
                                            <td className="p-3">$17</td>
                                            <td className="p-3">$34.00</td>
                                        </tr>
                                        <tr className="border-t">
                                            <td className="p-3">Robust Admin Template</td>
                                            <td className="p-3">React Admin Template</td>
                                            <td className="p-3">$66</td>
                                            <td className="p-3">$66.00</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <Grid container justifyContent="flex-end" className="mt-4">
                                <Grid item xs={12} md={4}>
                                    <div className="text-sm space-y-1">
                                        <div className="flex justify-between">
                                            <span>Subtotal:</span>
                                            <span>$1800</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Discount:</span>
                                            <span>$28</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Tax:</span>
                                            <span>21%</span>
                                        </div>
                                        <div className="flex justify-between font-semibold text-gray-800">
                                            <span>Total:</span>
                                            <span>$1690</span>
                                        </div>
                                    </div>
                                </Grid>
                            </Grid>

                            <div className="mt-6">
                                <p><span className="font-semibold">Salesperson:</span> Alfie Solomons</p>
                                <p className="mt-2 text-gray-600">Thanks for your business</p>
                            </div>

                            <div className="mt-6 border-t pt-4 text-gray-500 text-xs">
                                <p><strong>Note:</strong> It was a pleasure working with you and your team. We hope you will keep us in mind for future freelance projects. Thank You!</p>
                            </div>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Sidebar Section */}
                <Grid size={{ xs: 12, md: 3 }}>
                    <div className="sticky top-20 bg-white p-4 rounded-lg shadow-md space-y-3">
                        <Stack direction="column" spacing={2}>
                            <Button variant="contained" color="primary" fullWidth onClick={handleOpenSidebar}>
                                Send Invoice
                            </Button>
                            <Button variant="outlined" color="inherit" fullWidth>
                                Download
                            </Button>
                            <Button variant="outlined" color="inherit" fullWidth>
                                Print
                            </Button>
                        </Stack>
                    </div>
                </Grid>
            </Grid>

            {/* Sidebar Drawer */}
            <Drawer anchor="right" open={openSidebar} onClose={handleCloseSidebar}>
                <div className="w-[500px] p-6 space-y-4">
                    <h2 className="text-lg font-semibold">Send Invoice</h2>
                    <TextField fullWidth label="From" defaultValue="shelbyCompany@email.com" />
                    <TextField fullWidth label="To" defaultValue="qConsolidated@email.com" />
                    <TextField fullWidth label="Subject" defaultValue="Invoice of purchased Admin Templates" />
                    <TextField
                        fullWidth
                        label="Message"
                        multiline
                        rows={6}
                        defaultValue={`Dear Queen Consolidated,\nThank you for your business, always a pleasure to work with you!\nWe have generated a new invoice in the amount of $95.59\nWe would appreciate payment of this invoice by 05/11/2021`}
                    />
                    <Button variant="text" size="small">📎 Invoice Attached</Button>
                    <Stack direction="row" spacing={2}>
                        <Button variant="contained" onClick={handleCloseSidebar}>Send</Button>
                        <Button variant="outlined" onClick={handleCloseSidebar}>Cancel</Button>
                    </Stack>
                </div>
            </Drawer>
        </div>
    );
}
