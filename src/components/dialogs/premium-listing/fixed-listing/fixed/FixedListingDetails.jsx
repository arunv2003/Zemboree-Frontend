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


    const getSingleFixedListing = async (FixedListingId) => {
        const result = await FixedListingDetails.getSingleFixedListing(FixedListingId)

        setFixedListingData(result.data || [])
    }
    useEffect(() => {
        if (FixedListing) {
            getSingleFixedListing(FixedListing);
        }
    }, [FixedListing])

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
                                    {FixedListingData?.basicDetails?.FixedListing || "N/A"}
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
                                    {FixedListingData?.basicDetails?.vendorId || "N/A"}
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
                                    {FixedListingData?.basicDetails?.companyName}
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
                                    ₹ {FixedListingData?.basicDetails?.perDayPrice || "N/A"}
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
                                    {dayjs(FixedListingData?.basicDetails?.publishDate).format('DD MMM YYYY')}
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
                                    {FixedListingData?.basicDetails?.validity + " days"}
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
                                FixedListingData?.keywords?.map((keyword, index) => (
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
                            {FixedListingData?.location?.displayLocation && (
                                <Box className="flex items-center gap-1">
                                    <Typography variant="h6" className="font-semibold">Display Location:</Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {FixedListingData?.location?.displayLocation}
                                    </Typography>
                                </Box>
                            )}


                            {/* State or City */}
                            {FixedListingData?.location?.selectedState ? (
                                <>
                                    <Box className="flex items-center gap-1">
                                        <Typography variant="h6" className="font-semibold">State:</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {FixedListingData?.location?.selectedState?.name || "N/A"}
                                        </Typography>
                                    </Box>
                                    {/* Cities */}
                                    {FixedListingData?.location?.selectedCities?.length > 0 && (
                                        <Box className="flex items-center gap-2 flex-wrap">
                                            <Typography variant="h6" className="font-semibold">Cities:</Typography>
                                            {FixedListingData.location.selectedCities.map((city, index) => (
                                                <Typography key={index} variant="body2" color="text.secondary">
                                                    {city.name}
                                                </Typography>
                                            ))}
                                        </Box>
                                    )}
                                </>
                            ) : FixedListingData?.location?.selectedCity ? (
                                <>
                                    <Box className="flex items-center gap-1">
                                        <Typography variant="h6" className="font-semibold">City:</Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {FixedListingData?.location?.selectedCity?.name || "N/A"}
                                        </Typography>
                                    </Box>

                                    {/* Areas */}
                                    {FixedListingData?.location?.selectedAreas?.length > 0 && (
                                        <Box className="flex items-center gap-2 flex-wrap">
                                            <Typography variant="h6" className="font-semibold">Areas:</Typography>
                                            {FixedListingData.location.selectedAreas.map((area, index) => (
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
                                    ₹    {FixedListingData?.amount?.Subtotal || "N/A"}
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
                                    ₹ {FixedListingData?.amount?.TAX18 || "N/A"}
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
                                    ₹ 0. {FixedListingData?.amount?.RoundOFF}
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
                                    ₹ {FixedListingData?.amount?.EstimateTotal}
                                </Typography>
                            </CardContent>
                        </Box>


                    </Card>
                </Grid>

            </Grid>
        </Box>
    )
}

export default FixedListingDetail
