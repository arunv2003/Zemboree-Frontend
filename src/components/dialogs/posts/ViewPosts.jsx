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

} from '@mui/material';
import { Grid } from '@mui/system';
import Image from 'next/image';
import ViewReport from '@/services/posts/post.service'
import { useEffect, useState } from 'react';
import { toLowerCase } from 'valibot';


const ViewPost = ({ EditSelectedPost }) => {
    const [data, setData] = useState()
    const [selectedMedia, setSelectedMedia] = useState();
    const id = EditSelectedPost?.postId?._id

    const viewReportData = async () => {

        const result = await ViewReport.getPostById(id)
        setData(result.data)
    }
    useEffect(() => {
        if (id) {
            viewReportData()
        }
    }, [id])


    const handleClose = () => {
        setSelectedMedia(null);
    };
    const handleMediaClick = (mediaUrl) => {
        setSelectedMedia([mediaUrl]);
    };


    return (
        <div className="p-4">
            <Typography variant="h5" className="mb-4 font-semibold">
                Reported Post Detail
            </Typography>

            <Grid container spacing={2}>
                {/* Left Section */}
                <Grid size={{ xs: 12, md: 5 }}>
                    <Card>
                        <CardHeader
                            title={
                                <div className="flex gap-2">
                                    <Button variant="contained" color="error" size="small">
                                        Reject Reported Request
                                    </Button>
                                    <Button variant="contained" color="warning" size="small">
                                        Inactive Post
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
                                <Typography>{data?.chooseType}</Typography>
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
                                <Typography>{data?.status}</Typography>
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
                                <Typography fontWeight={500} color="text.secondary">Total views</Typography>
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
                                <Typography fontWeight={500} color="text.secondary">Status update by</Typography>
                                <Typography>{data?.approveBy?.email}</Typography>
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
                                <Typography fontWeight={500} color="text.secondary">POST ID</Typography>
                                <Typography>{data?.postId}</Typography>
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
                                    {data?.createdAt
                                        ? new Date(data.createdAt).toLocaleString('en-GB', {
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
                                    {data?.updatedAt
                                        ? new Date(data.updatedAt).toLocaleString('en-GB', {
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

                            <Typography fontWeight={500} mt={2}>Posted Video & Image</Typography>
                            <div className="flex flex-wrap gap-4">
                                {data?.images?.map((item, idx) => (
                                    <div
                                        key={item.id || idx} // Better to use item.id if available
                                        className="relative group"
                                        style={{
                                            width: '100px',
                                            height: '100px',
                                            overflow: 'hidden',
                                            borderRadius: '8px',
                                            border: '1px solid #e2e8f0',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            backgroundColor: item.loading ? '#f5f5f5' : 'transparent'
                                        }}
                                        onClick={() => {
                                            handleMediaClick(item.url)
                                            console.log(item.url, "uuuururrururururu")
                                        }}

                                    >
                                        {/* Loading state */}
                                        {item.loading && (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-400"></div>
                                            </div>
                                        )}

                                        {/* Video case */}
                                        {item.url.includes('video') ? (
                                            <div>
                                                <video
                                                    src={item.url}
                                                    controls
                                                    preload="metadata"
                                                    className="w-full h-full "
                                                />
                                            </div>

                                        ) : (
                                            <img
                                                src={item.url}
                                                alt={`Uploaded media ${idx + 1}`}
                                                className="w-full h-full "
                                            />
                                        )}


                                    </div>
                                ))}
                            </div>

                            {/* Modal for Enlarged View */}
                            <Modal open={!!selectedMedia} onClose={handleClose}>
                                <Box
                                    sx={{
                                        position: 'fixed',
                                        top: '50%',
                                        left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        width: '50vw',
                                        height: '70vh',
                                        bgcolor: 'background.paper',
                                        boxShadow: 24,
                                        borderRadius: 2,
                                        outline: 'none',
                                        overflow: 'hidden',
                                    }}
                                >
                                    {selectedMedia?.map((item, idx) => (
                                        <div
                                            key={item.id || idx}
                                            style={{
                                                width: '100%',
                                                height: '100%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                backgroundColor: item.loading ? '#f5f5f5' : 'transparent',
                                            }}
                                        >
                                            {/* Video case */}
                                            {item.includes('video') ? (
                                                <video
                                                    src={item}
                                                    controls
                                                    preload="metadata"
                                                    className="w-full h-full"
                                                />
                                            ) : (
                                                <img
                                                    src={item}
                                                    alt={`Uploaded media ${idx + 1}`}
                                                    className="w-full h-full "
                                                />
                                            )}
                                        </div>
                                    ))}
                                </Box>
                            </Modal>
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
                                            <TableCell>Resolved By EMP</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        <TableRow>
                                            {/* Removed <TableCell>1</TableCell> */}
                                            <TableCell>
                                                {`${EditSelectedPost?.reportedBy?.firstName} ${EditSelectedPost?.reportedBy?.lastName}`}
                                            </TableCell>
                                            <TableCell>
                                                {EditSelectedPost?.createdAt
                                                    ? new Date(EditSelectedPost.createdAt).toLocaleString('en-GB', {
                                                        day: '2-digit',
                                                        month: '2-digit',
                                                        year: 'numeric',
                                                        hour: 'numeric',
                                                        minute: '2-digit',
                                                        hour12: true,
                                                    })
                                                    : ''}
                                            </TableCell>
                                            <TableCell>{EditSelectedPost?.message}</TableCell>
                                            <TableCell>{EditSelectedPost?.status}</TableCell>
                                            <TableCell>-</TableCell>
                                        </TableRow>
                                        {/* More rows can go here */}
                                    </TableBody>
                                </Table>
                            </Grid>
                        </CardContent>

                    </Card>
                </Grid>
            </Grid>
        </div>
    );
};

export default ViewPost;
