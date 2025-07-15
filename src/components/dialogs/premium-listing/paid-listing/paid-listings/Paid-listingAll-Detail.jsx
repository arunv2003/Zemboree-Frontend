import { Box, Card, CardContent, CardMedia, Divider, Typography } from "@mui/material"
import { Grid } from "@mui/system"
import Image from "next/image";
import Paid from "@/services/premium-listing/paidListing.service"
import { useEffect, useState } from "react";
import dayjs from 'dayjs'

const PaidListingDetail = ({ paidListingId }) => {
    const [PaidData, setPaidDataData] = useState()
    useEffect(()=>{
        setPaidDataData(paidListingId)
    },[paidListingId])
    const getSingleBanner = async (paidListingId) => {
        const result = await Paid.getSinglePaidListing(paidListingId) ;
        // console.log(result)
        setPaidDataData(result.data || [])
    }
    useEffect(() => {
        if (paidListingId) {
            const bannerId = paidListingId
            getSingleBanner(bannerId);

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
                                    {PaidData?.basicDetails?.paidListingPackage || "N/A"}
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
                                    {PaidData?.basicDetails?.vendorId || "N/A"}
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
                                    {PaidData?.basicDetails?.companyName}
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
                                    ₹ {PaidData?.basicDetails?.perDayPrice || "N/A"}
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
                                    {dayjs(PaidData?.basicDetails?.publishDate).format('DD MMM YYYY')}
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
                                    {PaidData?.basicDetails?.validity + " days"}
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
                                PaidData?.keywords?.map((keyword, index) => (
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
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"Country :"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                     {PaidData?.location?.country?.name || "N/A"}
                                </Typography>
                            </CardContent>
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"State :"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                     {PaidData?.location?.state?.name || "N/A"}
                                </Typography>
                            </CardContent>
                            <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"City :"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                     {PaidData?.location?.city?.name || "N/A"}
                                </Typography>
                            </CardContent>
                           
                        </Box>
                        <Box>
                             <CardContent className="flex flex-col gap-2 md:flex-row flex-1 p-4 text-start">
                                <Typography
                                    gutterBottom
                                    variant="h6"
                                    component="div"
                                    className="md:mr-4"
                                >
                                    {"Area :"}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                     {PaidData?.location?.area.map((area) => area.name).join(' , ') || "N/A"}
                                </Typography>
                            </CardContent>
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
                                    ₹    {PaidData?.amount?.Subtotal || "N/A"}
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
                                    ₹ {PaidData?.amount?.TAX18 || "N/A"}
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
                                    ₹ 0. {PaidData?.amount?.RoundOFF}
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
                                    ₹ {PaidData?.amount?.EstimateTotal}
                                </Typography>
                            </CardContent>
                        </Box>


                    </Card>
                </Grid>

            </Grid>
        </Box>
    )
}

export default PaidListingDetail
