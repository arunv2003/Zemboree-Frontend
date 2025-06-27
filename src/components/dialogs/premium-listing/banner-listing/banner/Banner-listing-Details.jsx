import { Box, Card, CardContent, CardMedia, Divider, Typography } from "@mui/material"
import { Grid } from "@mui/system"
import Image from "next/image";
import PaidListing from "@/services/premium-listing/paidListing.service"
import { useEffect, useState } from "react";
import dayjs from 'dayjs'

const BannerListingDetail = ({ paidListingId }) => {
    console.log(paidListingId, 'paidListingId in BannerListingDetail')
    const [bannerData, setBannerData] = useState()
    useEffect(()=>{
        setBannerData(paidListingId)
    },[paidListingId])
    const getSingleBanner = async (paidListingId) => {
        console.log(paidListingId, 'paidListingId')
        const result = await PaidListing.getSinglePaidListing(paidListingId)
        console.log(result, 'resultddddddddddddddddddddddddddddddddddddddddddddd')
        setBannerData(result.data || [])
    }
    useEffect(() => {
        if (paidListingId) {
            getSingleBanner(paidListingId);

        }
    }, [paidListingId])

    return (
        <Box className="">
            <Typography variant="h5" className="mb-6 text-center  font-bold">
                Basic Details
            </Typography>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 12 }} md={4}>
                    <Card className="shadow-none ">
                        <Divider orientation="" flexItem className="hidden sm:block" />
                        <Box className="flex flex-col md:flex-row gap-2 mt-2">
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"Package:"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {bannerData?.basicDetails?.paidListingPackage || "N/A"}
                                </Typography>
                            </CardContent>
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"Business Id :"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {bannerData?.basicDetails?.vendorId || "N/A"}
                                </Typography>
                            </CardContent>

                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"Business Name"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {bannerData?.basicDetails?.companyName}
                                </Typography>
                            </CardContent>
                        </Box>
                        <Box className="flex flex-col md:flex-row gap-2 mt-2">
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"Per Day Price:"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    ₹ {bannerData?.basicDetails?.perDayPrice || "N/A"}
                                </Typography>

                            </CardContent>

                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"Publish Date:"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {dayjs(bannerData?.basicDetails?.publishDate).format('DD MMM YYYY')}
                                </Typography>
                            </CardContent>

                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"Validity:"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {bannerData?.basicDetails?.validity + " days"}
                                </Typography>
                            </CardContent>
                        </Box>

                    </Card>
                </Grid>

            </Grid>


            <Typography variant="h5" className="mb-6 text-center  font-bold">
                Keywords
            </Typography>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 12 }} md={4}>
                    <Card className="shadow-none ">
                        <Box className="flex flex-col md:flex-row gap-2 mt-2">
                            {
                                bannerData?.keywords?.map((keyword, index) => (
                                    <CardContent key={index} className="flex flex-col gap-2 md:flex-row  p-4 text-start">
                                        <Typography variant="body2" color="text.secondary">
                                            {index + 1 + "."} {keyword || "N/A"}
                                        </Typography>
                                    </CardContent>
                                ))
                            }
                        </Box>

                    </Card>
                </Grid>

            </Grid>

            <Typography variant="h5" className="mb-6 text-center  font-bold">
                Location
            </Typography>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 12 }} >
                    <Card className="shadow-none">
                        <Box className="flex flex-wrap items-center gap-4 w-full p-4">

                            {/* Display Location */}
                            {bannerData?.location?.displayLocation && (
                                <Box className="flex items-center gap-1">
                                    <Typography variant="h6" className="font-semibold">Display Location:</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {bannerData?.location?.displayLocation}
                                    </Typography>
                                </Box>
                            )}


                            {/* State or City */}
                            {bannerData?.location?.selectedState ? (
                                <>
                                    <Box className="flex items-center gap-1">
                                        <Typography variant="h6" className="font-semibold">State:</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {bannerData?.location?.selectedState?.name || "N/A"}
                                        </Typography>
                                    </Box>
                                    {/* Cities */}
                                    {bannerData?.location?.selectedCities?.length > 0 && (
                                        <Box className="flex items-center gap-2 flex-wrap">
                                            <Typography variant="h6" className="font-semibold">Cities:</Typography>
                                            {bannerData.location.selectedCities.map((city, index) => (
                                                <Typography key={index} variant="body2" color="text.secondary">
                                                    {city.name}
                                                </Typography>
                                            ))}
                                        </Box>
                                    )}
                                </>
                            ) : bannerData?.location?.selectedCity ? (
                                <>
                                    <Box className="flex items-center gap-1">
                                        <Typography variant="h6" className="font-semibold">City:</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {bannerData?.location?.selectedCity?.name || "N/A"}
                                        </Typography>
                                    </Box>

                                    {/* Areas */}
                                    {bannerData?.location?.selectedAreas?.length > 0 && (
                                        <Box className="flex items-center gap-2 flex-wrap">
                                            <Typography variant="h6" className="font-semibold">Areas:</Typography>
                                            {bannerData.location.selectedAreas.map((area, index) => (
                                                <Typography key={index} variant="body2" color="text.secondary">
                                                    {area.name}
                                                </Typography>
                                            ))}
                                        </Box>
                                    )}
                                </>
                            ) : null}
                        </Box>


                    </Card>
                </Grid>

            </Grid>
            <Typography variant="h5" className="mb-6 text-center  font-bold">
                Amount
            </Typography>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 12 }} >
                    <Card className="shadow-none ">

                        <Box className="flex flex-col md:flex-row gap-2 mt-2">
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"SubTotal:"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    ₹    {bannerData?.amount?.Subtotal || "N/A"}
                                </Typography>
                            </CardContent>
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"TAX18:"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    ₹ {bannerData?.amount?.TAX18 || "N/A"}
                                </Typography>
                            </CardContent>

                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"RoundOFF"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    ₹ 0. {bannerData?.amount?.RoundOFF}
                                </Typography>
                            </CardContent>
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"total Amount:"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    ₹ {bannerData?.amount?.EstimateTotal}
                                </Typography>
                            </CardContent>
                        </Box>


                    </Card>
                </Grid>

            </Grid>
        </Box>
    )
}

export default BannerListingDetail
