'use client'
import styles from '@core/styles/table.module.css'
import { useEffect, useState } from 'react'
import {
    Card,
    CardContent,
    CardHeader,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Tooltip,
    Grid,
} from '@mui/material'
import { toast } from 'react-toastify'
import { createColumnHelper, flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table'

import CustomTextField from '@core/components/mui/TextField'
import DialogCloseButton from '@/components/dialogs/DialogCloseButton'
import { useAuth } from '@/contexts/AuthContext'
import GenderUser from '@/services/customers/gender'
import ImageService from '@/services/imageService'
import CategoryBanner from "@/services/business/service/banner-category.service"
const columnHelper = createColumnHelper()

const GenderTable = () => {
    const { hasPermission } = useAuth()

    // Table & Data state
    const [BannerList, setBannerList] = useState([])
    const [columnVisibility, setColumnVisibility] = useState({})

    // Add/Edit Modal state
    const [openModal, setOpenModal] = useState(false)
    const [editRow, setEditRow] = useState(null)
    const [imageLoader, setImageLoader] = useState(false)

    // Form state
    const initialForm = { name: '', status: 'INACTIVE' }
    const [formData, setFormData] = useState(initialForm)

    // Multiple images state
    const [images, setImages] = useState([])        // Selected files
    const [previews, setPreviews] = useState([])    // Preview URLs

    // Fetch genders
    const fetchGenders = async () => {
        try {
            const result = await CategoryBanner.getBanner()
            console.log(result, 'assasasas');

            setBannerList(result.data || [])
        } catch (err) {
            toast.error(err.message || 'Failed to fetch genders')
        }
    }

    useEffect(() => {
        fetchGenders()
    }, [])

    // Handle form field changes
    const handleChange = (field, value) => {
        if (editRow) {
            setEditRow(prev => ({ ...prev, [field]: value }))
        } else {
            setFormData(prev => ({ ...prev, [field]: value }))
        }
    }

    // Upload single image
    const uploadImage = async (file) => {
        if (!file) return null
        setImageLoader(true)
        const form = new FormData()
        form.append('image', file)
        try {
            const imageUrls = await ImageService.uploadImage(form)
            return imageUrls?.data?.url
        } catch (err) {
            toast.error('Image upload failed')
            return null
        } finally {
            setImageLoader(false)
        }
    }

    // Add Gender
    const handleAdd = async () => {
        try {
            let uploadedUrls = []
            if (images.length) {
                uploadedUrls = await Promise.all(images.map(file => uploadImage(file)))
            }
            const payload = { ...formData, images: uploadedUrls }
            const result = await GenderUser.createGender(payload)
            toast.success(result.message)
            setFormData(initialForm)
            setImages([])
            setPreviews([])
            fetchGenders()
            setOpenModal(false)
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || 'Failed to add gender')
        }
    }

    // Edit Gender
    const handleEditSave = async () => {
        try {
            let uploadedUrls = []
            if (images.length) {
                uploadedUrls = await Promise.all(images.map(file => uploadImage(file)))
            } else if (editRow.images) {
                uploadedUrls = editRow.images // existing images
            }
            const payload = { ...editRow, images: uploadedUrls }
            const result = await GenderUser.updategender(payload)
            toast.success(result.message)
            setBannerList(prev => prev.map(item => (item._id === result._id ? result : item)))
            setEditRow(null)
            setImages([])
            setPreviews([])
            setOpenModal(false)
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || 'Failed to update gender')
        }
    }

    // Delete Gender
    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this gender?')) return
        try {
            const result = await GenderUser.deleteGender(id)
            toast.success(result.message)
            fetchGenders()
        } catch (err) {
            toast.error(err.response?.data?.message || err.message || 'Failed to delete gender')
        }
    }

    // Open edit modal
    const openEditModal = (row) => {
        console.log(row, "rowrowrow");

        setEditRow(row)
        setFormData({ name: row.name })
        setPreviews(row.images || [])
        setImages([])
        setOpenModal(true)
    }

    // Table columns
    const columns = [
        columnHelper.accessor(row => row.categoryId?.name, { header: 'Category' }),
        columnHelper.accessor('banner', {
            header: 'Banners',
            cell: ({ getValue }) => (
                <div className='flex gap-2'>
                    {getValue()?.map((url, idx) => (
                        <img
                            key={idx}
                            src={url}
                            alt={`banner-${idx}`}
                            className='w-16 h-16 object-cover rounded'
                        />
                    ))}
                </div>
            )
        }),
        columnHelper.display({
            id: 'actions',
            header: 'Action',
            cell: ({ row }) => (
                <div className='flex items-center gap-4'>
                    <Tooltip title='Edit'>
                        <i
                            className='tabler-edit text-blue-600 text-2xl cursor-pointer'
                            onClick={() => openEditModal(row.original)}
                        />
                    </Tooltip>

                    <Tooltip title='Delete'>
                        <i
                            className='tabler-trash text-red-500 text-2xl cursor-pointer'
                            onClick={() => handleDelete(row.original._id)}
                        />
                    </Tooltip>
                </div>
            )
        })
    ]

    const table = useReactTable({
        data: BannerList,
        columns,
        state: { columnVisibility },
        onColumnVisibilityChange: setColumnVisibility,
        getCoreRowModel: getCoreRowModel()
    })

    return (
        <Card>
            <CardContent>
                <Grid container justifyContent='space-between' alignItems='center'>
                    <CardHeader title='Category Banner List' />
                    {hasPermission('user_user_master:add') && (
                        <Button
                            variant='outlined'
                            className='bg-[#7367F0] text-white'
                            onClick={() => { setEditRow(null); setFormData(initialForm); setPreviews([]); setImages([]); setOpenModal(true) }}
                        >
                            Add category Banner
                        </Button>
                    )}
                </Grid>
            </CardContent>

            <div className='overflow-x-auto'>
                <table className={styles.table}>
                    <thead>
                        {table.getHeaderGroups().map(headerGroup => (
                            <tr key={headerGroup.id}>
                                {headerGroup.headers.map(header => (
                                    <th key={header.id}>
                                        {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map(row => (
                            <tr key={row.id}>
                                {row.getVisibleCells().map(cell => (
                                    <td key={cell.id}>
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Dialog open={openModal} maxWidth='md' scroll='body' sx={{ '& .MuiDialog-paper': { overflow: 'visible' } }}>
                <DialogCloseButton disableRipple onClick={() => setOpenModal(false)}>
                    <i className='tabler-x' />
                </DialogCloseButton>

                <DialogTitle>{editRow ? 'Edit' : 'Add'} Category Banner</DialogTitle>

                <DialogContent className='w-[400px]'>
                    <Grid item xs={12} className='text-center mb-3'>
                        {previews.map((preview, idx) => (
                            <div key={idx} style={{ display: 'inline-block', position: 'relative', marginRight: 8 }}>
                                <img
                                    src={preview}
                                    alt={`Preview ${idx}`}
                                    style={{ width: '70px', height: '70px', borderRadius: '100%', objectFit: 'cover' }}
                                />
                                <Button
                                    size='small'
                                    variant='contained'
                                    color='error'
                                    style={{ position: 'absolute', top: -5, right: -5, minWidth: 0, padding: '2px 4px' }}
                                    onClick={() => {
                                        const newPreviews = [...previews]
                                        const newImages = [...images]
                                        newPreviews.splice(idx, 1)
                                        newImages.splice(idx, 1)
                                        setPreviews(newPreviews)
                                        setImages(newImages)
                                    }}
                                >
                                    ×
                                </Button>
                            </div>
                        ))}
                    </Grid>

                    <CustomTextField
                        fullWidth
                        type='file'
                        label='Images'
                        inputProps={{ accept: 'image/*', multiple: true }}
                        onChange={(e) => {
                            const files = Array.from(e.target.files || [])
                            if (files.length) {
                                setImages(files)
                                setPreviews(files.map(f => URL.createObjectURL(f)))
                            }
                        }}
                        helperText='Choose Images'
                    />

                    <TextField
                        margin='dense'
                        label='Name'
                        fullWidth
                        value={formData.name}
                        placeholder='Category Name'
                        onChange={(e) => handleChange('name', e.target.value)}
                    />
                </DialogContent>

                <DialogActions>
                    <Button onClick={() => setOpenModal(false)}>Cancel</Button>
                    <Button
                        variant='contained'
                        onClick={editRow ? handleEditSave : handleAdd}
                        disabled={imageLoader || !formData.name}
                    >
                        {imageLoader ? 'Uploading...' : 'Save'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Card>
    )
}

export default GenderTable
