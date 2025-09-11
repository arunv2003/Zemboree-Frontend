
'use client'

import { useEffect, useState } from 'react'
// MUI Imports
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid2'
import Card from '@mui/material/Card'
import CardHeader from '@mui/material/CardHeader'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import MenuItem from '@mui/material/MenuItem'
import Paper from '@mui/material/Paper'
import Select from '@mui/material/Select'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Checkbox from '@mui/material/Checkbox'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'

// Third-party Imports
import classnames from 'classnames'
import { useEditor, EditorContent } from '@tiptap/react'
import { StarterKit } from '@tiptap/starter-kit'
import { Underline } from '@tiptap/extension-underline'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TextAlign } from '@tiptap/extension-text-align'
import { toast } from 'react-toastify'
import { v4 as uuidv4 } from 'uuid'

// Components Imports
import CustomIconButton from '@core/components/mui/IconButton'
import CustomTextField from '@core/components/mui/TextField'
import ColorOptionPicker from './ColorOptionPicker'

// Style Imports
import '@/libs/styles/tiptapEditor.css'
import ImageOptionUploader from './fileUploadSingle'
import FileUploaderMultiple from './fileUploaderMultiple'
import productCategoryService from '@/services/product/productCategory'
import attributeService from '@/services/attribute/attribute.service'
import product1Service from '@/services/product/product1'
import ImageService from '@/services/imageService'
import { Router } from 'lucide-react'
import { useRouter } from 'next/navigation'
import ProductGroup from "@/services/product/productGroup"

const EditorToolbar = ({ editor }) => {
    if (!editor) {
        return null
    }
    return (
        <div className='flex flex-wrap gap-x-3 gap-y-1 pbs-6 pbe-4 pli-6'>
            <CustomIconButton
                {...(editor.isActive('bold') && { color: 'primary' })}
                variant='tonal'
                size='small'
                onClick={() => editor.chain().focus().toggleBold().run()}
            >
                <i className={classnames('tabler-bold', { 'text-textSecondary': !editor.isActive('bold') })} />
            </CustomIconButton>
            <CustomIconButton
                {...(editor.isActive('underline') && { color: 'primary' })}
                variant='tonal'
                size='small'
                onClick={() => editor.chain().focus().toggleUnderline().run()}
            >
                <i className={classnames('tabler-underline', { 'text-textSecondary': !editor.isActive('underline') })} />
            </CustomIconButton>
            <CustomIconButton
                {...(editor.isActive('italic') && { color: 'primary' })}
                variant='tonal'
                size='small'
                onClick={() => editor.chain().focus().toggleItalic().run()}
            >
                <i className={classnames('tabler-italic', { 'text-textSecondary': !editor.isActive('italic') })} />
            </CustomIconButton>
            <CustomIconButton
                {...(editor.isActive('strike') && { color: 'primary' })}
                variant='tonal'
                size='small'
                onClick={() => editor.chain().focus().toggleStrike().run()}
            >
                <i className={classnames('tabler-strikethrough', { 'text-textSecondary': !editor.isActive('strike') })} />
            </CustomIconButton>
            <CustomIconButton
                {...(editor.isActive({ textAlign: 'left' }) && { color: 'primary' })}
                variant='tonal'
                size='small'
                onClick={() => editor.chain().focus().setTextAlign('left').run()}
            >
                <i
                    className={classnames('tabler-align-left', { 'text-textSecondary': !editor.isActive({ textAlign: 'left' }) })}
                />
            </CustomIconButton>
            <CustomIconButton
                {...(editor.isActive({ textAlign: 'center' }) && { color: 'primary' })}
                variant='tonal'
                size='small'
                onClick={() => editor.chain().focus().setTextAlign('center').run()}
            >
                <i
                    className={classnames('tabler-align-center', {
                        'text-textSecondary': !editor.isActive({ textAlign: 'center' })
                    })}
                />
            </CustomIconButton>
            <CustomIconButton
                {...(editor.isActive({ textAlign: 'right' }) && { color: 'primary' })}
                variant='tonal'
                size='small'
                onClick={() => editor.chain().focus().setTextAlign('right').run()}
            >
                <i
                    className={classnames('tabler-align-right', {
                        'text-textSecondary': !editor.isActive({ textAlign: 'right' })
                    })}
                />
            </CustomIconButton>
            <CustomIconButton
                {...(editor.isActive({ textAlign: 'justify' }) && { color: 'primary' })}
                variant='tonal'
                size='small'
                onClick={() => editor.chain().focus().setTextAlign('justify').run()}
            >
                <i
                    className={classnames('tabler-align-justified', {
                        'text-textSecondary': !editor.isActive({ textAlign: 'justify' })
                    })}
                />
            </CustomIconButton>
        </div>
    )
}

const AddEditProductForm = ({ productData, productId, businessId }) => {
    const router = useRouter()
    const [categorySearchQuery, setCategorySearchQuery] = useState('')
    const [categorySearchResults, setCategorySearchResults] = useState([])
    const [selectedCategories, setSelectedCategories] = useState([])
    const [attributeList, setAttributeList] = useState([])
    const [selectedAttributes, setSelectedAttributes] = useState({})
    const [hasVariants, setHasVariants] = useState(false)
    const [editVariantDialog, setEditVariantDialog] = useState({ open: false, variant: null, index: -1 })
    const [thumbnailImage, setThumbnailImage] = useState('')
    const [productImages, setProductImages] = useState([])
    const [loading, setLoading] = useState(false)
    const [productGroup,setProductGroup]=useState([])
    const [formData, setFormData] = useState({
        businessId,
        productName: '',
        exchangeReturn: '',
        gst: '',
        hsnCode: '',
        description: '',
        price: '',
        happeningPrice: '',
        sku: '',
        quantity: '',
        categoryId: '',
        attributes: {},
        productVariations: [],
        variants: [],
        group:"",
        hasVariants: false
    })

    const editor = useEditor({
        extensions: [
            StarterKit,
            Placeholder.configure({
                placeholder: 'Write something here...'
            }),
            TextAlign.configure({
                types: ['heading', 'paragraph']
            }),
            Underline
        ],
        immediatelyRender: false,
        content: `
      <p>
        Keep your account secure with authentication step.
      </p>
    `
    })

    useEffect(() => {
        if (productData) {
            const product = productData.data || productData;
            console.log("Product data received:", product);

            // Helper function to normalize variant data
            const normalizeVariants = (variants) => {
                if (!variants || !Array.isArray(variants)) return [];

                return variants.map(variant => ({
                    id: variant._id || uuidv4(),
                    name: variant.name || '',
                    combination: variant.combination || {},
                    price: variant.price || 0,
                    happeningPrice: variant.happeningPrice || 0,
                    sku: variant.sku || '',
                    quantity: variant.quantity || 0,
                    image: variant.image || '',
                    images: variant.images || []
                }));
            };

            // Helper function to normalize variations data
            const normalizeVariations = (variations) => {
                if (!variations || !Array.isArray(variations)) return [];

                return variations.map(variation => ({
                    id: variation._id || uuidv4(),
                    name: variation.name || '',
                    type: variation.type || 'text',
                    options: (variation.options || []).map(option => ({
                        id: option._id || uuidv4(),
                        label: option.label || '',
                        value: option.value || ''
                    }))
                }));
            };

            // Pre-fill form with existing product data
            setFormData({
                businessId: businessId,
                productName: product.productName || '',
                exchangeReturn: product.exchangeReturn || '',
                gst: product.gst || '',
                hsnCode: product.hsnCode || '',
                description: product.description || '',
                price: product.price || '',
                happeningPrice: product.happeningPrice || '',
                sku: product.sku || '',
                quantity: product.quantity || product.stockQuantity || '',
                categoryId: product.categoryId?._id || product.categoryId || '',
                attributes: product.attributes || {},
                productVariations: normalizeVariations(product.productVariations),
                variants: normalizeVariants(product.variants),
                hasVariants: product.hasVariants || false
            });

            setHasVariants(product.hasVariants || false);
            setThumbnailImage(product.thumbnail || '');
            setProductImages(product.images || []);

            // Load category if exists
            if (product.categoryId) {
                const categoryId = typeof product.categoryId === 'object' ? product.categoryId._id : product.categoryId;
                productCategoryService.getCategoryById(categoryId)
                    .then(res => {
                        if (res.data) {
                            setSelectedCategories([res.data]);
                            // Load attributes for this category
                            loadAttributesForCategory(res.data._id);
                        }
                    })
                    .catch(err => {
                        toast.error('Failed to load category');
                    });
            }

            // Set editor content
            if (editor && product.description) {
                editor.commands.setContent(product.description);
            }
        }
    }, [productData, businessId]);

    const getProductGroup = async () => {
        if (businessId) {
            const result = await ProductGroup.getApproveGroupByBusiness(businessId)
           setProductGroup(result.data)
        }

    }
    useEffect(() => {
        getProductGroup()
    }, [businessId])

    useEffect(() => {
        if (categorySearchQuery.trim()) {
            searchCategory(categorySearchQuery)
        } else {
            setCategorySearchResults([])
        }
    }, [categorySearchQuery])

    const searchCategory = async (query) => {
        try {
            const res = await productCategoryService.searchCategory(query)
            if (res?.data) setCategorySearchResults(res.data)
        } catch (err) {
            toast.error('Category search failed')
        }
    }

    const loadAttributesForCategory = async (categoryId) => {
        try {
            const resp = await attributeService.getAttributeByCatId(categoryId)
            setAttributeList(resp.data)

            // Initialize selections with existing attributes if in edit mode
            const initialSelections = {}
            resp.data.forEach(attr => {
                initialSelections[attr._id] = formData.attributes[attr._id] || ''
            })
            setSelectedAttributes(initialSelections)
        } catch (error) {
            toast.error('Failed to fetch attributes')
        }
    }

    const handleCategorySelect = async (cat) => {
        setSelectedCategories([cat])
        setFormData(prev => ({
            ...prev,
            categoryId: cat._id
        }))

        // Fetch attributes for the selected category
        await loadAttributesForCategory(cat._id)

        setCategorySearchQuery('')
        setCategorySearchResults([])
    }

    const handleRemoveCategory = (id) => {
        setSelectedCategories([])
        setFormData(prev => ({
            ...prev,
            categoryId: ''
        }))
        setAttributeList([])
        setSelectedAttributes({})
    }

    const handleAttributeChange = (attributeId, value) => {
        setSelectedAttributes(prev => ({
            ...prev,
            [attributeId]: value
        }))

        setFormData(prev => ({
            ...prev,
            attributes: {
                ...prev.attributes,
                [attributeId]: value
            }
        }))
    }

    const handleAddVariation = () => {
        setFormData(prev => ({
            ...prev,
            productVariations: [
                ...(prev.productVariations || []),
                { id: uuidv4(), name: '', type: 'text', options: [{ id: uuidv4(), label: '', value: '' }] }
            ]
        }));
    };

    const handleRemoveVariation = (variationId) => {
        setFormData(prev => ({
            ...prev,
            productVariations: (prev.productVariations || []).filter(v => v.id !== variationId)
        }));
    };

    const handleVariationChange = (variationId, field, value) => {
        setFormData(prev => ({
            ...prev,
            productVariations: (prev.productVariations || []).map(v =>
                v.id === variationId ? { ...v, [field]: value } : v
            )
        }));
    };

    const handleAddOption = (variationId) => {
        setFormData(prev => ({
            ...prev,
            productVariations: (prev.productVariations || []).map(v =>
                v.id === variationId
                    ? { ...v, options: [...(v.options || []), { id: uuidv4(), label: '', value: '' }] }
                    : v
            )
        }));
    };

    const handleRemoveOption = (variationId, optionId) => {
        setFormData(prev => ({
            ...prev,
            productVariations: (prev.productVariations || []).map(v =>
                v.id === variationId
                    ? { ...v, options: (v.options || []).filter(o => o.id !== optionId) }
                    : v
            )
        }));
    };

    const handleOptionChange = (variationId, optionId, field, value) => {
        setFormData(prev => {
            const updated = {
                ...prev,
                productVariations: (prev.productVariations || []).map(v =>
                    v.id === variationId
                        ? {
                            ...v,
                            options: (v.options || []).map(o =>
                                o.id === optionId ? { ...o, [field]: value } : o
                            )
                        }
                        : v
                )
            };
            return updated;
        });
    };

    // Generate variants from variations
    const generateVariants = () => {
        if (!formData.productVariations || formData.productVariations.length === 0) {
            setFormData(prev => ({ ...prev, variants: [] }));
            return;
        }

        // Check if all variations have at least one option
        const hasEmptyOptions = formData.productVariations.some(v =>
            !v.options || v.options.length === 0 || v.options.some(o => !o.label.trim())
        );

        if (hasEmptyOptions) {
            toast.warning('Please complete all variation options before generating variants');
            return;
        }

        // Generate all combinations of options
        const generateCombinations = (arrays, index = 0, current = {}, result = []) => {
            if (index === arrays.length) {
                result.push({ ...current });
                return result;
            }

            const { id: variationId, name: variationName, type: variationType, options } = arrays[index];

            for (const option of options) {
                const combination = {
                    ...current,
                    [variationId]: {
                        variationId,
                        variationName,
                        variationType,
                        optionId: option.id,
                        optionLabel: option.label,
                        optionValue: option.value
                    }
                };
                generateCombinations(arrays, index + 1, combination, result);
            }

            return result;
        };

        const combinations = generateCombinations(formData.productVariations);

        // Create variants from combinations
        const variants = combinations.map((combination, index) => {
            const variantName = Object.values(combination)
                .map(item => item.optionLabel)
                .join(' / ');

            return {
                id: uuidv4(),
                name: variantName,
                combination,
                price: Number(formData.price) || 0,
                happeningPrice: Number(formData.happeningPrice) || 0,
                sku: `${formData.sku || 'SKU'}-${index + 1}`,
                quantity: Number(formData.quantity) || 0,
                image: '',
                images: []
            };
        });

        setFormData(prev => ({ ...prev, variants }));
    };

    const handleVariantChange = (variantId, field, value) => {
        setFormData(prev => ({
            ...prev,
            variants: prev.variants.map(v =>
                v.id === variantId ? { ...v, [field]: value } : v
            )
        }));
    };

    const handleEditVariant = (variant, index) => {
        setEditVariantDialog({ open: true, variant: { ...variant }, index });
    };




    const handleSaveVariant = () => {
        const { variant, index } = editVariantDialog;
        setFormData(prev => ({
            ...prev,
            variants: prev.variants.map((v, i) => i === index ? variant : v)
        }));
        setEditVariantDialog({ open: false, variant: null, index: -1 });
    };

    const handleRemoveVariant = (variantId) => {
        setFormData(prev => ({
            ...prev,
            variants: prev.variants.filter(v => v.id !== variantId)
        }));
    };

    const handleThumbnailUpload = (url) => {
        setThumbnailImage(url);
    };
    

    const handleProductImagesUpload = (urls) => {
        setProductImages(urls);
    };

    const handleRemoveProductImage = (index) => {
        setProductImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async () => {
        // Validate required fields
        if (!formData.productName || !formData.exchangeReturn || !formData.categoryId) {
            toast.error('Please fill all required fields');
            return;
        }

        if (hasVariants && formData.variants.length === 0) {
            toast.error('Please generate variants for your product');
            return;
        }

        if (!hasVariants && (!formData.price || !formData.quantity)) {
            toast.error('Please fill price and quantity for the product');
            return;
        }

        // Prepare final data
        const submitData = {
            productName: formData.productName,
            exchangeReturn: formData.exchangeReturn,
            gst: formData.gst,
            group: formData.group,
            hsnCode: formData.hsnCode,
            description: editor ? editor.getHTML() : '',
            price: Number(formData.price) || 0,
            happeningPrice: Number(formData.happeningPrice) || 0,
            sku: formData.sku,
            quantity: Number(formData.quantity) || 0,
            categoryId: formData.categoryId,
            attributes: formData.attributes,
            hasVariants: hasVariants,
            productVariations: formData.productVariations,
            variants: formData.variants,
            thumbnail: thumbnailImage,
            images: productImages,
            businessId: businessId
        };

        setLoading(true);

        
        try {
            let response;
            if (productData && productData._id) {
                // Update existing product
                response = await product1Service.updateProduct1(productData._id, submitData);
            } else {
                console.log(submitData, "submitDatasubmitDatasubmitData");

                // Create new product
                response = await product1Service.addProduct1(submitData);
            }


            if (response?.success) {
                toast.success(`Product ${productData ? 'updated' : 'created'} successfully`);

                if (!productData) {
                    // Reset form only for new products
                    setFormData({
                        productName: '',
                        exchangeReturn: '',
                        gst: '',
                        hsnCode: '',
                        description: '',
                        price: '',
                        happeningPrice: '',
                        sku: '',
                        quantity: '',
                        categoryId: '',
                        attributes: {},
                        productVariations: [],
                        variants: [],
                        hasVariants: false
                    });
                    setSelectedCategories([]);
                    setAttributeList([]);
                    setSelectedAttributes({});
                    setHasVariants(false);
                    setThumbnailImage('');
                    setProductImages([]);
                    if (editor) {
                        editor.commands.setContent('');
                    }
                } else {

                    router.back()
                }
            } else {
                toast.error(`Failed to ${productData ? 'update' : 'create'} product`);
            }
        } catch (error) {
            toast.error(`Error ${productData ? 'updating' : 'creating'} product`);
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const DebouncedInput = ({ value: initialValue, onChange, debounce = 500, ...props }) => {
        const [value, setValue] = useState(initialValue)
        useEffect(() => { setValue(initialValue) }, [initialValue])
        useEffect(() => {
            const timeout = setTimeout(() => { onChange(value) }, debounce)
            return () => clearTimeout(timeout)
        }, [value])
        return <CustomTextField {...props} value={value} onChange={e => setValue(e.target.value)} />
    }

    const renderCategorySearchResult = (cat) => {
        const fullPath = [...(cat.parents || []), cat.name].join(' > ')
        return (
            <ListItem key={cat._id} onClick={() => handleCategorySelect(cat)} sx={{ pl: 2, cursor: 'pointer' }}>
                <ListItemText primary={fullPath} />
            </ListItem>
        )
    }

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <Card>
                <CardHeader title='Group Section' />
                <CardContent>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <CustomTextField
                            select
                            fullWidth
                            label='Product Group'
                            placeholder="Select Group"
                            value={formData.group}
                            onChange={e => setFormData({ ...formData, group: e.target.value })}
                            slotProps={{
                                select: {
                                    displayEmpty: true,
                                    renderValue: (selected )=> {
                                        if (selected === '') {
                                            return <p>Select Marital Status</p>
                                        }
                                        const selectedItem = productGroup.find(item => item._id === selected)
                                        return selectedItem ? selectedItem.name : ''
                                    }
                                }
                            }}
                        >
                            <MenuItem value='' disabled>Select Product Group</MenuItem>
                            {
                                Array.isArray(productGroup) && productGroup.map((group) => (
                                    <MenuItem key={group._id} value={group._id}>{group.name}</MenuItem>
                                ))
                            }

                        </CustomTextField>
                    </Grid>
                </CardContent>
            </Card>
            <Card>
                <CardHeader title='Category Section' />
                <CardContent>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Paper elevation={1} sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <DebouncedInput
                                fullWidth
                                label='Search & Select Category*'
                                placeholder='Search category name'
                                value={categorySearchQuery}
                                onChange={setCategorySearchQuery}
                                className='mb-2'
                            />
                            {categorySearchResults.length > 0 && categorySearchQuery.trim() !== '' && (
                                <List sx={{
                                    zIndex: 10,
                                    bgcolor: 'background.paper',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 1,
                                    boxShadow: 3,
                                    maxHeight: 200,
                                    overflow: 'auto',
                                    mt: 1
                                }}>
                                    {categorySearchResults.map(cat => renderCategorySearchResult(cat))}
                                </List>
                            )}

                            {selectedCategories.length > 0 && (
                                <Box sx={{ mt: 3 }}>
                                    <Typography variant="subtitle2">Selected Category</Typography>
                                    <Box className="flex gap-2 flex-wrap mt-1">
                                        {selectedCategories.slice(0, 1).map(cat => (
                                            <Chip
                                                key={cat._id}
                                                label={[...(cat.parents || []), cat.name].join(' > ')}
                                                onDelete={() => handleRemoveCategory(cat._id)}
                                                color="primary"
                                                variant="outlined"
                                            />
                                        ))}
                                    </Box>
                                </Box>
                            )}
                        </Paper>
                    </Grid>
                </CardContent>
            </Card>
            <Card>
                <CardHeader title='Basic Information' />
                <CardContent>
                    <Grid container spacing={6} className='mbe-6'>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <CustomTextField
                                fullWidth
                                label='Product Name*'
                                placeholder='iPhone 14'
                                value={formData.productName}
                                onChange={(e) => setFormData(prev => ({ ...prev, productName: e.target.value }))}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <CustomTextField
                                select
                                fullWidth
                                label="Exchange/Return*"
                                value={formData.exchangeReturn}
                                onChange={(e) => setFormData(prev => ({ ...prev, exchangeReturn: e.target.value }))}
                            >
                                {["RETURNABLE", "EXCHANGE", "NOT RETURN/EXCHANGE"].map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </CustomTextField>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <CustomTextField
                                fullWidth
                                label='GST'
                                placeholder='Enter GST'
                                value={formData.gst}
                                onChange={(e) => setFormData(prev => ({ ...prev, gst: e.target.value }))}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <CustomTextField
                                fullWidth
                                label='HSN Code'
                                placeholder='Enter hsn code'
                                value={formData.hsnCode}
                                onChange={(e) => setFormData(prev => ({ ...prev, hsnCode: e.target.value }))}
                            />
                        </Grid>
                    </Grid>
                    <Typography className='mbe-1'>Description (Optional)</Typography>
                    <Card className='p-0 border shadow-none'>
                        <CardContent className='p-0'>
                            <EditorToolbar editor={editor} />
                            <Divider className='mli-6' />
                            <EditorContent editor={editor} className='bs-[135px] overflow-y-auto flex ' />
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>

            <Card>
                <CardHeader
                    title={
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Checkbox
                                sx={{ mr: 2 }}
                                checked={hasVariants}
                                onChange={(e) => {
                                    setHasVariants(e.target.checked);
                                    setFormData(prev => ({ ...prev, hasVariants: e.target.checked }));
                                    if (!e.target.checked) {
                                        setFormData(prev => ({
                                            ...prev,
                                            productVariations: [],
                                            variants: []
                                        }));
                                    }
                                }}
                            />
                            <Typography>If your product has multiple variants then click on checkbox</Typography>
                        </Box>
                    }
                />

                {hasVariants && (
                    <CardContent>
                        <Grid size={{ xs: 12 }}>
                            <Divider sx={{ borderBottomWidth: '4px' }} />
                        </Grid>

                        {(formData.productVariations || []).map((variation, varIndex) => (
                            <Paper key={`var_${variation.id}`} elevation={2} sx={{ p: 3, mt: 4, position: 'relative' }}>
                                <IconButton
                                    aria-label="remove variation"
                                    onClick={() => handleRemoveVariation(variation.id)}
                                    sx={{ position: 'absolute', top: 0, right: 8 }}
                                >
                                    <i className="tabler-x" />
                                </IconButton>
                                <Grid container spacing={3} alignItems="center">
                                    <Grid size={{ xs: 12, sm: 6 }} >
                                        <CustomTextField
                                            fullWidth
                                            label="Name*"
                                            placeholder="e.g., Color, Size"
                                            value={variation.name}
                                            onChange={(e) => handleVariationChange(variation.id, 'name', e.target.value)}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <CustomTextField
                                            select
                                            fullWidth
                                            label="Type*"
                                            value={variation.type}
                                            onChange={(e) => handleVariationChange(variation.id, 'type', e.target.value)}
                                        >
                                            <MenuItem value="text">Text</MenuItem>
                                            <MenuItem value="color">Color</MenuItem>
                                            <MenuItem value="image">Image</MenuItem>
                                        </CustomTextField>
                                    </Grid>
                                </Grid>
                                <Typography variant="subtitle2" sx={{ mt: 3, mb: 2 }}>Options</Typography>
                                {(variation.options || []).map((option, optIndex) => (
                                    <Grid container spacing={2} key={`opt_${option.id}`} alignItems="center" sx={{ mb: 1 }}>
                                        <Grid item xs={variation.type === 'color' ? 8 : variation.type === 'image' ? 8 : 12} >
                                            <CustomTextField
                                                fullWidth
                                                label="Label*"
                                                placeholder="e.g., Red, Small, Cotton, Front View"
                                                value={option.label}
                                                onChange={e =>
                                                    handleOptionChange(variation.id, option.id, 'label', e.target.value)
                                                }
                                            />
                                        </Grid>
                                        {
                                            variation.type === 'color' && (
                                                <Grid size={{ xs: 4 }} >
                                                    <ColorOptionPicker
                                                        initialColor={option.value}
                                                        onChange={(hexColor) => handleOptionChange(variation.id, option.id, 'value', hexColor)}
                                                        label={`Option ${optIndex + 1} Color`}
                                                    />
                                                </Grid>
                                            )
                                        }

                                        {
                                            variation.type === 'image' && (
                                                <Grid size={{ xs: 4 }} className='pt-5'>
                                                    <ImageOptionUploader
                                                        initialImageUrl={option.value}
                                                        onChange={(url) => handleOptionChange(variation.id, option.id, 'value', url)}
                                                        label={`Option ${optIndex + 1} Image`}
                                                    />
                                                </Grid>
                                            )
                                        }

                                        < Grid className='pt-5' item xs={variation.type === 'color' || variation.type === 'image' ? 3 : 3} >
                                            <Button
                                                variant="outlined"
                                                color="error"
                                                onClick={() => handleRemoveOption(variation.id, option.id)}
                                                disabled={(variation.options || []).length <= 1}
                                            >
                                                Remove
                                            </Button>
                                        </Grid>
                                    </Grid>
                                ))}
                                <Button
                                    variant="outlined"
                                    startIcon={<i className="tabler-plus" />}
                                    onClick={() => handleAddOption(variation.id)}
                                    sx={{ mt: 2 }}
                                >
                                    Add Row
                                </Button>
                            </Paper>
                        ))}

                        <Grid container justifyContent="flex-start" spacing={2} sx={{ m: 3, p: 4 }}>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} >
                                <Button variant="contained" startIcon={<i className="tabler-plus" />} onClick={handleAddVariation}>
                                    Add Variation
                                </Button>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} >
                                <Button variant="outlined" onClick={generateVariants} disabled={!formData.productVariations || formData.productVariations.length === 0}>
                                    Generate Variants
                                </Button>
                            </Grid>
                        </Grid>

                        {/* Variants List */}
                        {formData.variants.length > 0 && (
                            <Box sx={{ mt: 4 }}>
                                <Typography variant="h6" sx={{ mb: 2 }}>Product Variants</Typography>
                                <TableContainer component={Paper}>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Variant</TableCell>
                                                <TableCell>Price</TableCell>
                                                <TableCell>Happening Price</TableCell>
                                                <TableCell>SKU</TableCell>
                                                <TableCell>Stock</TableCell>
                                                <TableCell>Actions</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {formData.variants.map((variant, index) => (
                                                <TableRow key={variant.id}>
                                                    <TableCell>{variant.name}</TableCell>
                                                    <TableCell>${variant.price}</TableCell>
                                                    <TableCell>${variant.happeningPrice}</TableCell>
                                                    <TableCell>{variant.sku}</TableCell>
                                                    <TableCell>{variant.quantity}</TableCell>
                                                    <TableCell>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleEditVariant(variant, index)}
                                                            sx={{ mr: 1 }}
                                                        >
                                                            <i className="tabler-edit" />
                                                        </IconButton>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleRemoveVariant(variant.id)}
                                                        >
                                                            <i className="tabler-trash" />
                                                        </IconButton>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </Box>
                        )}
                    </CardContent>
                )}
            </Card>

            {/* Edit Variant Dialog */}
            <Dialog
                open={editVariantDialog.open}
                onClose={() => setEditVariantDialog({ open: false, variant: null, index: -1 })}
                maxWidth="md"
                fullWidth
            >
                <DialogTitle>Edit Variant</DialogTitle>
                <DialogContent>
                    {editVariantDialog.variant && (
                        <Grid container spacing={3} sx={{ mt: 1 }}>
                            <Grid size={{ xs: 12 }}>
                                <Typography variant="h6">{editVariantDialog.variant.name}</Typography>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <CustomTextField
                                    fullWidth
                                    label='Price'
                                    value={editVariantDialog.variant.price}
                                    onChange={(e) => setEditVariantDialog(prev => ({
                                        ...prev,
                                        variant: { ...prev.variant, price: e.target.value }
                                    }))}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <CustomTextField
                                    fullWidth
                                    label='Happening Price'
                                    value={editVariantDialog.variant.happeningPrice}
                                    onChange={(e) => setEditVariantDialog(prev => ({
                                        ...prev,
                                        variant: { ...prev.variant, happeningPrice: e.target.value }
                                    }))}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <CustomTextField
                                    fullWidth
                                    label='SKU'
                                    value={editVariantDialog.variant.sku}
                                    onChange={(e) => setEditVariantDialog(prev => ({
                                        ...prev,
                                        variant: { ...prev.variant, sku: e.target.value }
                                    }))}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <CustomTextField
                                    fullWidth
                                    label='Quantity'
                                    value={editVariantDialog.variant.quantity}
                                    onChange={(e) => setEditVariantDialog(prev => ({
                                        ...prev,
                                        variant: { ...prev.variant, quantity: e.target.value }
                                    }))}
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <ImageOptionUploader
                                    initialImageUrl={editVariantDialog.variant.image}
                                    onChange={(url) => setEditVariantDialog(prev => ({
                                        ...prev,
                                        variant: { ...prev.variant, image: url }
                                    }))}
                                    label="Thumbnail Image"
                                />
                            </Grid>
                            <Box sx={{ flexGrow: 1, border: '1px dashed #ccc', borderRadius: 2, p: 2, alignItems: 'center', justifyContent: 'top', minHeight: '150px', mb: 3 }}>
                                <Grid size={{ xs: 12 }}>
                                    <FileUploaderMultiple
                                        maxFiles={5}
                                        acceptedFormats={['image/jpeg', 'image/png', 'image/webp']}
                                        onFileSelect={(urls) => {
                                            setEditVariantDialog(prev => ({
                                                ...prev,
                                                variant: { ...prev.variant, images: urls }
                                            }));
                                        }}
                                        initialImages={editVariantDialog.variant?.images || []}
                                    />
                                </Grid>
                            </Box>
                        </Grid>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setEditVariantDialog({ open: false, variant: null, index: -1 })}>
                        Cancel
                    </Button>
                    <Button variant="contained" onClick={handleSaveVariant}>
                        Save
                    </Button>
                    {/* </DialogActions> */}
                </DialogActions>
            </Dialog>

            {/* Overview Section - Only show if no variants */}
            {!hasVariants && (
                <Card>
                    <CardHeader title='Overview' />
                    <CardContent>
                        <Grid container spacing={6} className='mbe-6'>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <CustomTextField
                                    fullWidth
                                    label='Price*'
                                    placeholder='Enter Price'
                                    value={formData.price}
                                    onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <CustomTextField
                                    fullWidth
                                    label='Happening Price'
                                    placeholder='Enter Happening price'
                                    value={formData.happeningPrice}
                                    onChange={(e) => setFormData(prev => ({ ...prev, happeningPrice: e.target.value }))}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <CustomTextField
                                    fullWidth
                                    label='SKU*'
                                    placeholder='Enter SKU'
                                    value={formData.sku}
                                    onChange={(e) => setFormData(prev => ({ ...prev, sku: e.target.value }))}
                                />
                            </Grid>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <CustomTextField
                                    fullWidth
                                    label='Quantity*'
                                    placeholder='Enter Quantity'
                                    value={formData.quantity}
                                    onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
                                />
                            </Grid>
                            <Grid size={{ xs: 12 }}>
                                <ImageOptionUploader
                                    initialImageUrl={thumbnailImage}
                                    onChange={handleThumbnailUpload}
                                    label="Thumbnail image*"
                                />
                            </Grid>
                            <Box sx={{
                                flexGrow: 1,
                                border: '1px dashed #ccc',
                                borderRadius: 2,
                                p: 2,
                                alignItems: 'center',
                                justifyContent: 'top',
                                minHeight: '150px',
                                mb: 3,
                            }}>
                                <Grid size={{ xs: 12 }}>
                                    <FileUploaderMultiple
                                        maxFiles={5}
                                        acceptedFormats={['image/jpeg', 'image/png', 'image/webp']}
                                        onFileSelect={handleProductImagesUpload}
                                        initialImages={productImages} // Pass existing images when editing
                                    />
                                </Grid>
                              
                            </Box>
                        </Grid>
                    </CardContent>
                </Card>
            )}

            {attributeList.length > 0 && (
                <Card>
                    <CardHeader title='Related Attributes' />
                    <CardContent>
                        <Grid container spacing={3}>
                            {attributeList.map((attribute) => (
                                <Grid size={{ xs: 12, sm: 6 }} key={attribute._id}>
                                    <FormControl fullWidth>
                                        <InputLabel>{attribute.name}{attribute.mandatory && ' *'}</InputLabel>
                                        <Select
                                            value={selectedAttributes[attribute._id] || ''}
                                            label={`${attribute.name}${attribute.mandatory ? ' *' : ''}`}
                                            onChange={(e) => handleAttributeChange(attribute._id, e.target.value)}
                                        >
                                            {attribute.values.map((value) => (
                                                <MenuItem key={value._id || value.text} value={value.text}>
                                                    {value.text}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                            ))}
                        </Grid>
                    </CardContent>
                </Card>
            )}

            {/* Submit Button */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4 }}>
                <Button
                    variant="contained"
                    size="large"
                    onClick={handleSubmit}
                    startIcon={<i className="tabler-check" />}
                >
                    {productId ? 'Update Product' : 'Create Product'}
                </Button>
            </Box>
        </Box>
    )
}

export default AddEditProductForm


