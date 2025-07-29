'use client'
// React Imports
import { useEffect, useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'

import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { Autocomplete, Avatar, MenuItem } from '@mui/material'

import { toast } from 'react-toastify'
// import eventRoute from '@/services/event/eventServices'

// import Quiztype from '../quiztype/quiztype'



const AddModal = (props) => {

    const {
        // 
        open, handleClose, handleClickOpen,
        // event Search
        EventSearch, event, setevent, AddBanner, inputValueArtist,
        setInputValueArtist,
        setsearch,
        search,

        // fromError
        validateFields,
        formErrors,
        setFormErrors,

        // image Name and onchange for image
        imageName,
        setImageName,
        onchangeimage,
        // fetch banner
        FetchBanner,
        // add state
        Adddata,
        setAdddata
    } = props



    // clear the previous data when open modal
    useEffect(() => {
        setAdddata([]);
        setInputValueArtist('')
    }, [open]);






    // Add Banner
    const handleSubmit = async () => {
        const errors = validateFields({ ...Adddata })
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }
        try {
            const response = await AddBanner(Adddata)
            if (response.success === true) {
                toast.success(response?.message)
                FetchBanner();
                handleClose();
            }
        } catch (error) {
            toast.error("Failed to add banner")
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
                        Add Home Banner
                    </Typography>
                    <DialogCloseButton onClick={handleClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>

                    <Autocomplete
                        options={event.filter(e => typeof e?.event_title === 'string')}
                        className="w-96 mx-2"
                        value={event.find(e => e._id === Adddata.event) || null}
                        inputValue={inputValueArtist}
                        onInputChange={(event, newInputValue, reason) => {
                            if (reason !== 'reset') {
                                setInputValueArtist(newInputValue);
                                setsearch(newInputValue); // <-- triggers useEffect
                            }
                        }}
                        onChange={(e, newValue) =>
                            setAdddata(prev => ({
                                ...prev,
                                event: newValue?._id || '',
                            }))
                        }
                        getOptionLabel={(option) => option?.event_title || ''}
                        isOptionEqualToValue={(option, value) => option._id === value._id}
                        filterOptions={(options, { inputValue }) => options} // skip frontend filtering
                        renderOption={(props, option) => (
                            <li {...props} key={option._id}>
                                {option.event_title}
                            </li>
                        )}
                        noOptionsText={
                            inputValueArtist.length < 3
                                ? 'Type at least 3 characters to search'
                                : 'No events found'
                        }
                        renderInput={(params) => (
                            <CustomTextField
                                {...params}
                                label="Event"
                                variant="outlined"
                                fullWidth
                                placeholder="Type at least 3 characters..."
                                error={!!formErrors.event}
                                helperText={formErrors.event}
                            />
                        )}
                    />



                    <div className='m-2'>
                        <label htmlFor='icon' className='text-sm'>
                            Image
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
                                    key={Adddata.icon ? 'file-selected' : 'file-empty'} // Add key to force re-render
                                />
                            </Button>
                            {Adddata.icon && (
                                <Typography variant='body2' component={'div'} className='mt-2 text-green-700 truncate w-96 align-bottom'>
                                    Selected: {imageName}
                                    <Avatar src={Adddata?.icon} />
                                </Typography>
                            )}
                            {formErrors.icon && (
                                <Typography variant='body2' color="error">
                                    {formErrors.icon}
                                </Typography>
                            )}
                        </div>
                    </div>







                    {/* </Typography> */}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                    <Button onClick={handleSubmit} variant='contained'>
                        Add Banner
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default AddModal
