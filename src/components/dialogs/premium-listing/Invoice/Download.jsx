'use client';

import { useEffect, useRef, useState } from 'react';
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
import { toast } from 'react-toastify';

export default function DownloadInvoice() {
    const [openSidebar, setOpenSidebar] = useState(false);
    const handleOpenSidebar = () => setOpenSidebar(true);
    const handleCloseSidebar = () => setOpenSidebar(false);
    const [data, setData] = useState();

    const bannerId = useParams();
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        from: 'testing@gahmar.in',
        to: '',
        subject: 'Invoice of purchased Admin Templates',
        message: `Dear Queen Consolidated,\nThank you for your business, always a pleasure to work with you!\nWe have generated a new invoice in the amount of $95.59\nWe would appreciate payment of this invoice by 05/11/2021`,
    });
    const [selectedFile, setSelectedFile] = useState(null);
    const [fileName, setFileName] = useState("");
   

    console.log(data,"datadatadata");
    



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



    // const handleButtonClick = () => {
    //     fileInputRef.current.click(); // Trigger hidden file input
    // };

    
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    
    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setFileName(file.name)
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current.click();
    };

    const handleMail = async () => {
        const SubmitData = new FormData();
        SubmitData.append('to', formData.to);
        SubmitData.append('subject', formData.subject);
        SubmitData.append('message', formData.message);
        SubmitData.append("invoiceNumber", data?.InvoiceId)
        SubmitData.append("name", data?.basicDetails?.vendor?.companyInfo?.companyName)
        SubmitData.append('html', formData.message); // Optional, fallback
        if (selectedFile) {
            SubmitData.append('attachments', selectedFile);
        }
        try {
            const result = await BannerDetails.sendMail(SubmitData);
            console.log(result, "Mail Sent Response");
            toast.success(result.message)
            handleCloseSidebar()
        } catch (err) {
            console.error("Error sending mail:", err);
        }
    };


    return (
        <div className="bg-gray-50 min-h-screen">
            <Grid container spacing={2}>
                {/* Invoice Section */}
                <Grid size={{ xs: 12, md: 9 }}>
                    <Card id="print-section" className="shadow-lg">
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
                                        {data?.status==="INVOICED"&&<p className="font-semibold">{data?.InvoiceId}</p>}
                                        {data?.status==="PROPOSAL"&&<p className="font-semibold">{data?.PROPOSALId}</p>}
                                       {data?.status==="INVOICED"&& <p>
                                            Date Issued: <strong>{data?.invoiceDate ? new Date(data.invoiceDate).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric',
                                            }) : '-'}</strong>
                                        </p>}
                                        {data?.status==="PROPOSAL"&&<p>
                                            Date Issued: <strong>{data?.proposalDate ? new Date(data.invoiceDate).toLocaleDateString('en-IN', {
                                                day: '2-digit',
                                                month: 'short',
                                                year: 'numeric',
                                            }) : '-'}</strong>
                                        </p>}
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
                                Send To Email
                            </Button>
                            {/* <Button variant="outlined" color="inherit" fullWidth>
                                Download
                            </Button> */}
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

                    <TextField
                        fullWidth
                        label="From"
                        name="from"
                        value={formData.from}
                        disabled
                    />
                    <TextField
                        fullWidth
                        label="To"
                        name="to"
                        value={formData.to}
                        placeholder='abc@gmail.com'
                        onChange={handleChange}
                    />
                    <TextField
                        fullWidth
                        label="Subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                    />
                    <TextField
                        fullWidth
                        label="Message"
                        name="message"
                        multiline
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                    />
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf,image/*"
                        style={{ display: 'none' }}
                    />

                    <Button variant="text" size="small" onClick={handleButtonClick}>📎File Attached</Button>
                    {fileName && (
                        <div style={{ marginTop: "8px", fontSize: "0.9rem", color: "#555" }}>
                            Selected file: {fileName}
                        </div>
                    )}

                    <Stack direction="row" spacing={2}>
                        <Button variant="contained" onClick={handleMail}>Send</Button>
                        <Button variant="outlined" onClick={handleCloseSidebar}>Cancel</Button>
                    </Stack>
                </div>
            </Drawer>

            {/* Print-only styles */}
            <style jsx global>{`
  @media print {
    /* Hide everything */
    body * {
      visibility: hidden;
    }

    /* Show only the print section */
    #print-section,
    #print-section * {
      visibility: visible;
    }

    #print-section {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh; /* Limit to 1 page */
      overflow: hidden !important; /* Cut off rest */
      box-shadow: none !important;
      -webkit-box-shadow: none !important;
    }

    /* Optional scaling */
    html {
      zoom: 90%;
    }

    /* Prevent splitting */
    table, tr, td, th, div, p, h1, h2, h3, h4 {
      page-break-inside: avoid !important;
      break-inside: avoid !important;
    }

    /* Remove padding/margins */
    body {
      margin: 0 !important;
      padding: 0 !important;
      height: 100vh;
      overflow: hidden !important;
    }

    .min-h-screen {
      min-height: auto !important;
    }
  }
`}</style>




        </div>
    );
}
