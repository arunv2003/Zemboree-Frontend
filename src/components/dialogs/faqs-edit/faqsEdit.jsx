'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  IconButton,
  Typography,
  MenuItem
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CustomTextField from '@/@core/components/mui/TextField'
import faqsService from '@/services/utsav-packages/faqs.Service'
import createUtsavPackage from '@/services/utsav-packages/utsavPackageService'
import { toast } from 'react-toastify'

const EditFaq = ({ open, onClose, faqData }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    packageId: ''
  })
  const [packageList, setPackageList] = useState([])
  const [loading, setLoading] = useState(false)

  // Fetch all packages
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await createUtsavPackage.getPackage()
        setPackageList(Array.isArray(res?.data) ? res.data : [])
      } catch (err) {
        console.error('Error fetching packages:', err)
      }
    }
    fetchPackages()
  }, [open])

  // Pre-fill form data when editing
  useEffect(() => {
    if (faqData) {
      setFormData({
        title: faqData.title || '',
        description: faqData.description || '',
        packageId: faqData.packageId || ''  // ✅ fixed
      })
    }
  }, [faqData])


  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = async () => {
    try {
      setLoading(true)
      await faqsService.updateFaq(faqData._id, {
        title: formData.title,
        description: formData.description,
        packageId: formData.packageId
      })
      toast.success('FAQ updated successfully')
      onClose(true)
    } catch (err) {
      console.error('Update failed:', err.response?.data || err.message)
      toast.error('Failed to update FAQ')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={() => onClose(false)} fullWidth maxWidth="sm">
      {/* Dialog Title with Close Button */}
      <DialogTitle
        sx={{
          m: 0,
          p: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <Typography variant="h4">Edit FAQ</Typography>
        <IconButton onClick={() => onClose(false)}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={2} mt={1}>
          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              label="Title *"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </Grid>

          {/* Choose Package */}
          <Grid item xs={12}>
            <CustomTextField
              select
              fullWidth
              label="Choose Package *"
              name="packageId"
              value={formData.packageId}
              onChange={handleChange}
              required
            >
              <MenuItem value="" disabled>
                Select a package
              </MenuItem>
              {packageList.map(pkg => (
                <MenuItem key={pkg._id} value={pkg._id}>
                  {pkg.title}
                </MenuItem>
              ))}
            </CustomTextField>
          </Grid>

          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              label="Description *"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={4}
              required
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => onClose(false)} color="secondary">
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          disabled={loading || !formData.title || !formData.description || !formData.packageId}
        >
          {loading ? 'Saving...' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditFaq
