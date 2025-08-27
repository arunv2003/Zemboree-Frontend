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
  Typography
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import CustomTextField from '@/@core/components/mui/TextField'
import faqsService from '@/services/utsav-packages/faqs.Service'

const EditFaq = ({ open, onClose, faqData }) => {
  const [formData, setFormData] = useState({ title: '', description: '' })

  useEffect(() => {
    if (faqData) {
      setFormData({
        title: faqData.title || '',
        description: faqData.description || ''
      })
    }
  }, [faqData])

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

 const handleSave = async () => {
  try {
    await faqsService.updateFaq(faqData._id, formData)  // ✅ correct function
    onClose(true) // refresh parent list
  } catch (err) {
    console.error('Update failed:', err.response?.data || err.message)
  }
}


  return (
    <Dialog open={open} onClose={() => onClose(false)} fullWidth maxWidth="sm">
      {/* Custom Dialog Title with Close Button */}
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
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <CustomTextField
              fullWidth
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              multiline
              rows={4}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={() => onClose(false)} color="secondary">
          Cancel
        </Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default EditFaq
