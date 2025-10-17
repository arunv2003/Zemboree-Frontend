// React Imports
import { useState } from 'react'

// MUI Imports
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import Typography from '@mui/material/Typography'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Box from '@mui/material/Box'
import FormControl from '@mui/material/FormControl'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import InputLabel from '@mui/material/InputLabel'

import DialogCloseButton from '@components/dialogs/DialogCloseButton'
import CustomTextField from '@/@core/components/mui/TextField'
import { toast } from 'react-toastify'
import Image from '@/services/imageService'
import ListingPackage from '@/services/listingPackage/PackageService'
import { Avatar } from '@mui/material'


const AddModal = ({ open, handleClose, GetPackageFun }) => {
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        packageId: '',
        image: '',
        status: 'INACTIVE'
    })
    const [formErrors, setFormErrors] = useState({})

    const validateFields = (data) => {
        let errors = {}

        if (!data.title.trim()) errors.title = 'Title is required'
        if (!data.price || isNaN(data.price)) errors.price = 'Valid price is required'
        if (!data.packageId.trim()) errors.packageId = 'Package ID is required'
        if (!data.image.trim()) errors.image = 'Image URL is required'
        if (!data.status) errors.status = 'Status is required'

        return errors
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) || '' : value
        }))
        // Clear error when user starts typing
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }

    const handleImageChange = async (e) => {
        const { files } = e.target
        if (!files[0]) return

        try {
            const imageData = { image: files[0] }
            const result = await Image.uploadImage(imageData)

            if (result.data.url) {
                setFormData(prev => ({
                    ...prev,
                    image: result.data.url
                }))

                // Clear error when file is selected
                if (formErrors.image) {
                    setFormErrors(prev => ({ ...prev, image: '' }))
                }
            }
        } catch (error) {
            toast.error('Failed to upload image')
            console.error(error)
        }
    }

    const handleSubmit = async () => {
        const errors = validateFields(formData)
        if (Object.keys(errors).length > 0) {
            setFormErrors(errors)
            toast.error('Please fill all required fields')
            return
        }

        try {
            const response = await ListingPackage.post(formData)
            if (response.success === true) {
                toast.success(response.message)
                handleClose()
                GetPackageFun();

            }
            setFormData({
                title: '',
                price: '',
                packageId: '',
                image: '',
                status: 'INACTIVE'
            })
            setFormErrors({})
        } catch (error) {
            toast.error("Failed to add package")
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
                        Add Package
                    </Typography>
                    <DialogCloseButton onClick={handleClose} disableRipple>
                        <i className='tabler-x' />
                    </DialogCloseButton>
                </DialogTitle>
                <DialogContent>
                    <Box sx={{ pt: 2 }}>
                        {/* Title Input */}
                        <CustomTextField
                            className="w-full"
                            name="title"
                            label="Title"
                            onChange={handleInputChange}
                            value={formData.title}
                            variant="outlined"
                            error={!!formErrors.title}
                            helperText={formErrors.title}
                            sx={{ mb: 3 }}
                        />

                        {/* Price Input */}
                        <CustomTextField
                            className="w-full"
                            name="price"
                            label="Price"
                            type="number"
                            onChange={handleInputChange}
                            value={formData.price}
                            variant="outlined"
                            error={!!formErrors.price}
                            helperText={formErrors.price}
                            sx={{ mb: 3 }}
                        />

                        {/* Package ID Input */}
                        <CustomTextField
                            className="w-full"
                            name="packageId"
                            label="Package ID"
                            onChange={handleInputChange}
                            value={formData.packageId}
                            variant="outlined"
                            error={!!formErrors.packageId}
                            helperText={formErrors.packageId}
                            sx={{ mb: 3 }}
                        />

                        {/* Image Upload */}
                        <div className='my-2'>
                            <label htmlFor='image' className='text-sm'>
                                Image
                            </label>
                            <div>
                                <Button
                                    variant='outlined'
                                    component='label'
                                    className='w-full'
                                    sx={{ mb: 3 }}
                                >
                                    Upload File
                                    <input
                                        type='file'
                                        hidden
                                        name='image'
                                        onChange={handleImageChange}
                                        key={formData.image ? 'file-selected' : 'file-empty'}
                                        accept="image/*"
                                    />
                                </Button>
                                {formData.image && (
                                    <Typography variant='body2' className='mt-2 text-green-700 truncate'>
                                        <Avatar src={formData.image} />
                                    </Typography>
                                )}
                                {formErrors.image && (
                                    <Typography variant='body2' color="error">
                                        {formErrors.image}
                                    </Typography>
                                )}
                            </div>
                        </div>

                        {/* Status Selection */}
                        <Box width="100%" mb={3}>
                            <FormControl fullWidth error={!!formErrors.status}>
                                <InputLabel>Status</InputLabel>
                                <Select
                                    name="status"
                                    value={formData.status || ''}
                                    onChange={handleInputChange}
                                    label="Status"
                                >
                                    <MenuItem value="ACTIVE">ACTIVE</MenuItem>
                                    <MenuItem value="INACTIVE">INACTIVE</MenuItem>
                                </Select>
                                {formErrors.status && (
                                    <Typography variant="caption" color="error">
                                        {formErrors.status}
                                    </Typography>
                                )}
                            </FormControl>
                        </Box>
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} variant='tonal' color='secondary'>
                        Close
                    </Button>
                    <Button onClick={handleSubmit} variant='contained'>
                        Add Package
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default AddModal
