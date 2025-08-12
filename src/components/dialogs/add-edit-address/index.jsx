'use client'

// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import MenuItem from '@mui/material/MenuItem'
import Switch from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import AddAddress from "@/services/customers/createService"

// Custom Imports
import classnames from 'classnames'
import CustomInputVertical from '@core/components/custom-inputs/Vertical'
import DialogCloseButton from '../DialogCloseButton'
import CustomTextField from '@core/components/mui/TextField'
import GoogleAddressMapLocation from './GoogleSearch'
import { Grid } from '@mui/system'
import axios from 'axios'
import { toast } from 'react-toastify'


const initialAddressData = {
  firstName: '',
  country: '',
  address1: '',
  landmark: '',
  city: '',
  flat: "",
  mobile: "",
  state: '',
  zipCode: '',
  latitude: '',
  longitude: '',
  isDefault: false,
}

const customInputData = [
  {
    title: 'Home',
    content: 'Delivery Time (7am - 9pm)',
    value: 'home',
    isSelected: true,
    asset: 'tabler-home'
  },
  {
    title: 'Office',
    content: 'Delivery Time (10am - 6pm)',
    value: 'office',
    asset: 'tabler-building-skyscraper'
  }
]

const AddEditAddress = ({ open, setOpen, data, userId }) => {


  const initialSelected = customInputData.find(item => item.isSelected)?.value || ''
  const [selected, setSelected] = useState(initialSelected)
  const [addressData, setAddressData] = useState(initialAddressData)

  useEffect(() => {
    setAddressData(data ?? initialAddressData)
  }, [open, data])

  const handleChange = prop => {
    setSelected(typeof prop === 'string' ? prop : prop.target.value)
  }

  const handleAddress = async () => {
    const id = userId?.selectedUser
    const payload = {
      type: selected, 
      deliveryTime: selected === 'home' ? '7am - 9pm' : '10am - 6pm', // optional
      firstName: addressData.firstName || '',
      country: addressData.country || '',
      addressLine1: addressData.address1 || '',
      landmark: addressData.landmark || '',
      city: addressData.city || '',
      flat: addressData.flat || '',
      mobile: addressData.mobile || '',
      state: addressData.state || '',
      zipCode: addressData.zipCode || '',
      latitude: addressData.latitude || '',
      longitude: addressData.longitude || '',
      isDefault: addressData.isDefault
    }
    const result = await AddAddress.addAddress(id, payload)
    toast.success(result.message)

  }

  const handleToggleDefault = (event) => {
    setAddressData({ ...addressData, isDefault: event.target.checked })
  }



  return (
    <Dialog
      open={open}
      maxWidth='md'
      scroll='body'
      onClose={() => {
        setOpen(false)
        setSelected(initialSelected)
      }}
      sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}
    >
      <DialogTitle variant='h4' className='flex flex-col text-center'>
        {data ? 'Edit Address' : 'Add New Address'}
        <Typography component='span'>
          {data ? 'Edit Address for future billing' : 'Add address for billing address'}
        </Typography>
      </DialogTitle>
      <form onSubmit={e => e.preventDefault()}>
        <DialogContent>
          <DialogCloseButton onClick={() => setOpen(false)} disableRipple>
            <i className='tabler-x' />
          </DialogCloseButton>

          <Grid container spacing={6}>
            {customInputData.map((item, index) => (
              <Grid size={{ xs: 12, md: 6 }} key={index}>
                <CustomInputVertical
                  type='radio'
                  data={{ ...item, asset: <i className={classnames(item.asset, 'text-[28px]')} /> }}
                  selected={selected}
                  name='addressType'
                  handleChange={handleChange}
                />
              </Grid>
            ))}

            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                fullWidth
                label='Name'
                name='firstName'
                placeholder='John'
                value={addressData.firstName}
                onChange={e => setAddressData({ ...addressData, firstName: e.target.value })}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                fullWidth
                label='Mobile No'
                name='mobile'
                placeholder='Enter Number'
                value={addressData.mobile}
                onChange={e => setAddressData({ ...addressData, mobile: e.target.value })}
              />
            </Grid>

            {/* Location Search Component */}
            <Grid size={{ xs: 12, md: 12 }}>
              <GoogleAddressMapLocation
                setFormData={setAddressData}
                googleMapData={{
                  latitude: addressData.latitude || 28.6139,
                  longitude: addressData.longitude || 77.2090
                }}
              />
            </Grid>



            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                fullWidth
                label='Flat No/House No/Building Name'
                name='Flat number'
                placeholder='Nr. Hard Rock Cafe'
                value={addressData.flat}
                onChange={e => setAddressData({ ...addressData, flat: e.target.value })}
              />
            </Grid>


            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                fullWidth
                label='Landmark'
                name='landmark'
                placeholder='Nr. Hard Rock Cafe'
                value={addressData.landmark}
                onChange={e => setAddressData({ ...addressData, landmark: e.target.value })}
              />
            </Grid>



            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                fullWidth
                sx={{ display: 'none' }}
                label='City'
                name='city'
                placeholder='Los Angeles'
                value={addressData.city}
                onChange={e => setAddressData({ ...addressData, city: e.target.value })}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                sx={{ display: 'none' }}
                fullWidth
                label='State'
                name='state'
                placeholder='California'
                value={addressData.state}
                onChange={e => setAddressData({ ...addressData, state: e.target.value })}
              />
            </Grid>



            <Grid size={{ xs: 12, md: 12 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={addressData.isDefault}
                    onChange={handleToggleDefault}
                  />
                }
                label='Make this default Delivery address'
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                sx={{ display: 'none' }}
                fullWidth
                label='Pin Code'
                name='zipCode'
                placeholder='99950'
                value={addressData.zipCode}
                onChange={e => setAddressData({ ...addressData, zipCode: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions className='justify-center'>
          <Button variant='contained' onClick={handleAddress}>
            {data ? 'Update' : 'Submit'}
          </Button>
          <Button
            variant='tonal'
            color='secondary'
            onClick={() => {
              setOpen(false)
              setSelected(initialSelected)
            }}
          >
            Cancel
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}

export default AddEditAddress
