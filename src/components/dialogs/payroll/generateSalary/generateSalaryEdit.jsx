'use client'

import React, { useEffect, useState } from 'react';
import { Box, Container, Grid, Typography, Button, Dialog, DialogTitle, Autocomplete, Checkbox, DialogActions } from '@mui/material';
import { format } from 'date-fns';
import generateSalaryServices from '@/services/payroll/generateSalaryService';
import CustomTextField from '@/@core/components/mui/TextField';
import EarningService from '@/services/payroll/earningServices';
import DeductionService from '@/services/payroll/deductionServices';


function formatDate(dateInput) {
  if (!dateInput) return '—';
  const date = new Date(dateInput);
  if (isNaN(date)) return 'Invalid date';
  return format(date, 'dd MMM yyyy');
}

export default function GenerateSalaryEdit({ salaryData, getAllGenerateSalary, setEditModalOpen }) {

  console.log(salaryData, "salaryDataSalaryDataahbkhbcsjnbn")

  const salarySetupid = salaryData?.salarySetup?._id


  const isInitiallyLocked = salaryData?.status === 'LOCKED';
  const [checked, setChecked] = useState(isInitiallyLocked);
  const [dialogOpen, setDialogOpen] = useState(false);

  const [allEarnings, setAllEarnings] = useState([]);
  const [allDeductions, setAllDeductions] = useState([]);
  const [selectedEarnings, setSelectedEarnings] = useState([]);
  const [selectedDeductions, setSelectedDeductions] = useState([]);


  console.log("Seleted ded", selectedDeductions);
  console.log("Seleted ear", selectedEarnings);


  // Fetch all master earnings and deductions
  useEffect(() => {
    const fetchData = async () => {
      const earnRes = await EarningService.getAllEarnings();
      const dedRes = await DeductionService.getAllDeduction();

      setAllEarnings(earnRes.data);
      setAllDeductions(dedRes.data);


      // ---- MERGE salarySetup + MonthlyAdditions ----
      // Instead of salarySetup
      const assignedEarnings = salaryData?.salarySetupSnapshot?.earnings?.map(e => e.earning._id.toString()) || [];


      const monthlyEarnings = salaryData?.MonthlyAdditions || [];
      const combinedEarnings = Array.from(new Set([...assignedEarnings, ...monthlyEarnings]));

      // ---- MERGE salarySetup + MonthlyDeductions ----
      const assignedDeductions = salaryData?.salarySetupSnapshot?.deductions?.map(d => d.deduction._id.toString()) || [];
      const monthlyDeductions = salaryData?.MonthlyDeductions || [];
      const combinedDeductions = Array.from(new Set([...assignedDeductions, ...monthlyDeductions]));

      // Preselect all merged IDs
      setSelectedEarnings(combinedEarnings);
      setSelectedDeductions(combinedDeductions);
    };
    fetchData();
  }, [salaryData]);


  // Handle checkbox click
  const handleCheckboxChange = () => {
    if (checked) return; // ignore if already locked
    setDialogOpen(true);
  };

  // Confirm lock
  const confirmLock = async () => {
    try {
      await generateSalaryServices.updateSalaryStatus(salaryData._id, { status: 'LOCKED' });
      setChecked(true);
      setDialogOpen(false);
      setEditModalOpen(false)
      getAllGenerateSalary?.();
    } catch (error) {
      console.error(error);
    }
  };

  // Cancel lock
  const cancelLock = () => {
    setChecked(false);
    setDialogOpen(false);
  };

  // Calculate totals dynamically
  const snapshot = salaryData.salarySetupSnapshot;
  const basic = Number(snapshot.basicSalary || 0);
  const earnings = snapshot.earnings || [];
  const deductions = snapshot.deductions || [];


  const totalEarnings = selectedEarnings.reduce((sum, id) => {
    const e = allEarnings.find(earn => earn._id.toString() === id);
    if (!e) return sum;

    // Use snapshot if available
    const basic = Number(snapshot.basicSalary || 0);
    const isPercentage = e.earningType === 'Percentage on Basic';
    const value = isPercentage ? (basic * Number(e.value)) / 100 : Number(e.value);

    return sum + value;
  }, 0);

  const totalDeductions = selectedDeductions.reduce((sum, id) => {
    const d = allDeductions.find(ded => ded._id.toString() === id);
    if (!d) return sum;

    const basic = Number(snapshot.basicSalary || 0);
    const isPercentage = d.deductionType === 'Percentage on Basic';
    const value = isPercentage ? (basic * Number(d.value)) / 100 : Number(d.value);

    return sum + value;
  }, 0);

  const monthSalary = Number(snapshot.basicSalary || 0) + totalEarnings - totalDeductions;

  const netPerDay = salaryData?.attendanceSummary?.workingDays
    ? monthSalary / salaryData.attendanceSummary.workingDays
    : 0;
  const netSalary = (netPerDay * Number(salaryData?.attendanceSummary?.payable)).toFixed(2);





  // Save updated earnings/deductions
  const handleSave = async () => {
    const existingEarningIds =
      salaryData?.salarySetupSnapshot?.earnings?.map(e => e.earning._id.toString()) || [];
    const existingDeductionIds =
      salaryData?.salarySetupSnapshot?.deductions?.map(d => d.deduction._id.toString()) || [];

    // monthly = only those selected that are not part of snapshot
    const monthlyEarning = selectedEarnings.filter(
      id => !existingEarningIds.includes(id)
    );
    const monthlyDeduction = selectedDeductions.filter(
      id => !existingDeductionIds.includes(id)
    );

    const body = {
      monthlyEarning,
      monthlyDeduction,
      generatedSalary_id: salaryData?._id,
      netSalary: Number(netSalary),
    };

    try {
      await generateSalaryServices.updateGenerateSalary(salaryData._id, body);
      setEditModalOpen(false);
      getAllGenerateSalary?.();
    } catch (error) {
      console.error("Error updating salary:", error);
    }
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
          { label: 'Basic Salary', value: salaryData?.salarySetupSnapshot?.basicSalary ?? 0 },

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
                <Box sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', maxHeight: '200px', overflowY: 'auto' }}>
                  <Typography variant="body2" className="font-medium">{displayValue}</Typography>
                </Box>
              </Grid>
            </React.Fragment>
          );
        })}
      </Grid>

      {/* Earnings & Deductions */}
      <Grid container spacing={2} className="mb-4">
        <Grid item xs={12} md={6}>
          <Autocomplete
            multiple
            limitTags={2}
            disableCloseOnSelect
            options={allEarnings}
            getOptionLabel={(option) => option.earningName || ''}
            value={allEarnings.filter(e => selectedEarnings.includes(e._id.toString()))}
            onChange={(event, newValue) => setSelectedEarnings(newValue.map(n => n._id.toString()))}
            renderOption={(props, option, { selected }) => {
              const matched = salaryData?.salarySetup?.earnings?.find(
                e => e.earning?._id?.toString() === option._id?.toString()
              );

              const basic = Number(salaryData?.salarySetupSnapshot?.basicSalary || 0);
              const isPercentage = option.earningType === 'Percentage on Basic';
              const displayValue = isPercentage
                ? (basic * Number(option.value || matched?.value || 0)) / 100
                : Number(option.value || matched?.value || 0);

              return (
                <li {...props} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Checkbox checked={selected} style={{ marginRight: 8 }} />
                  <span>{option.earningName}</span>
                  <span style={{ fontWeight: 500 }}>₹{displayValue.toFixed(2)}</span>
                </li>
              );
            }}

            renderInput={(params) => (
              <CustomTextField {...params} label="Earnings" placeholder="Search earnings" />
            )}
          />
        </Grid>


        <Grid item xs={12} md={6}>
          <Autocomplete
            multiple
            limitTags={2}
            disableCloseOnSelect
            options={allDeductions}
            getOptionLabel={(option) => option.deductionName || ''}
            value={allDeductions.filter(d =>
              selectedDeductions.includes(d._id.toString())
            )}
            onChange={(event, newValue) =>
              setSelectedDeductions(newValue.map(n => n._id.toString()))
            }
            renderOption={(props, option, { selected }) => {
              // basic salary for percentage calculations
              const basic = Number(salaryData?.salarySetupSnapshot?.basicSalary || 0);

              // check if deduction type is percentage
              const isPercentage = option.deductionType === 'Percentage on Basic';

              // calculate the display value
              const displayValue = isPercentage
                ? (basic * Number(option.value || 0)) / 100
                : Number(option.value || 0);

              return (
                <li {...props} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <Checkbox checked={selected} style={{ marginRight: 8 }} />
                  <span>{option.deductionName}</span>
                  <span style={{ fontWeight: 500 }}>₹{displayValue.toFixed(2)}</span>
                </li>
              );
            }}
            renderInput={(params) => (
              <CustomTextField {...params} label="Deductions" placeholder="Search deductions" />
            )}
          />
        </Grid>

      </Grid>

      {/* Totals */}
      <Grid container spacing={2} className="mb-10">
        <Grid item xs={6} md={3}><Typography variant="h6" sx={{ textAlign: "left" }}>Total Earning Amount</Typography></Grid>
        <Grid item xs={6} md={3}><Typography variant="body2" className="font-medium">₹{totalEarnings.toFixed(2)}</Typography></Grid>
        <Grid item xs={6} md={3}><Typography variant="h6" sx={{ textAlign: "left" }}>Total Deduction Amount</Typography></Grid>
        <Grid item xs={6} md={3}><Typography variant="body2" className="font-medium">₹{totalDeductions.toFixed(2)}</Typography></Grid>
      </Grid>

      <Grid container className="mb-8">
        <Typography variant="h6">Net Salary : ₹{netSalary ?? 0}</Typography>
      </Grid>

      {/* Status Checkbox */}
      <Grid container spacing={2} alignItems="center" className="mb-4">
        <Grid item xs={12} sm={5}>
          <label style={{
            display: 'flex', alignItems: 'center',
            cursor: checked ? 'not-allowed' : 'pointer',
            fontSize: '0.875rem', width: '100%', opacity: checked ? 0.6 : 1,
          }}>
            <span>Is Salary Locked</span>
            <input
              type="checkbox"
              checked={checked}
              disabled={checked}
              onChange={handleCheckboxChange}
              style={{ transform: 'scale(1.5)', marginLeft: '10px' }}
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
            <Button variant="outlined" onClick={cancelLock}>Cancel</Button>
            <Button variant="contained" color="error" onClick={confirmLock}>Confirm</Button>
          </div>
        </div>
      </Dialog>

      <DialogActions>
        <Button onClick={handleSave} variant="contained" disabled={checked}>Save</Button>
        <Button onClick={() => setEditModalOpen(false)} variant="outlined">Cancel</Button>
      </DialogActions>
    </Container>
  );
}
