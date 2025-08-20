'use client'

import React, { useEffect, useState } from 'react'
import CustomTextField from "@/@core/components/mui/TextField"
import { Button, Card, MenuItem } from "@mui/material"
import Banner from '@/services/premium-listing/banner.service'
import PaidListing from "@/services/premium-listing/paidListing.service"
import { toast } from 'react-toastify'
import { format } from 'date-fns'
import { Grid } from '@mui/system'
import FixedListing from '@/services/premium-listing/fixedListing.service'

const BannerInvoiced = ({ banner, setModalOpen, getBanner }) => {
  console.log(banner, "bannerbanner");

  const [formData, setFormData] = useState({
    status: '',
    approveDate: '',
    rejectedDate: '',
    message: '',
    paidDate: new Date().toISOString().split('T')[0]  // Format: "YYYY-MM-DD"
  });


  const [errors, setErrors] = useState({
    status: '',
    message: '',
  })

  useEffect(() => {
    if (banner) {
      setFormData({
        status: banner.status || '',
        approveDate: banner.approveDate || '',
        rejectedDate: banner.rejectedDate || '',
        message: banner?.message || '',
      })
    }
  }, [banner])

  const handleSubmit = async () => {
    const newErrors = {
      status: '',
      message: '',
    }

    if (!formData.status) {
      newErrors.status = 'Status is required'
    }

    if (formData.status === 'REJECTED' && !formData.message.trim()) {
      newErrors.message = 'Rejection message is required'
    }

    if (newErrors.status || newErrors.message) {
      setErrors(newErrors)
      return
    }
    setErrors({ status: '', message: '' })
    try {
      if (banner?.basicDetails?.order) {
        const paidId = banner?._id
        const result = await PaidListing.approvePaidListing(paidId, formData)
        toast.success(result?.message)
        setModalOpen(false)
        getBanner()
        return
      }
      else if (banner?.location?.keywords) {
        const FixedId = banner?._id
        const result = await FixedListing.approvelFixed(FixedId, formData)
        toast.success(result?.message || 'Paid listing status updated successfully')
        setModalOpen(false)
        getBanner()
        return
      }
      else {
        const bannerId = banner?._id
        const result = await Banner.approveBanner(bannerId, formData)
        toast.success(result?.message || 'Banner status updated successfully')
        setModalOpen(false)
        getBanner()
      }



    } catch (error) {
      toast.error('Something went wrong while updating banner status.')
    }
  }

  return (
    <Card className='shadow-none' sx={{ p: 2 }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 12 }} >
          <CustomTextField
            select
            fullWidth
            className='text-start'
            label="Status"
            value={formData.status}
            onChange={(e) => {
              const newStatus = e.target.value
              const today = format(new Date(), 'yyyy-MM-dd') // ISO format for backend

              setFormData(prev => ({
                ...prev,
                status: newStatus,
                approveDate: newStatus === 'APPROVED' ? (prev.approveDate || today) : '',
                rejectedDate: newStatus === 'REJECTED' ? (prev.rejectedDate || today) : '',
                message: newStatus !== 'REJECTED' ? '' : prev.message,
              }))
            }}
            error={!!errors.status}
            helperText={errors.status}
            SelectProps={{
              displayEmpty: true,
              renderValue: (selected) => (!selected ? <span>Select Status</span> : selected),
            }}
          >
            <MenuItem value="PAID">PAID</MenuItem>
          </CustomTextField>
        </Grid>

        {formData.status === 'REJECTED' && (
          <Grid size={{ xs: 12, md: 12 }}>
            <CustomTextField
              fullWidth
              label="Message"
              placeholder="Enter rejection message"
              value={formData.message}
              rows={4}
              multiline
              onChange={e => setFormData({ ...formData, message: e.target.value })}
              error={!!errors.message}
              helperText={errors.message}
            />
          </Grid>
        )}

        <Grid size={{ xs: 12, md: 12 }}>
          <Button
            variant='contained'
            size='large'
            fullWidth
            onClick={handleSubmit}
            disabled={!formData.status || (formData.status === 'REJECTED' && !formData.message.trim())}
          >
            {formData?.status
              ? 'Create ' + formData.status.charAt(0).toUpperCase() + formData.status.slice(1).toLowerCase()
              : 'Submit'}
          </Button>
        </Grid>
      </Grid>
    </Card>
  )
}

export default BannerInvoiced
