'use client'

import React, { useState } from 'react';
import { Box, Container, Divider, Typography, Grid, Button, Dialog, DialogTitle } from '@mui/material';
import { format } from 'date-fns';
import generateSalaryServices from '@/services/payroll/generateSalaryService';

function formatDate(dateInput) {
  if (!dateInput) return '—';
  const date = new Date(dateInput);
  if (isNaN(date)) return 'Invalid date';
  return format(date, 'dd MMM yyyy');
}

export default function GenerateSalaryEdit({ salaryData, getAllGenerateSalary }) {
  const isInitiallyLocked = salaryData?.status === 'LOCKED';
  const [checked, setChecked] = useState(isInitiallyLocked); // checkbox state
  const [dialogOpen, setDialogOpen] = useState(false);

  // Handle checkbox click
  const handleCheckboxChange = () => {
    if (checked) return; // ignore click if already locked
    setDialogOpen(true);   // open confirmation dialog
  };

  // Confirm lock
  const confirmLock = async () => {
    await generateSalaryServices.updateSalaryStatus(salaryData._id, { status: 'LOCKED' });
    setChecked(true);       // immediately mark as locked
    setDialogOpen(false);
    getAllGenerateSalary?.();
  };

  // Cancel lock
  const cancelLock = () => {
    setChecked(false); // revert checkbox
    setDialogOpen(false);
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" className="mb-8" gutterBottom>
        Generate Salary
      </Typography>

      {/* Employee & Salary Details */}
      <Grid container spacing={4} className="mb-4">
        {[
          { label: 'Employee Name', value: salaryData?.employee?.name },
          { label: 'Branch', value: salaryData?.salarySetup?.branch?.name },
          { label: 'Employee Id', value: salaryData?.employee?.employee_id },
          { label: 'Department', value: salaryData?.salarySetup?.department?.name },
          { label: 'Basic Salary', value: salaryData?.salarySetup?.basicSalary },
          { label: 'Designation', value: salaryData?.salarySetup?.designation?.name },
          {
            label: 'Month',
            value:
              salaryData?.month && salaryData?.year
                ? format(new Date(salaryData.year, salaryData.month - 1, 1), 'MMM yyyy')
                : '—',
          },
          { label: 'Created At', value: formatDate(salaryData?.createdAt) },
          { label: 'Total Working Days', value: salaryData?.attendanceSummary?.workingDays },
          { label: 'Total Present Days', value: salaryData?.attendanceSummary?.present },
          { label: 'Total Holidays', value: salaryData?.attendanceSummary?.holiday },
          { label: 'Total Leaves', value: salaryData?.attendanceSummary?.leave },
          { label: 'Total Late Days', value: salaryData?.attendanceSummary?.late },
          { label: 'Total Payable Days', value: salaryData?.attendanceSummary?.payable },
        ].map((item, index) => {
          const displayValue =
            item.label === 'Basic Salary' && typeof item.value === 'number'
              ? item.value.toFixed(2)
              : item.value ?? '—';
          return (
            <React.Fragment key={index}>
              <Grid item xs={6} md={3}>
                <Typography variant="h6" className="text-start">{item.label}</Typography>
              </Grid>
              <Grid item xs={6} md={3}>
                <Box
                  sx={{
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                    maxHeight: '200px',
                    overflowY: 'auto',
                  }}
                >
                  <Typography variant="body2" className="font-medium">{displayValue}</Typography>
                </Box>
              </Grid>
            </React.Fragment>
          );
        })}
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* Earnings & Deductions */}
      <Grid container spacing={2} className="mb-4">
        {/* Earnings */}
        <Grid item xs={6} md={3}>
          <Typography variant="h6" className="text-start">Earnings</Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Grid container spacing={1}>
            {salaryData?.salarySetup?.earnings?.length > 0 ? (
              salaryData.salarySetup.earnings.map((ear, index) => (
                <Grid item xs={12} key={`ear-value-${index}`}>
                  <Box sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                    <Typography variant="body2" className="font-medium">
                      {ear?.earning?.earningName ?? "—"} : {ear?.value ?? "-"}
                    </Typography>
                  </Box>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="body2" className="font-medium">-</Typography>
              </Grid>
            )}
          </Grid>
        </Grid>

        {/* Deductions */}
        <Grid item xs={6} md={3}>
          <Typography variant="h6" className="text-start">Deductions</Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Grid container spacing={1}>
            {salaryData?.salarySetup?.deductions?.length > 0 ? (
              salaryData.salarySetup.deductions.map((ded, index) => (
                <Grid item xs={12} key={`ded-value-${index}`}>
                  <Box sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                    <Typography variant="body2" className="font-medium">
                      {ded?.deduction?.deductionName ?? "—"} : {ded?.value ?? "-"}
                    </Typography>
                  </Box>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="body2" className="font-medium">-</Typography>
              </Grid>
            )}
          </Grid>
        </Grid>
      </Grid>

      {/* Total Earning & Deduction */}
      <Grid container spacing={2} className="mb-10">
        <Grid item xs={6} md={3}>
          <Typography variant="h6" className="text-start">Total Earning Amount</Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography variant="body2" className="font-medium">{salaryData?.salarySetup?.totalEarnings ?? 0}</Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography variant="h6" className="text-start">Total Deduction Amount</Typography>
        </Grid>
        <Grid item xs={6} md={3}>
          <Typography variant="body2" className="font-medium">{salaryData?.salarySetup?.totalDeductions ?? 0}</Typography>
        </Grid>
      </Grid>

      <Grid container className="mb-8">
           <Typography variant="h6">Net Salary :    {salaryData?.netSalary ?? 0}</Typography>
      </Grid>

      {/* Status Checkbox */}
      <Grid container spacing={2} alignItems="center" className="mb-4">
        <Grid item xs={12} sm={5}>
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              cursor: checked ? 'not-allowed' : 'pointer',
              fontSize: '0.875rem',
              width: '100%',
              opacity: checked ? 0.6 : 1,
            }}
          >
            <span>Is Salary Locked</span>
            <input
              type="checkbox"
              checked={checked}
              disabled={checked}  // once checked (locked), disable click
              onChange={handleCheckboxChange}
              style={{
                transform: 'scale(1.5)',
                marginLeft: '10px',
              }}
            />
          </label>
        </Grid>
      </Grid>

      {/* Confirm Lock Dialog */}
      <Dialog open={dialogOpen} onClose={cancelLock} maxWidth="xs" fullWidth>
        <DialogTitle>Confirm Lock</DialogTitle>
        <div className="px-6 pb-4">
          <Typography>Are you sure you want to lock this salary?</Typography>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outlined" onClick={cancelLock}>
              Cancel
            </Button>
            <Button variant="contained" color="error" onClick={confirmLock}>
              Confirm
            </Button>
          </div>
        </div>
      </Dialog>
    </Container>
  );
}
