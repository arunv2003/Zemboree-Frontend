import { useEffect, useState } from 'react';
import Head from 'next/head';
import {
  Box,
  Container,
  Divider,
  Typography,
} from '@mui/material';
import { format } from 'date-fns';
import Grid from '@mui/material/Grid';

import LeaveManagementService from '@/services/leave-management/ApplyForLeave';

// Helper function to safely format dates
function formatDate(dateInput) {
  if (!dateInput) return '—';

  const date = new Date(dateInput);
  if (isNaN(date)) return 'Invalid date';
  return format(date, 'dd MMM yyyy');
}

export default function SalarySetupDetail({ salaryData }) {
  const [earning, setEarning] = useState([]);
  const [deduct, setDeduct] = useState([]);
  console.log(salaryData, "salaryDatasalaryData");

  useEffect(() => {
    setEarning(salaryData?.earnings || []);
    setDeduct(salaryData?.deductions || []);
  }, [salaryData]);

  return (
    <Container maxWidth="md">
      <Typography variant="h4" className="mb-4" gutterBottom>
        Details
      </Typography>

      {/* Employee Info */}
      <Grid container spacing={2} className="mb-2">
        {[
          { label: 'Employee Name', value: salaryData?.employee?.name },
          { label: 'Employee Id', value: salaryData?.employee?.employee_id },
          { label: 'Branch', value: salaryData?.branch?.name },
          { label: 'Department', value: salaryData?.department?.name },
          { label: 'Designation', value: salaryData?.designation?.name },
          { label: 'Basic Salary', value: salaryData?.basicSalary },
          { label: 'Total Earnings', value: salaryData?.totalEarnings },
          { label: 'Total Deductions', value: salaryData?.totalDeductions },
          { label: 'Monthly Final Salary', value: salaryData?.monthlyFinalSalary },
          { label: 'Final CTC', value: salaryData?.finalCTC },
          { label: 'Created At', value: formatDate(salaryData?.createdAt) },
          { label: 'Updated At', value: formatDate(salaryData?.updatedAt) },
        ].map((item, index) => {
          // Format numbers with .00
          const displayValue =
            typeof item.value === 'number'
              ? item.value.toFixed(2)
              : item.value;

          return (
            <>
              <Grid item xs={6} md={6} key={`label-${index}`}>
                <Typography variant="h6" className="text-start">
                  {item.label}
                </Typography>
              </Grid>
              <Grid item xs={6} md={6} key={`value-${index}`}>
                <Box
                  sx={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    maxHeight: '200px',
                    overflowY: 'auto',
                  }}
                >
                  <Typography variant="body2" className="font-medium">
                    {displayValue}
                  </Typography>
                </Box>
              </Grid>
            </>
          );
        })}
      </Grid>


      <Divider sx={{ my: 3 }} />


      <Grid container spacing={2} alignItems="flex-start">
        {/* Left Heading */}
        <Grid item xs={6}>
          <Typography variant="h6" className="text-start">
            Earnings
          </Typography>
        </Grid>

        {/* Right Earnings List */}
        <Grid item xs={6}>
          <Grid container spacing={1}>
            {earning?.map((ear, index) => (
              <Grid item xs={12} key={`ear-value-${index}`}>
                <Box
                  sx={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    maxHeight: '200px',
                    overflowY: 'auto',
                  }}
                >
                  <Typography variant="body2" className="font-medium">
                    {ear?.earning?.earningName}:    {ear?.value}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      <Grid container spacing={2} alignItems="flex-start">
        <Grid item xs={6}>
          <Typography variant="h6" className="text-start">
            Deductions
          </Typography>
        </Grid>

        <Grid item xs={6}>
          <Grid container spacing={1}>
            {deduct?.map((deductions, index) => (
              <Grid item xs={12} key={`ear-value-${index}`}>
                <Box
                  sx={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    maxHeight: '200px',
                    overflowY: 'auto',
                  }}
                >
                  <Typography variant="body2" className="font-medium">
                    {deductions?.deduction?.deductionName}:    {deductions?.value}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>

    </Container>
  );
}
