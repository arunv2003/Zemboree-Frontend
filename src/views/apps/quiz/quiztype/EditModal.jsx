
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
import { MenuItem, TextField } from '@mui/material'

// Services
import quizRoute from '@/services/quiz/quiztypeServices'
import { toast } from 'react-toastify'

function EditModal({ open, getdata, handleClose, selectedId }) {
    // Initialize all state with default values
    const defaultState = {
        type: '',
        description: '',
        icon: null,
        status: 'INACTIVE',
    }

    const [AddData, setAddData] = useState(defaultState)
    const [formErrors, setFormErrors] = useState({})
   
   
    const [isLoading, setIsLoading] = useState(false)

    // Fetch data when modal opens or selectedId changes
    useEffect(() => {
        const fetchData = async () => {
            if (open && selectedId) {
                setIsLoading(true)
                try {
                    const response = await quizRoute.getdatabyid(selectedId)
                    if (response.success) {
                        setAddData({
                            type: response.data.type,
                            description: response.data.description,
                            status: response.data.status,
                        })
                        if (response.data.icon) {
                            setExistingImageUrl(response.data.icon)
                        }
                    }
                } catch (error) {
                    console.error("Error fetching data:", error)
                    toast.error("Failed to fetch quiz type data")
                } finally {
                    setIsLoading(false)
                }
            }
        }

        fetchData()
    }, [open, selectedId]) // This will run every time the modal opens or selectedId changes

    // Reset all state when modal closes
    useEffect(() => {
        if (!open) {
            setAddData(defaultState)
            setImage({ icon: null })
            setFormErrors({})
            setExistingImageUrl('')
        }
    }, [open])

 

  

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
                    Edit Quiz Type
                </Typography>
                <DialogCloseButton onClick={handleClose} disableRipple>
                    <i className='tabler-x' />
                </DialogCloseButton>
            </DialogTitle>
            <DialogContent>
                {isLoading ? (
                    <div className="flex justify-center items-center h-64">
                        <Typography>Loading...</Typography>
                    </div>
                ) : (
                    <>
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

                        {/* Icon section */}
                        <div className='mt-4'>
                            <label htmlFor='icon' className='text-sm'>
                                Icon
                            </label>
                            <div>
                                <Button
                                    variant='outlined'
                                    component='label'
                                    className='w-96'
                                >
                                    Upload File
                                    <input
                                        type='file'
                                        hidden
                                        name='icon'
                                        onChange={onchangeimage}
                                        key={image.icon ? 'file-selected' : 'file-empty'}
                                    />
                                </Button>
                                {existingImageUrl && !image.icon && (
                                    <div className='mt-2'>
                                        <Typography variant='body2' className='text-green-700'>
                                            Current Image:
                                        </Typography>
                                        <img
                                            src={existingImageUrl}
                                            alt="Current icon"
                                            className='h-20 mt-2'
                                        />
                                    </div>
                                )}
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
                                value={AddData.status || 'INACTIVE'}
                                onChange={handleChange}
                                error={!!formErrors.status}
                                helperText={formErrors.status}
                            >
                                <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                                <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
                            </CustomTextField>
                        </div>
                    </>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose} variant='tonal' color='secondary'>
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant='contained'
                    disabled={isLoading}
                >
                    Update Quiz Type
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default EditModal
