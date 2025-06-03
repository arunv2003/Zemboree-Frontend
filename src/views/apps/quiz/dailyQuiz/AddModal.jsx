'use client'
// React Imports
import { useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { MenuItem } from '@mui/material'
import Grid from '@mui/material/Grid2'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
import { add } from 'date-fns'
import DailyQuizRoute from '@/services/quiz/dailyQuizServices'
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'

// import Quiztype from '../quiztype/quiztype'

const AddModal = ({ open, handleClose, handleClickOpen, GetDailyQuizFun }) => {
    const [date, setDate] = useState(new Date())

    const { hasPermission } = useAuth();
    const [Adddata, setAdddata] = useState({
        status: "INACTIVE"
    });
    const [formErrors, setFormErrors] = useState({})


    const validateFields = (data) => {
        let errors = {}
        if (!data.date) errors.date = 'Date is required'
        if (!data.participate_point) errors.participate_point = 'Participate Point is required'
        if (!data.status) errors.status = 'Status is required'
        if (!data.prize) errors.prize = 'Prize is required'
        if (!data.terms) errors.terms = 'Term and condition is required'

        return errors
    }


    // // Handle form field changes
    const handleChange = (e) => {
        const { name, value } = e.target
        setAdddata(prev => ({ ...prev, [name]: value }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }))
        }
    }




    // handle submit
    const handleSubmit = async () => {
        const errors = validateFields({ ...Adddata })
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }



        try {
            const response = await DailyQuizRoute.Post(Adddata)
            if (response.success === true) {
                toast.success(response.message)
                GetDailyQuizFun();
                handleClose()
            }
        } catch (error) {
            toast.error("Failed to add Daily Quiz")
            console.error(error)
        }
    }

    return (
        <>

            <Dialog
                onClose={handleClose}
                aria-labelledby='customized-dialog-title'
                open={open}
                closeAfterTransition={false}
                PaperProps={{ sx: { overflow: 'visible' } }}
            >
                <DialogTitle id='customized-dialog-title'>
                    <Typography variant='h5' component='span'>
                        Add Daily Quiz
                    </Typography>
                    <DialogCloseButton onClick={handleClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>
                    <Typography>


                        <Grid size={{ xs: 12, md: 4 }}>
                            <AppReactDatepicker
                                selected={Adddata.date ? new Date(Adddata.date) : date}
                                className='m-2 w-96'
                                minDate={new Date()}
                                id='basic-input'
                                onChange={date => setAdddata({ ...Adddata, date: date })}
                                placeholderText='Click to select a date'
                                customInput={<CustomTextField label='Date' fullWidth error={!!formErrors.date}
                                    helperText={formErrors.date} />}
                            />
                        </Grid>

                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='participate_point'
                                label='Participate Point'
                                onChange={handleChange}
                                value={Adddata.participate_point || ''}
                                multiline
                                rows={1}
                                variant='outlined'
                                error={!!formErrors.participate_point}
                                helperText={formErrors.participate_point}
                            />
                        </div>
                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='prize'
                                label='Prize'
                                onChange={handleChange}
                                value={Adddata.prize || ''}
                                multiline
                                rows={1}
                                variant='outlined'
                                error={!!formErrors.prize}
                                helperText={formErrors.prize}
                            />
                        </div>

                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='terms'
                                label='Terms and Conditions'
                                onChange={handleChange}
                                value={Adddata.terms || ''}
                                multiline
                                rows={4}
                                variant='outlined'
                                error={!!formErrors.terms}
                                helperText={formErrors.terms}
                            />
                        </div>


                        <div className='m-2'>
                            <CustomTextField
                                select
                                className='w-96'
                                name='status'
                                label='Status'
                                value={Adddata.status}
                                onChange={handleChange}
                                error={!!formErrors.status}
                                helperText={formErrors.status}
                            >
                                <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                                <MenuItem value='INACTIVE'>INACTIVE</MenuItem>
                            </CustomTextField>
                        </div>





                    </Typography>
                </DialogContent>
                <DialogActions>
                    {hasPermission('quiz_dailyquiz:add') &&
                        <Button onClick={handleSubmit} variant='contained'>
                            Add Daily Quiz
                        </Button>
                    }
                    <Button onClick={handleClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default AddModal
