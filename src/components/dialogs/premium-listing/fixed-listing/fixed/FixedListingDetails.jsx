import { Box, Card, CardContent, CardMedia, Divider, Typography } from "@mui/material"
import { Grid } from "@mui/system"
import FixedListingDetails from "@/services/premium-listing/fixedListing.service"
import { useEffect, useState } from "react";
import dayjs from 'dayjs'

const FixedListingDetail = ({ FixedListing }) => {


    const [FixedListingData, setFixedListingData] = useState()
    useEffect(() => {
        setFixedListingData(FixedListing)
    }, [FixedListing])


    const getSingleFixedListing = async (FixedListing) => {
        const result = await FixedListingDetails.getSingleFixedListing(FixedListing)
        console.log(result?.data?.basicDetails?.perDayPrice, 'resultresult');

        setFixedListingData(result.data || [])
    }
    useEffect(() => {
        if (FixedListing) {
            getSingleFixedListing(FixedListing);
        }
    }, [FixedListing])

    const allAreaNames = [];
    if (FixedListingData?.location?.keywords) {
        FixedListingData.location.keywords.forEach(item => {
            if (item?.areas) {
                item.areas.forEach(areaItem => {
                    if (areaItem?.areaId?.name) {
                        allAreaNames.push(areaItem);
                    }
                });
            }
        });
    }
    const allRows = FixedListingData?.location?.keywords?.flatMap(keyword =>
        keyword.areas.map(areaItem => ({
            areaName: areaItem.areaId?.name,
            keywordName: keyword.keyName,
            position: areaItem.position,
        }))
    ) || []; // Fallback to empty array

    const showTwoTables = allRows.length > 5;
    const firstHalf = allRows.slice(0, Math.ceil(allRows.length / 2));
    const secondHalf = allRows.slice(Math.ceil(allRows.length / 2));



    return (
        <Box className="">
            <Typography variant="h5" className="mb-6 text-center  font-bold">
                Basic Details
            </Typography>
            <Grid container spacing={4}>
                {[
                    {
                        label: "Package:",
                        value: FixedListingData?.basicDetails?.FixedListing || "N/A",
                    },
                    {
                        label: "Business Id:",
                        value: FixedListingData?.basicDetails?.vendorId || "N/A",
                    },
                    {
                        label: "Business Name:",
                        value: FixedListingData?.basicDetails?.companyName || "N/A",
                    },
                    {
                        label: "Company Name:",
                        value: FixedListingData?.basicDetails?.vendor?.companyInfo?.companyName || "N/A",
                    },
                    {
                        label: "Publish Date:",
                        value: dayjs(FixedListingData?.basicDetails?.publishDate).format('DD MMM YYYY'),
                    },
                    {
                        label: "Validity:",
                        value: FixedListingData?.basicDetails?.validity + " days" || "N/A",
                    },
                ].map((item, index) => (
                    <Grid item xs={12} sm={12} md={6} lg={4} key={index}>
                        <Card className="shadow-none">
                            <CardContent className="flex flex-col md:flex-row gap-2 p-4 text-start">
                                <Typography gutterBottom variant="h6" component="div" className="md:mr-4">
                                    {item.label}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {item.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Typography variant="h5" className="mb-6 text-center  font-bold">
                Location
            </Typography>

            {/* Table Header */}
            <Grid container className="bg-gray-100 border-b border-gray-300  px-3 font-semibold">
                <div className="w-60 py-3 px-2  border-gray-300 text-start">
                    <Typography className="text-sm text-gray-800">Area</Typography>
                </div>
                <div className="w-40 py-3 px-2 text-start border-gray-300">
                    <Typography className="text-sm text-gray-800">Position</Typography>
                </div>
                <div className="w-40 py-3 px-2 text-start  border-gray-300">
                    <Typography className="text-sm text-gray-800">Price</Typography>
                </div>
                <div className="w-40 py-3 px-2  text-start">
                    <Typography className="text-sm text-gray-800">Keyword</Typography>
                </div>

            </Grid>
            {/* Data Rows */}
            {FixedListingData?.location?.keywords?.flatMap((keyword, keywordIndex) =>
                keyword.areas.map((areaItem, areaIndex) => (
                    <Grid
                        key={`${keywordIndex}-${areaIndex}`}
                        container
                        className='border-b border-gray-200  px-3 transition'
                    >
                        {/* Area */}
                        <div className="w-60 py-4 px-2  border-gray-200 text-start">
                            <Typography className="text-sm text-gray-700">
                                {areaItem?.areaId?.name || "N/A"}
                            </Typography>
                        </div>
                        {/* Position */}
                        <div className="w-40 py-4 px-2  text-start">
                            <Typography className="text-sm text-gray-700">
                                {areaItem?.position || "N/A"}
                            </Typography>
                        </div>
                        <div className="w-40 py-4 px-2  text-start">
                            <Typography className="text-sm text-gray-700">
                                ₹  {areaItem?.budget || "00.00"}
                            </Typography>
                        </div>
                        {/* Keyword */}
                        <div className="w-40 py-4 px-2  border-gray-200 text-start">
                            <Typography className="text-sm text-gray-700">
                                {keyword?.keyName || "N/A"}
                            </Typography>
                        </div>


                    </Grid>
                ))
            )}




            <Typography variant="h5" className="my-6 text-center  font-bold">
                Amount
            </Typography>
            <Grid container spacing={2}>
                {[
                    { label: FixedListingData?.basicDetails?.FixedListing , value: FixedListingData?.basicDetails?.perDayPrice},
                    { label: "Fixed Posation Sub Total", value: (FixedListingData?.amount?.Subtotal) - (FixedListingData?.basicDetails?.perDayPrice) || "N/A" },
                    { label: "Total Amount", value: FixedListingData?.amount?.Subtotal || "N/A" },
                    { label: "TAX 18 %", value: FixedListingData?.amount?.TAX18 || "N/A" },
                    { label: "Round OFF", value: `0.${FixedListingData?.amount?.RoundOFF}` },
                    { label: "Grand Total Amount", value: FixedListingData?.amount?.EstimateTotal }
                ].map((item, idx) => (
                    <Grid item xs={12} md={6} lg={4} key={idx}>
                        <Card className="shadow-none h-full">
                            <CardContent className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                                <Typography variant="h6" component="div">
                                    {item.label}:
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    ₹ {item.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

        </Box>
    )
}

export default FixedListingDetail
