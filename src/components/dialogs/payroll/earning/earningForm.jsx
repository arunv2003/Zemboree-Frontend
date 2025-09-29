'use client'

import { useEffect, useState } from 'react'
import {
  Button,
  Grid,
  DialogContent,
  DialogActions,
  MenuItem,
  Checkbox,
  FormControlLabel,
  IconButton,
  Typography
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import CustomTextField from '@core/components/mui/TextField'
import { toast } from 'react-toastify'
import earningServices from '@/services/payroll/earningServices'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

const EarningForm = ({ setModalOpen, getAllEarnings, earningData }) => {
  const [showMonthPicker, setShowMonthPicker] = useState(false)

  const {
    control,
    reset,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      earningName: '',
      earningType: 'Percentage on Basic',
      allowanceType: 'Taxable',
      value: '',
      monthField: []
    }
  })

  const earningTypeValue = watch('earningType')

 useEffect(() => {
  if (earningData) {
    reset({
      earningName: earningData?.earningName || '',
      earningType: earningData?.earningType || 'Percentage on Basic',
      allowanceType: earningData?.allowanceType || 'Taxable',
      value: earningData?.value || '',   
      monthField: earningData?.monthField || []
    })
  }
}, [earningData, reset])


  const onSubmit = async (data) => {
    try {
      const formData = {
        earningName: data.earningName,
        earningType: data.earningType,
        allowanceType: data.allowanceType,
        value: data.value,
        monthField: data.monthField // array of selected months
      }

      if (earningData?._id) {
        await earningServices.updateEarning(earningData._id, formData)
      } else {
        await earningServices.createEarning(formData)
      }

      getAllEarnings()
      reset()
      setModalOpen(false)
    } catch (error) {
      toast.error('Something went wrong.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <DialogContent>
        <Grid container spacing={5}>
          {/* Earning Name */}
          <Grid item xs={12}>
            <Controller
              name="earningName"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  fullWidth
                  label="Earning Name"
                  placeholder="Enter earning name"
                  error={!!errors.earningName}
                  helperText={
                    errors.earningName && 'This field is required.'
                  }
                />
              )}
            />
          </Grid>

          {/* Earning Type */}
          <Grid item xs={12}>
            <Controller
              name="earningType"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  select
                  fullWidth
                  label="Earning Type"
                  error={!!errors.earningType}
                  InputProps={{ sx: { textAlign: 'left' } }}
                >
                  <MenuItem value="" disabled>
                    Select Earning Type
                  </MenuItem>
                  <MenuItem value="Percentage on Basic">
                    Percentage on Basic
                  </MenuItem>
                  <MenuItem value="Fixed Value">Fixed Value</MenuItem>
                  <MenuItem value="Any Value">Any Value</MenuItem>
                </CustomTextField>
              )}
            />
          </Grid>

          {/* Value Input – only for Percentage on Basic & Fixed Value */}
          {earningTypeValue !== 'Any Value' && (
            <Grid item xs={12}>
              <Controller
                name="value"
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    label={
                      earningTypeValue === 'Fixed Value'
                        ? 'Fixed Value'
                        : 'Percentage (%)'
                    }
                    placeholder={
                      earningTypeValue === 'Fixed Value'
                        ? 'Enter fixed value'
                        : 'Enter percentage'
                    }
                    value={field.value || ''}
                    onChange={(e) => {
                      const val = e.target.value
                      if (/^\d*\.?\d*$/.test(val)) {
                        field.onChange(val)
                      }
                    }}
                    error={!!errors.value}
                    helperText={
                      errors.value && 'This field is required.'
                    }
                  />
                )}
              />
            </Grid>
          )}

          {/* Allowance Type */}
          <Grid item xs={12}>
            <Controller
              name="allowanceType"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <CustomTextField
                  {...field}
                  select
                  fullWidth
                  label="Allowance Type"
                  error={!!errors.allowanceType}
                  InputProps={{ sx: { textAlign: 'left' } }}
                >
                  <MenuItem value="" disabled>
                    Select Allowance Type
                  </MenuItem>
                  <MenuItem value="Taxable">Taxable</MenuItem>
                  <MenuItem value="Non-Taxable">Non-Taxable</MenuItem>
                </CustomTextField>
              )}
            />
          </Grid>

          {/* Month Picker Toggle */}
          <Grid
            item
            xs={12}
            display="flex"
            justifyContent="flex-start"
            alignItems="center"
          >
            <Button
              onClick={() => setShowMonthPicker((prev) => !prev)}
              endIcon={
                showMonthPicker ? (
                  <KeyboardArrowDownIcon />
                ) : (
                  <KeyboardArrowRightIcon />
                )
              }
              sx={{ textTransform: 'none' }}
            >
              <Typography variant="subtitle1">
                Allowance Period
              </Typography>
            </Button>
          </Grid>

          {/* Month Multi-Select */}
          {showMonthPicker && (
            <Grid item xs={12}>
              <Controller
                name="monthField"
                control={control}
                render={({ field }) => (
                  <Grid container>
                    {months.map((month, idx) => (
                      <Grid item xs={2} key={idx}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              value={month}
                              checked={field.value?.includes(month)}
                              onChange={() => {
                                const newValue = field.value?.includes(
                                  month
                                )
                                  ? field.value.filter(
                                      (m) => m !== month
                                    )
                                  : [...(field.value || []), month]
                                field.onChange(newValue)
                              }}
                              size="small"
                            />
                          }
                          label={month.substring(0, 3)}
                        />
                      </Grid>
                    ))}
                  </Grid>
                )}
              />
            </Grid>
          )}
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button type="submit" variant="contained">
          Save
        </Button>
        <Button
          onClick={() => setModalOpen(false)}
          variant="outlined"
        >
          Cancel
        </Button>
      </DialogActions>
    </form>
  )
}

export default EarningForm
