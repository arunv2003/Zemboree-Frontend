'use client'

import { useEffect, useState } from 'react'

// MUI
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid2'
import CustomTextField from '@/@core/components/mui/TextField'
import { useproductContext } from '@/contexts/productContext'
import GST from "@/services/premium-listing/gst.service"
import HSNCODE from "@/services/product/product-hsn-service"
import { MenuItem } from '@mui/material'
// Custom


const ProductDetailsTab = () => {
  const { handleFormChange, formData } = useproductContext()
  console.log(formData, 'formData in details');


  const [gst, setGst] = useState([])
  const [hsn, setHSN] = useState([])


  const getGSTDetails = async () => {
    const getGST = await GST.getAllACTIVEGST()
    console.log(getGST.data, "getGST.datagetGST.data");
    setGst(getGST.data);
  }
  const getHSNCodeDetails = async () => {
    const HSNGet = await HSNCODE.getHSNCode()
    console.log(HSNGet.data, "getGST.datagetGST.data");
    setHSN(HSNGet.data);
  }

  useEffect(() => {
    getGSTDetails()
    getHSNCodeDetails()
  }, [])


  return (
    <>
      {/* Product Details */}
      <Card>
        <CardHeader title='Product Details' />
        <CardContent>
          <Grid container spacing={6} className='mbe-6'>
            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                select
                fullWidth
                label="HSN Code"
                value={formData.hsnCode} // should contain _id
                onChange={e => handleFormChange('hsnCode', e.target.value)}
                slotProps={{
                  select: {
                    displayEmpty: true,
                    renderValue: selected => {
                      if (!selected) {
                        return <span style={{ color: '#888' }}>GST not selected</span>
                      }
                      const selectedItem = hsn.find(item => item._id === selected)
                      return selectedItem ? selectedItem.hsnCode : ''
                    }
                  }
                }}
              >
                <MenuItem value="" disabled>
                  Select HSN Code
                </MenuItem>
                {Array.isArray(hsn) &&
                  hsn.map(item => (
                    <MenuItem key={item._id} value={item._id}>
                      {item.hsnCode}
                    </MenuItem>
                  ))}
              </CustomTextField>


            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <CustomTextField
                select
                fullWidth
                label="GST"
                value={formData.gst}
                onChange={e => handleFormChange('gst', e.target.value)}
                slotProps={{
                  select: {
                    displayEmpty: true,
                    renderValue: selected => {
                      if (!selected) {
                        return <span style={{ color: '#888' }}>GST not selected</span>
                      }
                      const selectedItem = gst.find(item => item._id === selected)
                      return selectedItem ? `${selectedItem.message}` : ''
                    }
                  }
                }}
              >
                <MenuItem value="" disabled>
                  Select GST
                </MenuItem>
                {Array.isArray(gst) &&
                  gst.map(item => (
                    <MenuItem key={item._id} value={item._id}>
                      {item.message}
                    </MenuItem>
                  ))}
              </CustomTextField>

            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Packaging Details */}
      <Card className='mt-6'>
        <CardHeader title='Packaging Details' />
        <CardContent>
          <Grid container spacing={6} className='mbe-6'>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label="Package Weight*"
                placeholder="e.g. 500g"
                value={formData.packageWeight}
                onChange={e => {
                  const value = e.target.value.replace(/\D/g, '');
                  handleFormChange('packageWeight', value);
                }}
              />

            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label="Package Length cm*"
                placeholder="e.g. 10x5x2 cm"
                value={formData.length}
                onChange={e => {
                  const value = e.target.value.replace(/\D/g, '');
                  handleFormChange('length', value);
                }}
              />

            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label="Package height cm*"
                placeholder="e.g. 10x5x2 cm"
                value={formData.height}
                onChange={e => {
                  const value = e.target.value.replace(/\D/g, '');
                  handleFormChange('height', value);
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <CustomTextField
                fullWidth
                label="Package width cm*"
                placeholder="e.g. 10x5x2 cm"
                value={formData.width}
                onChange={e => {
                  const value = e.target.value.replace(/\D/g, '');
                  handleFormChange('width', value);
                }}
              />

            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  )
}

export default ProductDetailsTab
