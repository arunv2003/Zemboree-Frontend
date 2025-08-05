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
import BannerDetails from "@/services/premium-listing/banner.service";

export default function DownloadInvoice() {
    const [openSidebar, setOpenSidebar] = useState(false);
    const handleOpenSidebar = () => setOpenSidebar(true);
    const handleCloseSidebar = () => setOpenSidebar(false);
    const [data, setData] = useState();

    const bannerId = useParams();

    useEffect(() => {
        const fetchBannerDetails = async () => {
            if (bannerId?.id) {
                const result = await BannerDetails.getDetails(bannerId.id);
                setData(result.data);
            }
        };
        fetchBannerDetails();
    }, [bannerId?.id]);

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Grid container spacing={2}>
                {/* Invoice Section */}
                <Grid size={{ xs: 12, md: 9 }}>
                    <Card id="print-section" className="shadow-xl">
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
                                        <p className="font-semibold">{data?.InvoiceId}</p>
                                        <p>
                                            Date Issued: <strong>{data?.invoiceDate ? new Date(data.invoiceDate).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric',
                                            }) : '-'}</strong>
                                        </p>
                                        {data?.status === "INVOICED" && <p className="font-semibold text-red-700">Unpaid</p>}
                                        {data?.status === "PAID" && <p className="font-semibold text-green-700">Paid</p>}
                                    </Grid>
                                </Grid>
                            }
                        />
                        <CardContent className="text-sm">
                            <Grid container spacing={4}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <h2 className="font-semibold text-gray-800">Invoice To:</h2>
                                    <p>{data?.basicDetails?.vendor?.companyInfo?.companyCeo}</p>
                                    <p>{data?.basicDetails?.vendor?.companyInfo?.companyName}</p>
                                    <p>{data?.basicDetails?.vendor?.locationInfo?.address}</p>
                                    <p>{data?.basicDetails?.vendor?.contactInfo?.phoneNo}</p>
                                    <p>{data?.basicDetails?.vendor?.contactInfo?.alternateNo}</p>
                                    <p>{data?.basicDetails?.vendor?.contactInfo?.email}</p>
                                </Grid>
                            </Grid>

                            <div className="mt-6 border border-gray-200 rounded-md overflow-hidden">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="p-3">Subscription</th>
                                            <th className="p-3">Per Day Price</th>
                                            <th className="p-3">Validity</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-t">
                                            <td className="p-3">{data?.BannerId}</td>
                                        </tr>
                                        <tr className="border-t">
                                            <td className="p-3">{data?.basicDetails?.bannerPackage}</td>
                                            <td className="p-3">₹ {data?.basicDetails?.perDayPrice}</td>
                                            <td className="p-3">{data?.basicDetails?.validity} Days</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <Grid container justifyContent="flex-end" className="mt-4">
                                <Grid item xs={12} md={4}>
                                    <div className="text-sm space-y-1">
                                        <div className="flex justify-between">
                                            <span>Subtotal: </span>
                                            <span>{data?.amount?.Subtotal}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>GST 18%: </span>
                                            <span>{data?.amount?.TAX18}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>RoundOFF:</span>
                                            <span>{data?.amount?.RoundOFF}0</span>
                                        </div>
                                        <div className="flex justify-between font-semibold text-gray-800">
                                            <span>Total:</span>
                                            <span>{data?.amount?.EstimateTotal}</span>
                                        </div>
                                    </div>
                                </Grid>
                            </Grid>

                            <div className="mt-6">
                                <p><span className="font-semibold">Salesperson: </span>{data?.invoiceBy?.firstName} {data?.invoiceBy?.lastName}</p>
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
                            <Button onClick={handlePrint} variant="outlined" color="inherit" fullWidth>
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

            {/* Print-only styles */}
            <style jsx global>{`
     @media print {
    body * {
      visibility: hidden;
    }

    #print-section, #print-section * {
      visibility: visible;
    }

    #print-section {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      page-break-inside: avoid;
      box-shadow: none !important;
      -webkit-box-shadow: none !important;
    }

    /* Remove shadows from all children */
    #print-section * {
      box-shadow: none !important;
      -webkit-box-shadow: none !important;
    }

    /* Optional compression */
    html {
      zoom: 90%;
    }

    table, tr, td, th, div, p, h1, h2, h3, h4 {
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }

    body {
      margin: 0;
      padding: 0;
    }
  }
           `}</style>



        </div>
    );
}
