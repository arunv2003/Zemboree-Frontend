'use client'
// React Imports
import { useEffect, useState } from 'react'
import Radio from '@mui/material/Radio'
import RadioGroup from '@mui/material/RadioGroup'
import FormControlLabel from '@mui/material/FormControlLabel'

// MUI Imports
import Button from '@mui/material/Button'


import { Avatar, Card, Checkbox, CircularProgress, FormControl, FormGroup, FormLabel, Grid, InputAdornment, MenuItem, TextField, Typography } from '@mui/material'
import CustomTextField from '@/@core/components/mui/TextField'
import AppReactDatepicker from '@/libs/styles/AppReactDatepicker'
// import Grid from '@mui/material/Grid2'
import { IconButton, Box } from '@mui/material'
import { Plus, Trash2 } from 'lucide-react'
import voucherRoute from '@/services/utsav/voucher'
import categoryRoute from '@/services/utsav/category'
import CouponRoute from '@/services/utsav/managecoupon/manage'



import { toast } from 'react-toastify'
import { redirect, useParams } from 'next/navigation'

import { useAuth } from '@/contexts/AuthContext'
import Link from '@/components/Link'
import ImageService from '@/services/imageService'

const ApprovalEdit = () => {
    const [voucherTypes, setVoucherTypes] = useState([])
    const [categoryTypes, setcategoryTypes] = useState([])
    const [addcoupondata, setaddcoupondata] = useState({
        vouchertype: '',
        category: '',
        images: [{ webimage: '', thumbnailimage: '', mobimage: '' }],
        description: [{ title: '', desc: [''] }],
        terms: [],
        status: "PENDING",
        // discountType: '',
        // fixedvalue: '',
        // percentage: '',
        how_to_redeem: [],
        country: '',
        state: '',
        city: '',
        area: '',
    })
    const [fields, setFields] = useState([''])
    const [termsfields, settermFields] = useState([''])

    // handle

    const handleAddField = () => {
        setFields([...fields, ''])
    }

    const handleRemoveField = index => {
        const newFields = [...fields]
        newFields.splice(index, 1)
        setFields(newFields)
    }

    //   const handleChange = (index, event) => {
    //     const newFields = [...fields]
    //     newFields[index] = event.target.value
    //     setFields(newFields)
    //     setaddcoupondata(prev => ({
    //       ...prev,
    //       how_to_redeem: newFields
    //     }))
    //   }
    const handleChange = (index, event) => {
        const newFields = [...fields]
        newFields[index] = event.target.value
        setFields(newFields)
        setaddcoupondata(prev => ({
            ...prev,
            how_to_redeem: newFields
        }))
    }

    // 



    // handle fields
    const handleTermAddField = () => {
        settermFields([...termsfields, ''])
    }

    const handleTermsRemoveField = index => {
        const newFields = [...termsfields]
        console.log(index, "indx")
        // newFields.pop(index)
        newFields.splice(index, 1)
        settermFields(newFields)
    }

    const handleTermChange = (index, event) => {
        const newFields = [...termsfields]
        newFields[index] = event.target.value
        settermFields(newFields)
        setaddcoupondata(prev => ({
            ...prev,
            terms: newFields
        }))
    }



    // description 
    // 🟢 Handle Title Change
    const handleDescriptionTitleChange = (blockIndex, e) => {
        const updated = [...addcoupondata.description]
        updated[blockIndex].title = e.target.value
        setaddcoupondata(prev => ({ ...prev, description: updated }))
    }

    // 🔵 Handle Desc Line Change
    const handleDescriptionDescChange = (blockIndex, descIndex, e) => {
        const updated = [...addcoupondata.description]
        updated[blockIndex].desc[descIndex] = e.target.value
        setaddcoupondata(prev => ({ ...prev, description: updated }))
    }

    // ➕ Add New Desc Line
    const handleAddDescLine = (blockIndex) => {
        const updated = [...addcoupondata.description]
        updated[blockIndex].desc.push('')
        setaddcoupondata(prev => ({ ...prev, description: updated }))
    }

    // ❌ Remove Desc Line
    const handleRemoveDescLine = (blockIndex, descIndex) => {
        const updated = [...addcoupondata.description]
        updated[blockIndex].desc.splice(descIndex, 1)
        setaddcoupondata(prev => ({ ...prev, description: updated }))
    }

    // ➕ Add Entire Description Block
    const handleAddDescriptionBlock = () => {
        setaddcoupondata(prev => ({
            ...prev,
            description: [...prev.description, { title: '', desc: [''] }]
        }))
    }

    // ❌ Remove Entire Description Block
    const handleRemoveDescriptionBlock = (blockIndex) => {
        const updated = [...addcoupondata.description]
        updated.splice(blockIndex, 1)
        setaddcoupondata(prev => ({ ...prev, description: updated }))
    }



    // discount

    // const [discountType, setDiscountType] = useState(addcoupondata.discountType || '')
    // const [fixedValue, setFixedValue] = useState('')
    // const [percentage, setPercentage] = useState('')

    // const handleChangediscount = event => {
    //     setDiscountType(event.target.value)
    // }
    // //

    const [date, setDate] = useState(new Date())

    // add coupon onchange and state

    // onchange
    const onAddcoupon = e => {
        const { name, value } = e.target
        setaddcoupondata(prev => ({
            ...prev,
            [name]: value
        }))
    }





    // fetch voucher
    const fetchData = async () => {
        let response = await voucherRoute.getVoucher()
        // console.log(response.data)
        setVoucherTypes(response.data)
    }

    useEffect(() => {
        fetchData(), getcategorydata()
    }, [])

    // fetch category
    const getcategorydata = async () => {
        const response = await categoryRoute.getcategory()
        // console.log(response.data)
        setcategoryTypes(response.data)
    }


    // form
    const [formErrors, setFormErrors] = useState({})



    const validateFields = data => {
        let errors = {}

        // Validate discount fields conditionally
        // if (data.discountType === 'fixed') {
        //     if (!data.fixedvalue) {
        //         errors.fixedvalue = 'Fixed value is required'
        //     }
        // } else if (data.discountType === 'percentage') {
        //     if (!data.percentage) {
        //         errors.percentage = 'Percentage is required'
        //     }
        // }

        // Validate remaining common fields
        if (!data.vouchertype) errors.vouchertype = 'Voucher Type is required'
        if (!data.status) errors.status = 'Status is required'
        if (!data.description[0]) errors.description = 'Deal Description is required'
        if (!data.title) errors.title = 'Title is required'
        if (!data.category) errors.category = 'Category is required'
        if (!data.expiryDate) errors.expiryDate = 'Expiry Date is required'
        if (!data.redeemdays) errors.redeemdays = 'Redeem Days is required'
        if (!data.totaluserAvail) errors.totaluserAvail = 'Total Number of users who can avail this coupon is required'
        if (!data.user_assigned) errors.user_assigned = 'How many coupons per user is required'
        if (!data.redeem_on_single_bill) errors.redeem_on_single_bill = 'Voucher redeem on single bill is required'
        // if (!data.how_to_redeem) errors.how_to_redeem = 'How to redeem is required'
        if (!data.how_to_redeem || !Array.isArray(data.how_to_redeem) || data.how_to_redeem.some(item => !item.trim())) {
            errors.how_to_redeem = 'All How to Redeem steps must be filled'
        }
        if (!data.terms[0]) errors.terms = 'Terms & Conditions are required'
        if (!data.subtitle) errors.subtitle = 'Subtitle is required'
        if (!data.images[0].webimage) {
            errors.webimage = 'Web Image is required'
        }
        if (!data.images[0].mobimage) {
            errors.mobimage = 'Mobile Image is required'
        }

        if (!data.images[0].thumbnailimage) {
            errors.thumbnailimage = 'Thumbnail Image is required'
        }
        if (isNaN(data.original_price) || data.original_price === '') {
            errors.original_price = 'Actual Price of Voucher is required and must be a number'

        }
        return errors
    }



    // id
    const { id } = useParams();



    useEffect(() => {
        const editid = async () => {
            const result = await CouponRoute.getdatabyid(id)
            const data = result.data

            setaddcoupondata({
                ...data,
                how_to_redeem: data.how_to_redeem ?? [''],
                country: data.country?._id || '',
                state: data.state?._id || '',
                city: data.city?._id || '',
                area: data.area?._id || ''
            })

            setFields(data.how_to_redeem ?? [''])
            settermFields(data.terms ?? [''])

            // fetch dependent dropdowns
            if (data.country?._id) states(data.country._id)
            if (data.state?._id) citys(data.state._id)
            if (data.city?._id) area(data.city._id)
        }

        editid()
    }, [])


    // console.log(addcoupondata)

    // post coupon
    const SubmitCoupon = async () => {
        const finalData = { ...addcoupondata, how_to_redeem: fields }

        const errors = validateFields(finalData)
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            return
        }

        setFormErrors({})
        const response = await CouponRoute.putData(id, finalData)
        toast.success('Coupon Updated');
        redirect('/apps/utsav/approval')
    }





    // useEffect(() => {
    //     if (addcoupondata.fixedvalue) {
    //         setDiscountType('fixed');
    //     } else if (addcoupondata.percentage) {
    //         setDiscountType('percentage');
    //     } else {
    //         setDiscountType(''); // Reset if none
    //     }
    // }, [addcoupondata.fixedvalue, addcoupondata.percentage]);


    // img
    const [imageloading, setImageLoading] = useState({});

    const handleImageChange = async (e) => {
        const { name, files } = e.target
        setImageLoading(prev => ({ ...prev, [name]: true }));
        const result = await ImageService.uploadImage({ image: files[0] });
        if (result.data.url) {
            setaddcoupondata(prev => ({
                ...prev,
                images: [
                    {
                        ...prev.images[0],
                        [name]: result.data.url
                    }
                ]
            }));

            if (formErrors[name]) {
                setFormErrors(prev => ({ ...prev, [name]: '' }));
            }
        }

        setImageLoading(prev => ({ ...prev, [name]: false }));
    };








    const { hasPermission } = useAuth();


    return (
        <>
            {/* coupon details */}
            <div className='text-center'>
                <h3>Edit Coupon</h3>
            </div>

            <div className='m-2 p-6 shadow'>
                <div className='flex flex-row justify-between'>
                    <div>
                        <div className='flex justify-center items-center'>
                            <div className='m-4'>
                                <CustomTextField
                                    name='business_id'
                                    className='w-96'
                                    label='Business ID'

                                    value={addcoupondata?.BusinessId?.vendorId || ''}
                                    //   fullWidth
                                    multiline
                                    rows={1} // Increase this for more height
                                    variant='outlined'
                                    disabled
                                />
                            </div>


                        </div>


                        {/* Fix for voucher type */}
                        <CustomTextField
                            className='mx-4 w-96'
                            select
                            name='vouchertype'
                            label='Voucher Type'
                            id='controlled-select'
                            value={addcoupondata.vouchertype?._id || addcoupondata.vouchertype || ''}
                            onChange={e => setaddcoupondata({ ...addcoupondata, vouchertype: e.target.value })}
                            error={!!formErrors.vouchertype}
                            helperText={formErrors.vouchertype}
                        >
                            {[...new Map(voucherTypes.map(item => [item.vouchertype, item])).values()]
                                .filter(type => type.status === 'ACTIVE')
                                .map(type => (
                                    <MenuItem key={type._id} value={type._id}>
                                        {type.vouchertype}
                                    </MenuItem>
                                ))}
                        </CustomTextField>

                        {/* Fix for category */}
                        <div className='m-2 mr-4'>
                            <CustomTextField
                                className='m-2 w-96'
                                select
                                name='category'
                                label='Coupon Category'
                                id='controlled-select'
                                value={addcoupondata.category?._id || addcoupondata.category || ''}
                                onChange={e => setaddcoupondata({ ...addcoupondata, category: e.target.value })}
                                error={!!formErrors.category}
                                helperText={formErrors.category}
                            >
                                {[...new Map(categoryTypes.map(item => [item.categoryname, item])).values()]
                                    .filter(type => type.status === 'ACTIVE')
                                    .map(type => (
                                        <MenuItem key={type._id} value={type._id}>
                                            {type.categoryname}
                                        </MenuItem>
                                    ))}
                            </CustomTextField>
                        </div>


                        <div className='flex flex-col m-2'>
                            <div className='m-2'>
                                <CustomTextField
                                    className='w-96'
                                    name='title'
                                    label='Title'
                                    onChange={onAddcoupon}
                                    // fullWidth
                                    multiline
                                    rows={1} // Increase this for more height
                                    variant='outlined'
                                    value={addcoupondata.title || ''}
                                    error={!!formErrors.title}
                                    helperText={formErrors.title}
                                />
                            </div>
                        </div>

                        <div className='flex flex-col m-2'>
                            <div className='m-2'>
                                <CustomTextField
                                    className='w-96'
                                    name='subtitle'
                                    label='Utsav Voucher Subtitle'
                                    onChange={onAddcoupon}
                                    multiline
                                    rows={1}
                                    variant='outlined'
                                    value={addcoupondata.subtitle || ''}
                                    error={!!formErrors.subtitle}
                                    helperText={formErrors.subtitle}
                                />
                            </div>
                        </div>


                        <div className='flex flex-col m-2'>
                            <div className='m-2'>
                                <CustomTextField
                                    className='w-96'
                                    name='original_price'
                                    label='Actual Price of Voucher'
                                    onChange={onAddcoupon}
                                    multiline
                                    rows={1}
                                    variant='outlined'
                                    value={addcoupondata.original_price || ''}
                                    error={!!formErrors.original_price}
                                    helperText={formErrors.original_price}
                                />
                            </div>
                        </div>
                    </div>






                    {/* display */}
                    <div className='p-6'>
                        <h4 className='text-center mt-2'>Display Info</h4>
                        <div className='border-2 rounded shadow border-gray-600 w-96 h-fit p-4'>
                            <div className='flex flex-row items-center '>
                                <p>Business Name:</p>
                                <p className='mx-2'>
                                    {addcoupondata.BusinessId?.companyInfo?.companyName || 'N/A'}
                                </p>
                            </div>
                            <div className='flex flex-row items-center '>
                                <p>Country:</p>
                                <p className='mx-2'>
                                    {addcoupondata.BusinessId?.locationInfo?.country || 'N/A'}
                                </p>
                            </div>
                            <div className='flex flex-row items-center '>
                                <p>State:</p>
                                <p className='mx-2'>
                                    {addcoupondata.BusinessId?.locationInfo?.state || 'N/A'}
                                </p>
                            </div>
                            <div className='flex flex-row items-center '>
                                <p>City:</p>
                                <p className='mx-2'>
                                    {addcoupondata.BusinessId?.locationInfo?.city || 'N/A'}
                                </p>
                            </div>
                            <div className='flex flex-row items-center '>
                                <p>Area:</p>
                                <p className='mx-2'>
                                    {addcoupondata.BusinessId?.locationInfo?.area || 'N/A'}
                                </p>
                            </div>
                        </div>
                    </div>


                </div>
                <div>

                    <div className='mx-4 border-2 w-fit p-2 rounded flex items-center'>
                        <label htmlFor="thumbnail">Thumbnail Image</label>
                        <input className='ml-1' type="file" onChange={handleImageChange} name="thumbnailimage" id="thumbnail" />
                        {imageloading.thumbnailimage && <CircularProgress size={24} />}
                        {addcoupondata?.images && (addcoupondata?.images.map((image, index) => (
                            <Avatar key={index} src={image?.thumbnailimage} />
                        )))}
                    </div>
                    {formErrors.thumbnailimage && <span className='text-red-500 mx-4 text-sm'>{formErrors.thumbnailimage}</span>}
                </div>


                <div className='mx-4 flex gap-3 items-center max-sm:flex-wrap'>
                    <div>
                        <div className='border-2 mt-4 w-fit p-2 rounded flex items-center h-fit'>
                            <label htmlFor="web">Web Image</label>
                            <input className='mx-2' type="file" onChange={handleImageChange} name="webimage" id="web" />
                            {imageloading.webimage && <CircularProgress size={24} />}
                            {addcoupondata?.images && (<Avatar src={addcoupondata?.images[0]?.webimage} />)}
                        </div>
                        {formErrors.webimage && <span className='text-red-500 mx-2 text-sm'>{formErrors.webimage}</span>}
                    </div>

                    <div>

                        <div className='mt-4 border-2 w-fit p-2 rounded flex items-center'>
                            <label htmlFor="mob">Mob Image</label>
                            <input className='mx-2' type="file" onChange={handleImageChange} name="mobimage" id="mob" />
                            {imageloading.mobimage && <CircularProgress size={24} />}
                            {addcoupondata?.images && (<Avatar src={addcoupondata?.images[0]?.mobimage} />)}
                        </div>
                        {formErrors.mobimage && <span className='text-red-500 mx-2 text-sm'>{formErrors.mobimage}</span>}
                    </div>

                </div>



                {/* 
                <div className='flex flex-col m-2'>
                    <div className='m-2'>
                        <TextField
                            fullWidth
                            name='description'
                            label='Utsav Description'
                            onChange={onAddcoupon}
                            value={addcoupondata.description || ''}
                            multiline
                            rows={5} // Increase this for more height
                            variant='outlined'
                            error={!!formErrors.description}
                            helperText={formErrors.description}
                        />
                    </div>
                </div> */}
            </div>

            <div className='my-4 mx-2 flex-col '>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {addcoupondata.description.map((block, blockIndex) => (
                        <Card key={blockIndex} variant='outlined' sx={{ p: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 2 }}>
                                <Typography variant='h6'>
                                    Heading  {blockIndex + 1}
                                </Typography>
                                <IconButton
                                    onClick={() => handleRemoveDescriptionBlock(blockIndex)}
                                    color='error'
                                    disabled={addcoupondata.description.length === 1}
                                >
                                    <Trash2 size={20} />
                                </IconButton>
                            </Box>

                            {/* 🟢 Title */}
                            <TextField
                                fullWidth
                                label='Title'
                                value={block.title}
                                onChange={e => handleDescriptionTitleChange(blockIndex, e)}
                                sx={{ mt: 2, mx: 2, padding: 1 }}
                                error={!!formErrors?.[`description_${blockIndex}_title`]}
                                helperText={formErrors?.[`description_${blockIndex}_title`]}
                            />

                            {/* 🔵 Desc Lines */}
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                                {block.desc.map((line, descIndex) => (
                                    <Box key={descIndex} sx={{ display: 'flex', alignItems: 'center', gap: 1, padding: 1, mx: 2 }}>
                                        <TextField
                                            fullWidth
                                            label={`Heading ${descIndex + 1}`}
                                            value={line}
                                            onChange={e => handleDescriptionDescChange(blockIndex, descIndex, e)}
                                            error={!!formErrors?.[`description_${blockIndex}_desc_${descIndex}`]}
                                            helperText={formErrors?.[`description_${blockIndex}_desc_${descIndex}`]}
                                        />
                                        <IconButton
                                            onClick={() => handleRemoveDescLine(blockIndex, descIndex)}
                                            color='error'
                                            disabled={block.desc.length === 1}
                                        >
                                            <Trash2 size={20} />
                                        </IconButton>
                                    </Box>
                                ))}
                                <IconButton
                                    onClick={() => handleAddDescLine(blockIndex)}
                                    color='primary'
                                    sx={{ alignSelf: 'flex-start' }}
                                >
                                    <Plus size={20} />
                                </IconButton>
                            </Box>
                        </Card>
                    ))}

                    {/* ➕ Add New Description Block */}
                    <Button
                        variant='outlined'
                        color='primary'
                        startIcon={<Plus />}
                        onClick={handleAddDescriptionBlock}
                        sx={{ alignSelf: 'flex-start' }}
                    >
                        Add Heading Block
                    </Button>
                </Box>
            </div>



            {/* validity */}
            <div className='shadow p-6 m-2'>
                <h2 className='m-4'>Validity</h2>

                <div className='flex'>


                    {/* expiry date */}
                    <div className='m-4'>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <AppReactDatepicker
                                className='w-96'
                                selected={addcoupondata.expiryDate ? new Date(addcoupondata.expiryDate) : null}
                                onChange={date =>
                                    setaddcoupondata(prev => ({
                                        ...prev,
                                        expiryDate: date
                                    }))
                                }
                                placeholderText='Click to select a date'
                                minDate={new Date()} // Disables past dates
                                customInput={
                                    <CustomTextField
                                        label='Expiry Date'
                                        //   fullWidth
                                        error={!!formErrors.expiryDate}
                                        helperText={formErrors.expiryDate}
                                    />
                                }
                            />
                        </Grid>
                    </div>

                    {/* redeem Days */}
                    <div className='m-4'>
                        <label htmlFor='redeemdays'>Redeem Days</label>
                        <FormGroup row>
                            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                                <FormControlLabel
                                    key={day}
                                    control={
                                        <Checkbox
                                            size='small'
                                            checked={addcoupondata.redeemdays?.includes(day) || false}
                                            onChange={e => {
                                                const updatedDays = addcoupondata.redeemdays || []
                                                const newDays = e.target.checked ? [...updatedDays, day] : updatedDays.filter(d => d !== day)
                                                setaddcoupondata({ ...addcoupondata, redeemdays: newDays })
                                            }}
                                        />
                                    }
                                    label={day.slice(0, 1).toUpperCase()} // Show S, M, T, etc.
                                />
                            ))}
                        </FormGroup>
                    </div>
                </div>
                {/* total no of user */}

                <div className='flex flex-row'>
                    <div className='flex flex-col m-2'>
                        <div className='m-2'>
                            <TextField
                                name='totaluserAvail'
                                value={addcoupondata.totaluserAvail || ''}
                                type='number'
                                className='w-96'
                                label='Total Number of Users Can Avail This Coupon'
                                onChange={onAddcoupon}
                                inputProps={{ min: 0, inputMode: 'numeric', pattern: '[0-9]*' }}
                                error={!!formErrors.totaluserAvail}
                                helperText={formErrors.totaluserAvail}
                                onKeyDown={e => {
                                    // Prevent typing non-numeric characters
                                    if (e.key === 'e' || e.key === 'E' || e.key === '+' || e.key === '-') {
                                        e.preventDefault()
                                    }
                                }}
                                variant='outlined'
                            />
                        </div>
                    </div>

                    <div className='flex flex-col m-2'>
                        <div className='m-2'>
                            <TextField
                                name='user_assigned'
                                value={addcoupondata.user_assigned || ''}
                                type='number'
                                className='w-96'
                                label='How Many Coupon Per User Assigned'
                                onChange={onAddcoupon}
                                inputProps={{ min: 0, inputMode: 'numeric', pattern: '[0-9]*' }}
                                error={!!formErrors.user_assigned}
                                helperText={formErrors.user_assigned}
                                onKeyDown={e => {
                                    if (e.key === 'e' || e.key === 'E' || e.key === '+' || e.key === '-') {
                                        e.preventDefault()
                                    }
                                }}
                                variant='outlined'
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/*Redeem  */}

            <div className='shadow p-6 m-2'>
                <div>
                    <h2 className='m-4'>Redeem</h2>
                </div>


                <div className='flex '>


                    <div className='m-2 mr-4'>
                        <CustomTextField
                            className='m-2 w-96'
                            select
                            name='redeem_on_single_bill'
                            label='Voucher can redeem on single bill'
                            id='controlled-select'
                            onChange={onAddcoupon}
                            value={addcoupondata.redeem_on_single_bill || ''}
                            error={!!formErrors.redeem_on_single_bill}
                            helperText={formErrors.redeem_on_single_bill}
                        >
                            <MenuItem value='Yes'>Yes</MenuItem>
                            <MenuItem value='No'>No</MenuItem>
                        </CustomTextField>
                    </div>

                    {/*  */}

                    <div className='m-4 flex-col'>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            {fields.map((value, index) => (
                                <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <CustomTextField
                                        className='w-96'
                                        label={`How to Redeem ${index + 1}`}
                                        value={value}
                                        onChange={e => handleChange(index, e)}
                                    />
                                    <IconButton
                                        onClick={() => handleRemoveField(index)}
                                        aria-label='delete'
                                        color='error'
                                        disabled={fields.length === 1}
                                    >
                                        <Trash2 size={20} />
                                    </IconButton>
                                </Box>
                            ))}

                            {/* Show single error below all fields */}
                            {formErrors.how_to_redeem && (
                                <p className='text-red-600 text-sm mt-1 ml-1'>{formErrors.how_to_redeem}</p>
                            )}

                            <IconButton onClick={handleAddField} aria-label='add' color='primary' sx={{ alignSelf: 'flex-start' }}>
                                <Plus size={20} />
                            </IconButton>
                        </Box>

                    </div>
                </div>
                {/* terms and condition */}

                {/* <div className='flex flex-col m-2'>
                    <div className='m-2'>
                        <TextField
                            fullWidth
                            name='terms'
                            value={addcoupondata.terms || ''}
                            label='Terms and conditions of this Utsav Coupon'
                            onChange={onAddcoupon}
                            multiline
                            rows={5} // Increase this for more height
                            variant='outlined'
                            error={!!formErrors.terms}
                            helperText={formErrors.terms}
                        />
                    </div>
                </div> */}
            </div>



            <div className='shadow p-2 m-2'>

                <h2 className='m-3'>Terms and Condition</h2>
                <div className='m-4 flex-col'>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {termsfields.map((value, index) => (
                            <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <TextField
                                    fullWidth
                                    label={`Terms And Conditions ${index + 1}`}
                                    value={value}
                                    onChange={e => handleTermChange(index, e)}
                                    error={!!formErrors.terms}
                                    helperText={formErrors.terms}
                                />
                                <IconButton
                                    onClick={() => handleTermsRemoveField(index)}
                                    aria-label='delete'
                                    color='error'
                                    disabled={termsfields.length === 1}
                                >
                                    <Trash2 size={20} />
                                </IconButton>
                            </Box>
                        ))}
                        <IconButton onClick={handleTermAddField} aria-label='add' color='primary' sx={{ alignSelf: 'flex-start' }}>
                            <Plus size={20} />
                        </IconButton>
                    </Box>
                </div>

            </div>


            {/* Discount Information */}

            {/* <div className='shadow p-6 m-2'>
                <div className='m-4'>
                    <h2>Discount Information</h2>
                </div>

                <FormControl component='fieldset' fullWidth>
                    <RadioGroup
                        row
                        value={discountType}
                        onChange={e => {
                            const selectedType = e.target.value;
                            setDiscountType(selectedType);
                            setaddcoupondata(prev => ({
                                ...prev,
                                discountType: selectedType,
                                fixedvalue: selectedType === 'fixed' ? prev.fixedvalue : '',
                                percentage: selectedType === 'percentage' ? prev.percentage : '',
                            }));
                        }}
                    >
                        <FormControlLabel value="fixed" control={<Radio />} label="Fixed Value Discount" />
                        <FormControlLabel value="percentage" control={<Radio />} label="Percentage Discount" />
                    </RadioGroup>


                    <Grid container spacing={2} mt={1}>
                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                className='m-2'
                                type='number'
                                label='Enter Fixed Value'
                                variant='outlined'
                                name='fixedvalue'
                                error={!!formErrors.fixedvalue}
                                helperText={formErrors.fixedvalue}
                                value={addcoupondata.fixedvalue || ''}
                                onChange={e =>
                                    setaddcoupondata(prev => ({
                                        ...prev,
                                        fixedvalue: e.target.value
                                    }))
                                }
                                disabled={discountType !== 'fixed'}
                                onKeyDown={e => {
                                    if (['e', 'E', '+', '-'].includes(e.key)) {
                                        e.preventDefault();
                                    }
                                }}
                                inputProps={{ min: 0 }}
                                InputProps={{
                                    startAdornment: (
                                        <InputAdornment position="start">

                                            ₹&nbsp;
                                        </InputAdornment>
                                    )
                                }}
                            />
                        </Grid>

                        <Grid item xs={6}>
                            <TextField
                                fullWidth
                                className='m-2'
                                type='number'
                                label='Enter Percentage'
                                variant='outlined'
                                name='percentage'
                                error={!!formErrors.percentage}
                                helperText={formErrors.percentage}
                                value={addcoupondata.percentage || ''}
                                onChange={e =>
                                    setaddcoupondata(prev => ({
                                        ...prev,
                                        percentage: e.target.value
                                    }))
                                }
                                disabled={discountType !== 'percentage'}
                                onKeyDown={e => {
                                    if (['e', 'E', '+', '-'].includes(e.key)) {
                                        e.preventDefault()
                                    }
                                }}
                                inputProps={{ min: 0 }}
                                InputProps={{
                                    endAdornment: '%'
                                }}
                            />
                        </Grid>
                    </Grid>
                </FormControl>
            </div> */}

            {/*  */}

            <div className='shadow p-6 m-2'>

                <div className='m-2 mr-4'>
                    <CustomTextField
                        className='m-2 w-96'
                        select
                        name='status'
                        label='Status'
                        id='controlled-select'
                        onChange={onAddcoupon}
                        value={addcoupondata.status || ''}
                        error={!!formErrors.status}
                        helperText={formErrors.status}

                    >
                        <MenuItem value='ACTIVE'>ACTIVE</MenuItem>
                        <MenuItem value='PENDING'>PENDING</MenuItem>
                        <MenuItem value='REJECTED'>REJECTED</MenuItem>
                    </CustomTextField>
                </div>
            </div>
            {/* button */}

            <div className='flex justify-end'>
                <div>
                    {hasPermission('utsav_approval:edit') &&
                        <Button onClick={SubmitCoupon} className='m-2' variant='contained'>
                            Update Coupon
                        </Button>
                    }
                    <Link href={'/en/apps/utsav/approval'}>
                        <Button className='m-2' variant='tonal' color='secondary'>
                            Cancel
                        </Button>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default ApprovalEdit

