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
import { toast } from 'react-toastify'
import { useAuth } from '@/contexts/AuthContext'
import FunAndLearnLevelRoute from '@/services/quiz/funAndLearn/LevelServices'
import FunCategoryRoute from '@/services/quiz/funAndLearn/CategoryService'
import FunAndLearnSubCategoryRoute from '@/services/quiz/funAndLearn/SubCategoryService'
import GuesTheWordCategoryRoute from '@/services/quiz/guesstheword/CategoryService'
import GuesTheWordSubCategoryRoute from '@/services/quiz/guesstheword/SubCategoryService'
import GuesTheWordLevelRoute from '@/services/quiz/guesstheword/LevelServices'


// import Quiztype from '../quiztype/quiztype'

const EditModal = ({ levelEditOpen, handlelevelEditClose, GetLevelFun, selectedLevel }) => {

    const [EditData, setEditData] = useState({
        status: selectedLevel?.status || "INACTIVE"
    });

    const [formErrors, setFormErrors] = useState({})

    // fetch category
    const [category, setcategory] = useState([]);
    const [subcategory, setsubcategory] = useState([]);

    console.log(selectedLevel, "hiii")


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
        setEditData(prev => ({ ...prev, [name]: value }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }))
        }
    }


    // console.log(EditData)

    const { hasPermission } = useAuth();



    const fetchcategory = async () => {
        const res = await GuesTheWordCategoryRoute.Get();
        setcategory(res.data);
    }


    useEffect(() => {
        fetchcategory()
    }, []);

    // fetch Sub Category 

    const fetchsubcategory = async () => {
        const res = await GuesTheWordSubCategoryRoute.Get();
        setsubcategory(res.data);
    }


    useEffect(() => {
        fetchsubcategory()
    }, []);

    // console.log(EditData, "hii")

    useEffect(() => {
        if (selectedLevel) {
            setEditData({
                category: selectedLevel?.category?._id || '',
                subcategory: selectedLevel?.subcategory?._id || '',
                title: selectedLevel?.title || '',
                maxQues: selectedLevel?.maxQues || '',
                winning: selectedLevel?.winning || '',
                level: selectedLevel?.level || '',
                terms: selectedLevel?.terms || '',
                status: selectedLevel?.status || 'INACTIVE'
            });
        }
    }, [selectedLevel]);


    // handle submit
    const handleSubmit = async () => {
        const errors = validateFields({ ...EditData })
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }




        const response = await GuesTheWordLevelRoute.putData(selectedLevel?._id, EditData)

        if (response.success == true) {
            toast.success(response?.message)
            GetLevelFun()
            handlelevelEditClose()
        }
        else {
            toast.error(response?.message)

        }

    }

    return (
        <>

            <Dialog
                onClose={handlelevelEditClose}
                aria-labelledby='customized-dialog-title'
                open={levelEditOpen}
                closeAfterTransition={false}
                PaperProps={{ sx: { overflow: 'visible' } }}
            >
                <DialogTitle id='customized-dialog-title'>
                    <Typography variant='h5' component='span'>
                        Edit Level In Guess The Word    
                    </Typography>
                    <DialogCloseButton onClick={handlelevelEditClose} disableRipple>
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
                                value={EditData.category || ''}
                                onChange={e => setEditData({ ...EditData, category: e.target.value })}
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
                                value={EditData.subcategory || ''}
                                onChange={e => setEditData({ ...EditData, subcategory: e.target.value })}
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
                                value={EditData.title || ''}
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
                                value={EditData.maxQues || ''}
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
                                value={EditData.winning || ''}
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
                                value={EditData.level || ''}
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
                                value={EditData.terms || ''}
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
                                value={EditData.status}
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
                    {hasPermission('quiz_guesetheword:edit') &&
                        <Button onClick={handleSubmit} variant='contained'>
                            Edit Level
                        </Button>}
                    <Button onClick={handlelevelEditClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default EditModal
