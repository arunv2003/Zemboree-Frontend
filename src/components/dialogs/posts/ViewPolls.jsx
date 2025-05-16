import React from 'react';
import Grid from '@mui/material/Grid2'
import {
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Divider,
    Card
} from '@mui/material';

const PollDetail = () => {
    const pollData = {
        title: "World cup",
        question: "Poll start time to end time",
        endTime: "22/03/2024 11:59 PM",
        creator: "Poll Admin",
        options: [
            { id: 1, title: "India", voteCount: 68 },
            { id: 2, title: "Australia", voteCount: 11 },
            { id: 3, title: "New Zealand", voteCount: 15 },
            { id: 4, title: "England", voteCount: 16 },
            { id: 5, title: "yarrak", voteCount: 15 },
        ],
        totalVotes: 125 // Sum of all votes
    };

    return (
        <Card container justifyContent="center" className='shadow-none'>
            <Grid size={{ xs: 12, md: 10, lg: 8, xl: 6 }} className='text-start'>
                <Paper elevation={3} sx={{ p: { xs: 2, md: 3 }, borderRadius: 2 }}>
                    {/* Header */}
                    <Typography variant="h4" component="h1" textAlign="center" sx={{
                        mb: 3,
                        fontWeight: 'medium',

                    }}>
                        Poll Detail : {pollData.title}
                    </Typography>
                    <Divider sx={{ my: 3 }} />
                    {/* Question Section */}
                    <Grid container spacing={1} mb={3}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography variant="h6" fontWeight="medium">
                                Question :
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 8 }}>
                            <Typography variant="body1" color="text.secondary">
                                {pollData.question}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Grid container spacing={1} mb={3}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography variant="h6" fontWeight="medium">
                                Created By:
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 8 }}>
                            <Typography variant="body1" color="text.secondary">
                                {pollData.creator}
                            </Typography>
                        </Grid>
                    </Grid>

                    {/* Total Votes */}
                    <Grid container spacing={1} mb={3}>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <Typography variant="h6" component="h3" fontWeight="medium" mb={2}>
                                Total Poll Vote Count:
                            </Typography>
                        </Grid>
                        <Grid size={{ xs: 12, md: 8 }}>
                            <Typography variant="body1" color="text.secondary">
                                {pollData.totalVotes}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />
                    {/* Results Table */}
                    <TableContainer component={Paper} elevation={0} >
                        <Table aria-label="poll results table">
                            <TableHead sx={{ backgroundColor: 'action.hover' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }} align="right">Vote Count</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }} align="right">%</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {pollData.options.map((option) => (
                                    <TableRow
                                        key={option.id}

                                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                    >
                                        <TableCell>{option.title}</TableCell>
                                        <TableCell align="right">{option.voteCount}</TableCell>
                                        <TableCell align="right">
                                            {Math.round((option.voteCount / pollData.totalVotes) * 100)}%
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Paper>
            </Grid>
        </Card>
    );
};

export default PollDetail;
