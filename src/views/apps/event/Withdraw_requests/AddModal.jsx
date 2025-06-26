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
import { Autocomplete, createFilterOptions, MenuItem } from '@mui/material'
import BannerRoute from '@/services/utsav/banner/bannerServices'
import WithdrawService from '@/services/event/event_mgmt/WithdrawService'
import { toast } from 'react-toastify'

// import Quiztype from '../quiztype/quiztype'

const AddModal = ({ open, handleClose, handleClickOpen }) => {

    const [Adddata, setAdddata] = useState({
        status: "INACTIVE"
    });
    const [formErrors, setFormErrors] = useState({})
    const [image, setImage] = useState({ status: null })

    const validateFields = (data) => {
        let errors = {}
        if (!data.total_amount) errors.total_amount = 'Sorting id is required'
        if (!data.req_amount) errors.req_amount = 'Category Name is required'
        if (!data.organizer) errors.organizer = 'Organizer is required'
        if (!data.status) errors.status = 'status is required'

        return errors
    }

    // search
    const [inputValue, setInputValue] = useState('');
    const [SearchData, setSearchData] = useState([]);
    const [searchValue, setSearchValue] = useState('');
    const onSearch = (e) => {
        setSearchValue({ ...searchValue, [e.target.name]: e.target.value });
    }

    const handleSearch = async (searchValue) => {
        if (searchValue?.length >= 3) {
            const response = await BannerRoute.getsearch({ search: searchValue });
            if (response.success === true) {
                setSearchData(response.data);
            }
        } else {
            setSearchData([]);
        }
    };

    useEffect(() => { handleSearch() }, [searchValue]);

    const filter = createFilterOptions();


    // // Handle form field changes
    const handleChange = (e) => {
        const { name, value } = e.target
        setAdddata(prev => ({ ...prev, [name]: value }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }))
        }
    }


    console.log(Adddata)


    // handle submit
    const handleSubmit = async () => {
        const errors = validateFields({ ...Adddata })
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }



        try {
            const response = await WithdrawService.Post(Adddata)
            if (response.success === true) {
                toast.success(response.message)
                handleClose()
            }
        } catch (error) {
            toast.error("Failed to Add")
            // console.error(error)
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
                        Add Withdraw Request
                    </Typography>
                    <DialogCloseButton onClick={handleClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>

                    <div className='m-2'>
                        <CustomTextField
                            className='w-96'
                            name='total_amount'
                            label='Total Amount'
                            onChange={handleChange}
                            value={Adddata.total_amount || ''}
                            multiline
                            rows={1}
                            variant='outlined'
                            error={!!formErrors.total_amount}
                            helperText={formErrors.total_amount}
                        />
                    </div>
                    <div className='m-2'>
                        <CustomTextField
                            className='w-96'
                            name='req_amount'
                            label='Request Amount'
                            onChange={handleChange}
                            value={Adddata.req_amount || ''}
                            multiline
                            rows={1}
                            variant='outlined'
                            error={!!formErrors.req_amount}
                            helperText={formErrors.req_amount}
                        />
                    </div>

                    <div className='mx-2'>

                        <Autocomplete
                            className="w-96"
                            freeSolo
                            options={SearchData}
                            filterOptions={(options, state) => {
                                const input = state.inputValue.toLowerCase();
                                return options.filter((option) => {
                                    const companyName = option.companyInfo?.companyName?.toLowerCase() || '';
                                    const vendorId = option.vendorId?.toLowerCase() || '';
                                    const phoneNo = option.contactInfo?.phoneNo?.toLowerCase() || '';
                                    return (
                                        companyName.includes(input) ||
                                        vendorId.includes(input) ||
                                        phoneNo.includes(input)
                                    );
                                });
                            }}
                            getOptionLabel={(option) =>
                                option.companyInfo?.companyName ||
                                option.vendorId ||
                                option.contactInfo?.phoneNo ||
                                ''
                            }
                            onInputChange={(event, newInputValue) => {
                                setInputValue(newInputValue);
                                handleSearch(newInputValue);
                            }}
                            onChange={(event, newValue) => {
                                if (newValue && newValue._id) {
                                    setAdddata(prev => ({
                                        ...prev,
                                        organizer: newValue._id
                                    }));
                                    setFormErrors(prev => ({ ...prev, organizer: '' }));
                                }
                            }}
                            renderInput={(params) => (
                                <CustomTextField
                                    {...params}
                                    className='w-96'
                                    label="Search Organizer/Vendor"
                                    variant="outlined"
                                    placeholder="Type at least 3 characters"
                                    error={!!formErrors.organizer}
                                    helperText={formErrors.organizer}
                                />
                            )}
                            renderOption={(props, option) => (
                                <li {...props} key={option._id}>
                                    {option.companyInfo?.companyName} - {option.vendorId} - {option.contactInfo?.phoneNo}
                                </li>
                            )}
                            noOptionsText={
                                inputValue.length < 3
                                    ? "Type at least 3 characters to search"
                                    : "No Organizer/Vendor found"
                            }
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
                            <MenuItem value='PENDING'>PENDING</MenuItem>

                        </CustomTextField>
                    </div>



                </DialogContent>
                <DialogActions>
                    <Button onClick={handleSubmit} variant='contained'>
                        Add
                    </Button>
                    <Button onClick={handleClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default AddModal
