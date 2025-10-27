"use client"

import React, { useEffect, useState } from "react"
import {
  Card,
  Box,
  Grid,
  Typography,
  Button,
  Checkbox,
} from "@mui/material"
import Autocomplete from "@mui/material/Autocomplete"
import CustomTextField from "@/@core/components/mui/TextField"
import leaveManegmentService from "@/services/leave-management/leaveType"
import { useEmployeeFormContext } from "@/contexts/EmployeeFormContext"

const AllowLeaveType = ({ nextHandle, handleCancel }) => {
  const { setLeaveFormData, leaveFormData, resetForm } = useEmployeeFormContext()
console.log(leaveFormData,"leaveFormDataleaveFormDataleaveFormData");

  const [leaveTypes, setLeaveTypes] = useState([])
 

  const getLeaveTypes = async () => {
    try {
      const res = await leaveManegmentService.getLeaveType()
      setLeaveTypes(res.data || [])
    } catch (err) {
      console.error("Error fetching leave types:", err)
    }
  }

  useEffect(() => {
    getLeaveTypes()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    nextHandle()
  }

  return (
    <Card sx={{ p: 4 }}>
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Typography variant="h5" sx={{ mb: 4 }}>
          Allow Leave Type
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Autocomplete
              multiple
              disableCloseOnSelect
              options={leaveTypes}
              getOptionLabel={(option) => option.name || ""}
              value={leaveTypes.filter(
                (l) => Array.isArray(leaveFormData) && leaveFormData.includes(l._id)
              )}
              onChange={(event, newValue) =>
                setLeaveFormData(newValue.map((n) => n._id))
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <Checkbox style={{ marginRight: 8 }} checked={selected} />
                  {option.name}
                </li>
              )}
              renderInput={(params) => (
                <CustomTextField
                  {...params}
                  label="Allow Leave Types"
                  placeholder="Select Leave Types"
                  required
                />
              )}
            />

          </Grid>
        </Grid>

        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 5 }}>
          <Button
            className="m-2"
            onClick={() => {
              handleCancel()
              resetForm()
            }}
            variant="outlined"
            color="primary"
          >
            Cancel
          </Button>
        
        </Box>
      </Box>
    </Card>
  )
}

export default AllowLeaveType
