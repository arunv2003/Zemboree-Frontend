'use client';

import {
    Card,
    CardContent,
    CardHeader,
    Button,
    Typography,
    Table,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    Box,
    Modal,
    Tooltip,

} from '@mui/material';
import { Grid } from '@mui/system';
import Image from 'next/image';
import ViewReport from '@/services/posts/post.service'
import ViewAllPostReport from '@/services/posts/report.service'
import { useEffect, useState } from 'react';
import { toLowerCase } from 'valibot';
import { toast } from 'react-toastify';


const ViewPollsReport = ({ pollsId,getReport ,onSuccess}) => {
    const [data, setData] = useState()
    const [rightData, setRightData] = useState()
    const viewReportData = async () => {

        const result = await ViewAllPostReport.getSinglePollsReportByPollsId(pollsId)
        const lastItem = result.data[result.data.length - 1];
        setRightData(lastItem);
        setData(result.data)
    }
    useEffect(() => {
        if (pollsId) {
            viewReportData()
        }
    }, [pollsId])

    const handleDelete = async (reportedId) => {
        const result = await ViewAllPostReport.deletePollsReport(reportedId)
        viewReportData()
        toast.success(result.message)
    }
    const handleInActivePolls = async (rightData) => {
        const pollsId = rightData?.pollsId?._id
        const result = await ViewAllPostReport.InActivePollsAndDeleteAllCommentReport(pollsId)
        getReport()
        onSuccess()
        toast.success(result.message)
    }


    return (
        <div className="p-4">
            <Typography variant="h5" className="mb-4 font-semibold">
                Reported Polls Detail
            </Typography>

            <Grid container spacing={2}>
                {/* Left Section */}
                <Grid size={{ xs: 12, md: 5 }}>
                    <Card>
                        <CardHeader
                            title={
                                <div className="flex gap-2">
                                    <Button variant="contained" color="warning" size="small" onClick={() => handleInActivePolls(rightData)}>
                                        Inactive Polls
                                    </Button>
                                </div>
                            }
                        />
                        <CardContent className="space-y-2">
                            <Grid
                                sx={{
                                    width: { xs: '100%' },
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    gap: { xs: 1, sm: 0 }
                                }}>
                                <Typography fontWeight={500} color="text.secondary">Created For</Typography>
                                <Typography>{rightData?.pollsId?.chooseType}</Typography>
                            </Grid>

                            <Grid container
                                sx={{
                                    width: { xs: '100%' },
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    gap: { xs: 1, sm: 0 }
                                }}>
                                <Typography fontWeight={500} color="text.secondary">Status</Typography>
                                <Typography>{rightData?.pollsId?.status}</Typography>
                            </Grid>



                            <Grid container
                                sx={{
                                    width: { xs: '100%' },
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    gap: { xs: 1, sm: 0 }
                                }}>
                                <Typography fontWeight={500} color="text.secondary">Status update by</Typography>
                                <Typography>{rightData?.pollsId?.approveBy?.email}</Typography>
                            </Grid>

                            <Grid container
                                sx={{
                                    width: { xs: '100%' },
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    gap: { xs: 1, sm: 0 }
                                }}>
                                <Typography fontWeight={500} color="text.secondary">Total comment</Typography>
                                <Typography>0</Typography>
                            </Grid>
                            <Grid container
                                sx={{
                                    width: { xs: '100%' },
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    gap: { xs: 1, sm: 0 }
                                }}>
                                <Typography fontWeight={500} color="text.secondary">Total Like</Typography>
                                <Typography>2</Typography>
                            </Grid>
                            <Grid container
                                sx={{
                                    width: { xs: '100%' },
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    gap: { xs: 1, sm: 0 }
                                }}>
                                <Typography fontWeight={500} color="text.secondary">Post Created At Locution</Typography>
                                <Typography>{rightData?.pollsId?.location}</Typography>
                            </Grid>

                            <Grid container
                                sx={{
                                    width: { xs: '100%' },
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    gap: { xs: 1, sm: 0 }
                                }}>
                                <Typography fontWeight={500} color="text.secondary">Created At</Typography>
                                <Typography>
                                    {rightData?.createdAt
                                        ? new Date(rightData.createdAt).toLocaleString('en-GB', {
                                            day: '2-digit',
                                            month: '2-digit',
                                            year: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                            hour12: true,
                                        })
                                        : ''}
                                </Typography>
                            </Grid>
                            <Grid container
                                sx={{
                                    width: { xs: '100%' },
                                    display: "flex",
                                    flexWrap: "wrap",
                                    justifyContent: "space-between",
                                    flexDirection: { xs: 'column', sm: 'row' },
                                    gap: { xs: 1, sm: 0 }
                                }}>
                                <Typography fontWeight={500} color="text.secondary">Updated At</Typography>
                                <Typography>
                                    {rightData?.updatedAt
                                        ? new Date(rightData.updatedAt).toLocaleString('en-GB', {
                                            day: '2-digit',
                                            month: '2-digit',
                                            year: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                            hour12: true,
                                        })
                                        : ''}
                                </Typography>
                            </Grid>
                        </CardContent>

                    </Card>
                </Grid>

                {/* Right Section */}
                <Grid size={{ xs: 12, md: 7 }}>
                    <Card>
                        <CardHeader title="Post Reported By" />
                        <CardContent>
                            <Grid sx={{ maxHeight: 300, overflow: 'auto' }}>
                                <Table size="small" stickyHeader>
                                    <TableHead>
                                        <TableRow>
                                            {/* Removed <TableCell>#</TableCell> */}
                                            <TableCell>Reported By</TableCell>
                                            <TableCell>Reported At</TableCell>
                                            <TableCell>Reason</TableCell>
                                            <TableCell>Status</TableCell>
                                            <TableCell>City</TableCell>
                                            <TableCell>Area</TableCell>
                                            <TableCell>Resolved By EMP</TableCell>
                                            <TableCell>Action</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    {
                                        <TableBody>
                                            {data?.map((reportedBy, index) => (
                                                <TableRow key={index}>
                                                    <TableCell style={{ maxWidth: 300, overflowX: 'auto', whiteSpace: 'nowrap' }}>
                                                        {`${reportedBy?.reportedBy?.firstName ?? ''} ${reportedBy?.reportedBy?.lastName ?? ''}`}
                                                    </TableCell>
                                                    <TableCell style={{ maxWidth: 300, overflowX: 'auto', whiteSpace: 'nowrap' }}>
                                                        {reportedBy?.createdAt
                                                            ? new Date(reportedBy?.createdAt).toLocaleString('en-GB', {
                                                                day: '2-digit',
                                                                month: '2-digit',
                                                                year: 'numeric',
                                                                hour: 'numeric',
                                                                minute: '2-digit',
                                                                hour12: true,
                                                            })
                                                            : ''}
                                                    </TableCell>
                                                    <TableCell style={{ maxWidth: 300, overflowX: 'auto', whiteSpace: 'nowrap' }}>
                                                        {reportedBy?.message}
                                                    </TableCell>
                                                    <TableCell style={{ maxWidth: 300, overflowX: 'auto', whiteSpace: 'nowrap' }}>
                                                        {reportedBy?.status}
                                                    </TableCell>
                                                    <TableCell style={{ maxWidth: 300, overflowX: 'auto', whiteSpace: 'nowrap' }}>
                                                        {reportedBy?.reportedBy?.city?.name}
                                                    </TableCell>
                                                    <TableCell style={{ maxWidth: 300, overflowX: 'auto', whiteSpace: 'nowrap' }}>
                                                        {reportedBy?.reportedBy?.area?.name}
                                                    </TableCell>
                                                    <TableCell style={{ maxWidth: 300, overflowX: 'auto', whiteSpace: 'nowrap' }}>
                                                        -
                                                    </TableCell>
                                                    <TableCell className={''}>
                                                        <Tooltip title="Delete">
                                                            <i
                                                                className="tabler-trash text-red-600 text-2xl cursor-pointer"
                                                                onClick={() => handleDelete(reportedBy?._id)}
                                                            />
                                                        </Tooltip>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>

                                    }
                                </Table>
                            </Grid>
                        </CardContent>

                    </Card>
                </Grid>
            </Grid>
        </div>
    );
};

export default ViewPollsReport;
