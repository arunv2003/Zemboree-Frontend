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
                        allAreaNames.push(areaItem.areaId.name);
                    }
                });
            }
        });
    }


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
                        value: FixedListingData?.basicDetails?.vender?.companyInfo?.companyName || "N/A",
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
                Keywords
            </Typography>
            <Grid container spacing={4}>
                <Grid size={{ xs: 12, md: 12 }} md={4}>
                    <Card className="shadow-none ">
                        <Box className="flex flex-col md:flex-row gap-2 mt-2">
                            {
                                FixedListingData?.location?.keywords?.map((keyword, index) => (
                                    <CardContent key={index} className="flex flex-col gap-2 md:flex-row  p-4 text-start">
                                        <Typography variant="body2" color="text.secondary">
                                            {index + 1 + "."} {keyword?.keyName || "N/A"}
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
                        <Box className="flex flex-col w-full gap-4 p-4">
                            {/* Display Location */}
                            <Box className="flex flex-col gap-2 w-full">
                                <Box className="flex flex-wrap gap-4 w-full">
                                    {/* Country */}
                                    <Box className="flex items-center gap-2 flex-wrap min-w-[150px]">
                                        <Typography variant="h6" className="font-semibold">
                                            Country:
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {FixedListingData?.location?.country?.name || "N/A"}
                                        </Typography>
                                    </Box>

                                    {/* State */}
                                    <Box className="flex items-center gap-2 flex-wrap min-w-[150px]">
                                        <Typography variant="h6" className="font-semibold">
                                            State:
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {FixedListingData?.location?.state?.name || "N/A"}
                                        </Typography>
                                    </Box>

                                    {/* City */}
                                    <Box className="flex items-center gap-2 flex-wrap min-w-[150px]">
                                        <Typography variant="h6" className="font-semibold">
                                            City:
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {FixedListingData?.location?.city?.name || "N/A"}
                                        </Typography>
                                    </Box>

                                    {/* Areas */}
                                    <Box className="flex items-center gap-2 flex-wrap w-full">
                                        <Typography variant="h6" className="font-semibold">
                                            Areas:
                                        </Typography>
                                        {allAreaNames.map((areaItem, idx) => (
                                            <Typography key={idx} variant="body2" color="text.secondary">
                                                {areaItem}
                                                {idx < allAreaNames.length - 1 ? " , " : "  "}
                                            </Typography>
                                        ))}
                                    </Box>
                                </Box>
                            </Box>

                            {/* Conditional Rendering: State & Cities or City & Areas */}
                            {FixedListingData?.location?.selectedState ? (
                                <>
                                    {/* Selected State */}
                                    <Box className="flex items-center gap-2 flex-wrap">
                                        <Typography variant="h6" className="font-semibold">
                                            State:
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {FixedListingData?.location?.selectedState?.name || "N/A"}
                                        </Typography>
                                    </Box>

                                    {/* Selected Cities */}
                                    {FixedListingData?.location?.selectedCities?.length > 0 && (
                                        <Box className="flex items-center gap-2 flex-wrap">
                                            <Typography variant="h6" className="font-semibold">
                                                Cities:
                                            </Typography>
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
                                    {/* Selected City */}
                                    <Box className="flex items-center gap-2 flex-wrap">
                                        <Typography variant="h6" className="font-semibold">
                                            City:
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {FixedListingData?.location?.selectedCity?.name || "N/A"}
                                        </Typography>
                                    </Box>

                                    {/* Selected Areas */}
                                    {FixedListingData?.location?.selectedAreas?.length > 0 && (
                                        <Box className="flex items-center gap-2 flex-wrap">
                                            <Typography variant="h6" className="font-semibold">
                                                Areas:
                                            </Typography>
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
            <Grid container spacing={2}>
                {[
                    { label: "SubTotal", value: FixedListingData?.amount?.Subtotal || "N/A" },
                    { label: "TAX18", value: FixedListingData?.amount?.TAX18 || "N/A" },
                    { label: "RoundOFF", value: `0.${FixedListingData?.amount?.RoundOFF}` },
                    { label: "Total Amount", value: FixedListingData?.amount?.EstimateTotal }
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
