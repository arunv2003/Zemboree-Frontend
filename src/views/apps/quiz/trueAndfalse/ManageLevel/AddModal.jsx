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
import { MenuItem } from '@mui/material'
import QuizCategoryRoute from '@/services/quiz/quizCategoryServices'
import QuizSubCategoryRoute from '@/services/quiz/quizSubCategoryService'
import Subcategory from '@/views/apps/subcategory'
import QuizLevelRoute from '@/services/quiz/quizLevel.route'
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'
import FunAndLearnLevelRoute from '@/services/quiz/funAndLearn/LevelServices'
import FunCategoryRoute from '@/services/quiz/funAndLearn/CategoryService'
import FunAndLearnSubCategoryRoute from '@/services/quiz/funAndLearn/SubCategoryService'
import TrueAndFalseCategoryRoute from '@/services/quiz/trueAndFalse/CategoryService'
import TrueAndFalseSubCategoryRoute from '@/services/quiz/trueAndFalse/SubCategoryService'
import TrueAndFalseLevelRoute from '@/services/quiz/trueAndFalse/LevelServices'

// import Quiztype from '../quiztype/quiztype'

const AddModal = ({ open, handleClose, handleClickOpen, GetLevelFun }) => {

    const [Adddata, setAdddata] = useState({
        status: "INACTIVE"
    });
    const [formErrors, setFormErrors] = useState({})

    // fetch category
    const [category, setcategory] = useState([]);
    const [subcategory, setsubcategory] = useState([]);


    const validateFields = (data) => {
        let errors = {}
        if (!data.category) errors.category = 'Category is required'
        if (!data.subcategory) errors.subcategory = 'Sub Category  is required'
        if (!data.status) errors.status = 'Status is required'
        if (!data.status) errors.status = 'Status is required'
        if (!data.terms) errors.terms = 'Terms and Conditions is required'
        if (!data.title) errors.title = 'Title is required'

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


    // console.log(Adddata)

    const { hasPermission } = useAuth();



    const fetchcategory = async () => {
        const res = await TrueAndFalseCategoryRoute.Get();
        setcategory(res.data);
    }


    useEffect(() => {
        fetchcategory() 
    }, []);

    // fetch Sub Category 

    const fetchsubcategory = async () => {
        const res = await TrueAndFalseSubCategoryRoute.Get();
        setsubcategory(res.data);
    }


    useEffect(() => {
        fetchsubcategory()
    }, []);

    useEffect(() => {
        if (open) {
            setAdddata({
                status: "INACTIVE",

                // Add other default fields if needed
            });
            setFormErrors({});

        }
    }, [open]);


    // console.log(Adddata, "hii")

    // handle submit
    const handleSubmit = async () => {
        const errors = validateFields({ ...Adddata })
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }



        try {
            const response = await TrueAndFalseLevelRoute.Post(Adddata)
            // console.log(, "hiiii")
            if (response.success === true) {
                toast.success(response?.message)
                GetLevelFun()
                handleClose()
            }
            else {
                toast.error(response?.message)

            }
        } catch (error) {
            toast.error("Failed to Add Level");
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
                        Add Level In Quiz Zone
                    </Typography>
                    <DialogCloseButton onClick={handleClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>
                    <Typography>
                        <div >
                            <CustomTextField
                                className='m-2 w-96'
                                select
                                name='category'
                                label='Category'
                                value={Adddata.category || ''}
                                onChange={e => setAdddata({ ...Adddata, category: e.target.value })}
                                error={!!formErrors.category}
                                helperText={formErrors.category}
                            >
                                <MenuItem value="" disabled>Select Category</MenuItem>
                                {category
                                    .filter(type => type.status === 'ACTIVE')
                                    .map(type => (
                                        <MenuItem key={type._id} value={type._id}>
                                            {type.categoryName}
                                        </MenuItem>
                                    ))}
                            </CustomTextField>
                        </div>



                        <div>
                            <CustomTextField
                                className='m-2 w-96'
                                select
                                name='subcategory'
                                label='Sub Category'
                                value={Adddata.subcategory || ''}
                                onChange={e => setAdddata({ ...Adddata, subcategory: e.target.value })}
                                error={!!formErrors.subcategory}
                                helperText={formErrors.subcategory}
                            >
                                <MenuItem value="" disabled>Select SubCategory</MenuItem>
                                {subcategory
                                    .filter(type => type.status === 'ACTIVE')
                                    .map(type => (
                                        <MenuItem key={type._id} value={type._id}>
                                            {type.categoryName}
                                        </MenuItem>
                                    ))}
                            </CustomTextField>
                        </div>




                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='title'
                                label='Title'
                                onChange={handleChange}
                                value={Adddata.title || ''}
                                multiline
                                rows={1}
                                variant='outlined'
                                error={!!formErrors.title}
                                helperText={formErrors.title}
                            />
                        </div>

                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='maxQues'
                                label='Maximum Questions'
                                onChange={handleChange}
                                value={Adddata.maxQues || ''}
                                multiline
                                rows={1}
                                variant='outlined'
                                error={!!formErrors.maxQues}
                                helperText={formErrors.maxQues}
                            />
                        </div>

                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='winning'
                                label='Winning Percentage'
                                onChange={handleChange}
                                value={Adddata.winning || ''}
                                multiline
                                rows={1}
                                variant='outlined'
                                error={!!formErrors.winning}
                                helperText={formErrors.winning}
                            />
                        </div>

                        <div className='m-2'>
                            <CustomTextField
                                className='w-96'
                                name='level'
                                label='Level'
                                onChange={handleChange}
                                value={Adddata.level || ''}
                                multiline
                                rows={1}
                                variant='outlined'
                                error={!!formErrors.title}
                                helperText={formErrors.title}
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
                    {hasPermission('quiz_trueAndFalse:add') &&
                        <Button onClick={handleSubmit} variant='contained'>
                            Add Level
                        </Button>}
                    <Button onClick={handleClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default AddModal
