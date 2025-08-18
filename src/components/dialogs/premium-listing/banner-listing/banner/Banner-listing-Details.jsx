import { Box, Button, Card, CardContent, CardMedia, Divider, Typography } from "@mui/material"
import { Grid } from "@mui/system"
import Image from "next/image";
import BannerListing from "@/services/premium-listing/banner.service"
import PaidListing from "@/services/premium-listing/paidListing.service"
import GenerateInvoiceBanner from "@/services/premium-listing/banner.service"
import { useEffect, useState } from "react";
import dayjs from 'dayjs'
import { toast } from "react-toastify";

const BannerListingDetail = ({ banner, closeModel, getBanner }) => {
 


    // console.log(banner, 'banner in BannerListingDetail')
    const [bannerData, setBannerData] = useState()
    useEffect(() => {
        setBannerData(banner)
    }, [banner])

    const getSingleBanner = async (banner) => {
        const result = await BannerListing.getSingleBanner(banner)
        setBannerData(result.data || [])
    }
    const getPaidListing = async (banner) => {
        const result = await PaidListing.getSinglePaidListing(banner)
        console.log(result, 'result in getPaidListing');

        setBannerData(result.data || [])
    }
    useEffect(() => {
        const Id = banner?._id
        if (banner?.basicDetails?.order) {
            getPaidListing(Id);
            return
        }
        else {
            getSingleBanner(Id);
        }
    }, [banner])




    const handleInvoice = async () => {
        const bannerId = banner?._id
        const data = {
            status: "INVOICED",
            invoiceDate: new Date().toISOString()
        }
        if (banner?.basicDetails?.order) {
            const result = await PaidListing.generateInvoiced(bannerId, data)
            toast.success(result.message)
            getPaidListing(bannerId)
            getBanner()
            closeModel(false)
            return;
        } else {
            const result = await GenerateInvoiceBanner.invoiceGenerate(bannerId, data)
            toast.success(result.message)
            getBanner()
            closeModel(false)
        }

    }



    return (
        <Box className="">
            <Typography variant="h5" className="mb-6 text-center  font-bold">
                Basic Details
            </Typography>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 12 }} md={4}>
                    <Card className="shadow-none ">
                        {bannerData?.basicDetails?.image && <img src={bannerData?.basicDetails?.image} alt="" className="w-full h-[350px]" />}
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
                                    {bannerData?.basicDetails?.bannerPackage ||
                                        bannerData?.basicDetails?.paidListingPackage || "N/A"}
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

            <Divider />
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
            <Divider />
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
                                    {bannerData?.location?.country?.name || "N/A"}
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
                                    {bannerData?.location?.state?.name || "N/A"}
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
                                    {bannerData?.location?.city?.name || "N/A"}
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
                                    {bannerData?.location?.area.map((area) => area.name).join(' , ') || "N/A"}
                                </Typography>
                            </CardContent>
                        </Box>

                    </Card>
                </Grid>

            </Grid>
            <Divider />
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
                        {bannerData?.status === "PROPOSAL" && (
                            <Grid item>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={handleInvoice}
                                >
                                    Convert To Invoice
                                </Button>
                            </Grid>
                        )}


                    </Card>
                </Grid>

            </Grid>
        </Box>
    )
}

export default BannerListingDetail
