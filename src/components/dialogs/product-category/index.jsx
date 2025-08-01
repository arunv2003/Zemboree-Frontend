'use client'

import { useEffect, useRef, useState } from 'react'
import Grid from '@mui/material/Grid'
import Dialog from '@mui/material/Dialog'
import Button from '@mui/material/Button'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import { toast } from 'react-toastify'

import productCategoryService from '@/services/product/productCategory' // Ensure this path is correct
import Image from '@/services/imageService' // Ensure this path is correct
import FiberManualRecordOutlinedIcon from '@mui/icons-material/FiberManualRecordOutlined';

import DialogCloseButton from '../DialogCloseButton' // Ensure this path is correct
import CustomTextField from '@core/components/mui/TextField' // Ensure this path is correct

const initialData = {
    name: '',
    parent: '', // Will store parent ID or empty string for None
    status: 'INACTIVE',
    image: '',
}

const statusOptions = ['ACTIVE', 'INACTIVE']

const AddProductCategoryInfo = ({ open, setOpen, data, onSuccess }) => {
    const [userData, setUserData] = useState(data || initialData)
    const [fileName, setFileName] = useState('')
    const [file, setFile] = useState(null) // Unused for image display, but kept if needed for other logic
    const fileInputRef = useRef(null)
    const [imageLoader, setImageLoader] = useState(false)
    const [allCategories, setAllCategories] = useState([]) // Keep this for storing the raw flat data
    const [categoryTree, setCategoryTree] = useState([]) // This will store the built hierarchical tree

    const buildCategoryTree = (categories, parentId = null) => {
        if (!Array.isArray(categories)) {
            console.warn("buildCategoryTree received non-array categories:", categories);
            return [];
        }

        const filteredCategories = categories.filter(cat => {
            const currentParentId = (cat.parent && cat.parent._id) ? cat.parent._id : cat.parent;
            return String(currentParentId) === String(parentId);
        });

        return filteredCategories.map(cat => ({
            _id: cat._id,
            name: cat.name,
            parent: cat.parent,
            children: buildCategoryTree(categories, cat._id),
        }));
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await productCategoryService.getAllProductCategory()
                const fetchedCategories = res.data || []
                setCategoryTree(fetchedCategories)

            } catch (err) {
                console.error("Error fetching categories:", err)
                toast.error('Failed to load categories')
            }
        }
        fetchCategories()
    }, [])


    const renderCategoryOptions = (nodes, level = 0) => {
        return nodes.flatMap(node => {
            const indentation = '\u00A0\u00A0'.repeat(level);

            const items = [
                <MenuItem key={node._id} value={node._id}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        {indentation}
                        <FiberManualRecordOutlinedIcon style={{ fontSize: '0.6rem', marginRight: '4px' }} />
                        {node.name}
                    </div>
                </MenuItem>,

            ];

            if (node.children && node.children.length > 0) {
                items.push.apply(items, renderCategoryOptions(node.children, level + 1));
            }

            return items;
        });
    }

    useEffect(() => {
        if (data) {
            setUserData({
                name: data.name || '',
                parent: (data.parent && data.parent._id) ? data.parent._id : data.parent || '',
                image: data.image || '',
                status: data.status || 'INACTIVE',
            })
            if (data.image) {
                try {
                    // Using URL constructor for safer parsing
                    const url = new URL(data.image);
                    const pathParts = url.pathname.split('/');
                    setFileName(pathParts[pathParts.length - 1]);
                } catch (error) {
                    setFileName(''); // Fallback if URL is invalid or missing
                }
            } else {
                setFileName('');
            }
        } else {
            setUserData(initialData)
            setFileName('')
        }
    }, [data, open])

    const handleClose = () => {
        setOpen(false)
        setUserData(initialData) // Reset form data
        setFileName('') // Clear file name display
        setFile(null) // Clear file object
    }

    // Handler for image file upload
    const handleFileUpload = async (e) => {
        try {
            setImageLoader(true) // Start loader
            const selectedFile = e.target.files && e.target.files[0];
            if (!selectedFile) return

            const formData = new FormData()
            formData.append('image', selectedFile)
            const imageUrls = await Image.uploadImage(formData) // Call your image upload service

            if (imageUrls && imageUrls.data && imageUrls.data.url) {
                setFileName(selectedFile.name) // Set filename for display
                setFile(selectedFile) // Store the file object (optional, depends on need)
                setUserData(prev => ({ ...prev, image: imageUrls.data.url })) // Update userData with image URL
                toast.success('Image uploaded successfully.');
            } else {
                throw new Error('Image upload failed: No URL returned');
            }
        } catch (error) {
            console.error("Image upload error:", error)
            toast.error(error.message || 'Image upload failed');
        } finally {
            setImageLoader(false) // Stop loader
        }
    }

    const handleSubmit = async e => {
        e.preventDefault() // Prevent default form submission behavior

        // Basic validation
        if (!userData.name || !userData.status) {
            toast.error('Please fill all required fields (Category Name, Status).')
            return
        }

        // Prepare payload for API
        const payload = {
            name: userData.name,
            parent: userData.parent === '' ? null : userData.parent,
            // image: userData.image || '', // Send empty string if no image
            status: userData.status,
        }

        try {
            let res
            if (data && data._id) {
                res = await productCategoryService.updateProductCategory(data._id, payload)
            } else {
                res = await productCategoryService.addProductCategory(payload)
            }

            toast.success(`Category ${data ? 'updated' : 'created'} successfully.`)
            onSuccess && onSuccess(); // Call optional onSuccess callback
            handleClose(); // Close the dialog
        } catch (err) {
            console.error("API call error:", err)
            toast.error((err.response && err.response.data && err.response.data.message) || 'Error occurred during category operation')
        }
    }

    return (
        <Dialog fullWidth open={open} onClose={handleClose} maxWidth='sm' scroll='body' sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}>
            <DialogCloseButton onClick={handleClose}>
                <i className='tabler-x' />
            </DialogCloseButton>
            <DialogTitle variant='h4' className='text-center'>
                Add Category Information
            </DialogTitle>

            <form onSubmit={handleSubmit}>
                <DialogContent className='overflow-visible pbs-0 sm:pli-16'>
                    <Grid container spacing={5}>
                        <Grid item xs={12}>
                            <CustomTextField
                                fullWidth
                                label='Category Name *'
                                placeholder='Enter Category Name'
                                value={userData.name}
                                onChange={e => setUserData({ ...userData, name: e.target.value })}
                            />
                        </Grid>

                        <Grid item xs={12}>
                            <CustomTextField
                                select // Makes it a select dropdown
                                fullWidth
                                label='Parent Category'
                                value={userData.parent || ''} // Controls selected value, defaults to empty string for "None"
                                onChange={e => setUserData({ ...userData, parent: e.target.value })}
                                MenuProps={{
                                    PaperProps: {
                                        style: {
                                            maxHeight: 250, // Set a more appropriate maximum height (e.g., 250 pixels)
                                            overflowY: 'auto', // Enable vertical scrolling
                                        },
                                    },
                                }}
                            >
                                <MenuItem value=''>None</MenuItem> {/* Option for no parent */}
                                {/* Render the hierarchical options from the built categoryTree */}
                                {renderCategoryOptions(categoryTree)}
                            </CustomTextField>
                        </Grid>

                        {/* <Grid item xs={12}>
                            <div className='flex items-end gap-4'>
                                <CustomTextField
                                    label='Category Image*'
                                    type='text'
                                    placeholder='No file chosen'
                                    value={fileName} // Displays the selected file name or pre-filled name
                                    className='flex-auto'
                                    InputProps={{
                                        readOnly: true, // Make input read-only as file selection is via button
                                        endAdornment: fileName && ( // Show clear button if a file name is present
                                            <InputAdornment position='end'>
                                                <IconButton size='small' edge='end' onClick={() => {
                                                    setFileName('') // Clear file name display
                                                    setUserData(prev => ({ ...prev, image: '' })) // Also clear the image URL from state
                                                }}>
                                                    <i className='tabler-x' />
                                                </IconButton>
                                            </InputAdornment>
                                        )
                                    }}
                                />
                                <Button component='label' variant='tonal' disabled={imageLoader}>
                                    Choose
                                    <input hidden type='file' onChange={handleFileUpload} ref={fileInputRef} />
                                </Button>
                            </div>
                        </Grid> */}

                        <Grid item xs={12}>
                            <CustomTextField
                                select
                                fullWidth
                                label='Status*'
                                value={userData.status}
                                onChange={e => setUserData({ ...userData, status: e.target.value })}
                            >
                                <MenuItem value='' disabled>Select Status</MenuItem>
                                {statusOptions.map(status => (
                                    <MenuItem key={status} value={status}>{status}</MenuItem>
                                ))}
                            </CustomTextField>
                        </Grid>
                    </Grid>
                </DialogContent>

                <DialogActions className='justify-center'>
                    <Button variant='contained' type='submit' disabled={imageLoader}>Submit</Button>
                    <Button variant='tonal' color='secondary' onClick={handleClose} disabled={imageLoader}>Cancel</Button>
                </DialogActions>
            </form>
        </Dialog>
    )
}

export default AddProductCategoryInfo
