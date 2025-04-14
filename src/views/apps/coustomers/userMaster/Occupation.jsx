'use client'

// React Imports
import { useState } from 'react'

// Next Imports
import Link from 'next/link'

// MUI Imports
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid2'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import { useForm, Controller } from 'react-hook-form'
import { toast } from 'react-toastify'

// Components Imports
import CustomTextField from '@core/components/mui/TextField'
import ColumnVisibility from '@/components/coustomer/UserMaster/Occupation'

const FormLayoutsBasic = () => {
  const [loading, setLoading] = useState(false)
  const [active, setActive] = useState('Inactive')

  const {
    control,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      name: '',
      image: '',
      status: 'Inactive'
    }
  })

  const onSubmit = async data => {
    setLoading(true)
    const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

    await sleep(2000)
    setLoading(false)
    toast.success('Form Submitted')
    console.log('Form Data:', data)
    reset()
  }

  return (
    <Card>
      <CardHeader title='Occupation' />
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={6}>
            <Grid size={{ xs: 4 }}>
              <Controller
                name='name'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    label='Name'
                    placeholder='Occupation'
                    error={!!errors.name}
                    helperText={errors.name && 'This field is required.'}
                  />
                )}
              />
            </Grid>

            {/* <Grid xs={3}>
              <Controller
                name='image'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    type='file'
                    label='Image'
                    helperText={errors.image ? 'This field is required.' : 'Choose Image'}
                    error={!!errors.image}
                  />
                )}
              />
            </Grid> */}

            <Grid size={{ xs: 4 }}>
              <Controller
                name='status'
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <CustomTextField
                    {...field}
                    fullWidth
                    select
                    label='Status'
                    error={!!errors.status}
                    helperText={errors.status && 'This field is required.'}
                  >
                    <MenuItem value='Active' className='px-1'>
                      Active
                    </MenuItem>
                    <MenuItem value='Inactive' className='px-1'>
                      In Active
                    </MenuItem>
                  </CustomTextField>
                )}
              />
            </Grid>

            <Grid xs={12}>
              <Button className='mt-5' variant='contained' type='submit'>
                {loading ? 'Submitting...' : 'Add Occupation'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>

      <ColumnVisibility />
    </Card>
  )
}

export default FormLayoutsBasic
