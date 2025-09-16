// pages/employee-leave-reply.js

import { useEffect, useState } from 'react';
import Head from 'next/head';
import {
    Box,
    Button,
    Container,
    DialogContent,
    Divider,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
} from '@mui/material';
// use @mui/material Grid, not @mui/system
import { format } from 'date-fns';
import { Grid } from '@mui/system';


// Helper function to safely format dates
function formatDate(dateInput) {
    if (!dateInput) return '—';

    const date = new Date(dateInput);
    if (isNaN(date)) return 'Invalid date';

    return format(date, 'dd MMM yyyy');
}

function LabelValueLine({ label, value }) {
    return (
        <Grid container spacing={1} sx={{ mb: 1 }}>
            <Grid item xs={4} md={3}>
                <Typography className="font-semibold">{label}:</Typography>
            </Grid>
            <Grid item xs={8} md={9}>
                <Typography>{value}</Typography>
            </Grid>
        </Grid>
    );
}

export default function ApplyLeaveDetail({ empData }) {





    return (
        <Container maxWidth="md">

            <Typography variant="h4" className="mb-4" gutterBottom>
                Details
            </Typography>

            {/* Employee Info */}
            <Grid container spacing={2} className="mb-4">
                {[
                    { label: 'Name', value: empData?.employee?.name || '—' },
                    { label: 'Employee Id', value: empData?.employee?.employee_id || '—' },
                    { label: 'Leave Type', value: empData?.leaveType?.name || '—' },
                    { label: 'Used Leaves', value: empData.usedLeaves },
                    { label: 'Remaining Leaves', value: empData.leftLeaves },
                    { label: 'Leave Start', value: formatDate(empData?.startDate) },
                    { label: 'Leave End', value: formatDate(empData?.endDate) },
                    { label: 'Total Days', value: empData.totalLeave },
                    { label: 'Applied On', value: formatDate(empData?.createdAt) },
                    { label: 'Reason', value: empData?.reason || '—' },
                    { label: 'Status', value: empData?.status || '—' },
                    { label: 'Response', value: empData?.response || '—' },
                ].map((item, index) => (
                    <>
                        {/* Divider BEFORE "Status" field */}
                        {item.label === 'Status' && (
                            <Grid size={{xs:12,md:12}}>
                                <Divider className="my-2" />
                            </Grid>
                        )}

                        <Grid size={{xs:12,md:6}}>
                            <Typography variant="h6" className="text-start">
                                {item.label}
                            </Typography>
                        </Grid>
                        <Grid size={{xs:12,md:6}}>
                            <Typography variant="body2" className="font-medium">
                                {item.value}
                            </Typography>
                        </Grid>
                    </>
                ))}
            </Grid>
        </Container>
    );
}
