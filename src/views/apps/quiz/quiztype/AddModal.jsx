'use client'
import React, { useEffect, useState } from 'react'
// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { Autocomplete, createFilterOptions, IconButton, InputAdornment, MenuItem, TextField } from '@mui/material'
import Grid from '@mui/material/Grid2'

// Services
import quizRoute from '@/services/quiz/quiztypeServices'
import { toast } from 'react-toastify'

function AddModal({ open, getdata, handleClose }) {
    // Initialize all state with default values
    const defaultState = {
        type: '',
        description: '',
        icon: null,
        status: 'INACTIVE',
    }

    const [AddData, setAddData] = useState(defaultState)
    const [formErrors, setFormErrors] = useState({})
    const [image, setImage] = useState({ icon: null })
    const [inputValue, setInputValue] = useState('')

    // Reset all state when modal closes
    useEffect(() => {
        if (!open) {
            setAddData(defaultState)
            setImage({ icon: null })
            setFormErrors({})
            setInputValue('')
        }
    }, [open])

    // Validation function
    const validateFields = (data) => {
        let errors = {}
        if (!data.type) errors.type = 'Quiz Type is required'
        if (!data.description) errors.description = 'Short Description is required'
        if (!data.status) errors.status = 'Status is required'
        if (!image.icon) errors.icon = 'Icon is required'

        return errors
    }

    // Handle form field changes
    const handleChange = (e) => {
        const { name, value } = e.target
        setAddData(prev => ({ ...prev, [name]: value }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }))
        }
    }

    // image upload handler
    const onchangeimage = (e) => {
        const { name, files } = e.target

        if (files && files.length > 0) {
            const file = files[0]
            setImage(prev => ({
                ...prev,
                [name]: file,
            }))
            // Clear error when file is selected
            if (formErrors[name]) {
                setFormErrors(prev => ({ ...prev, [name]: '' }))
            }
        }
    }

    // Handle form submission
    const handleSubmit = async () => {
        const errors = validateFields({ ...AddData, ...image })
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }

        const formData = new FormData()
        formData.append("type", AddData.type)
        formData.append("description", AddData.description)
        formData.append("icon", image.icon)
        formData.append("status", AddData.status)

        try {
            const response = await quizRoute.Post(formData)
            if (response.success === true) {
                toast.success(response.message)
                getdata()
                handleClose()
            }
        } catch (error) {
            toast.error("Failed to add banner")
            console.error(error)
        }
    }

    return (
        <Dialog
            onClose={handleClose}
            aria-labelledby='customized-dialog-title'
            open={open}
            className='w-full'
            maxWidth='md'
            PaperProps={{ sx: { overflow: 'visible' } }}
        >
            <DialogTitle id='customized-dialog-title'>
                <Typography variant='h5' component='span'>
                    Add Quiz Type
                </Typography>
                <DialogCloseButton onClick={handleClose} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
            </DialogTitle>
            <DialogContent>
                <div>
                    <CustomTextField
                        className='w-96'
                        name='type'
                        label='Type'
                        onChange={handleChange}
                        value={AddData.type || ''}
                        multiline
                        rows={1}
                        variant='outlined'
                        error={!!formErrors.type}
                        helperText={formErrors.type}
                    />
                </div>

                {/* Web thumbnail section */}
                <div>
                    <label htmlFor='icon' className='text-sm'>
                        Icon
                    </label>
                    <div>
                        <Button
                            variant='outlined'
                            component='label'
                            className='w-96'
                            error={!!formErrors.icon}
                        >
                            Upload File
                            <input
                                type='file'
                                hidden
                                name='icon'
                                onChange={onchangeimage}
                                key={image.icon ? 'file-selected' : 'file-empty'} // Add key to force re-render
                            />
                        </Button>
                        {image.icon && (
                            <Typography variant='body2' className='mt-2 text-green-700'>
                                Selected: {image.icon.name}
                            </Typography>
                        )}
                        {formErrors.icon && (
                            <Typography variant='body2' color="error">
                                {formErrors.icon}
                            </Typography>
                        )}
                    </div>
                </div>

                <div className='flex flex-col'>
                    <div className='my-3'>
                        <TextField
                            className='w-96'
                            name='description'
                            label='Short Description'
                            onChange={handleChange}
                            fullWidth
                            multiline
                            rows={4}
                            variant='outlined'
                            value={AddData.description || ''}
                            error={!!formErrors.description}
                            helperText={formErrors.description}
                        />
                    </div>
                </div>

                <div>
                    <CustomTextField
                        select
                        className='w-96'
                        name='status'
                        label='Status'
                        value={AddData.status}
                        onChange={handleChange}
                        error={!!formErrors.status}
                        helperText={formErrors.status}
                    >
                        <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                        <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
                    </CustomTextField>
                </div>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} variant='tonal' color='secondary'>
                    Cancel
                </Button>
                <Button onClick={handleSubmit} variant='contained'>
                    Add Quiz Type
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default AddModal
