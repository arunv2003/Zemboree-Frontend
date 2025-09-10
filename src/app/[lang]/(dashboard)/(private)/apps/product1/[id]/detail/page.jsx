'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'react-toastify'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import productService from "@/services/product/product"
import product1Service from '@/services/product/product1'
import AddEditProductForm from '@views/apps/product1/detail/page'

const AddEditProductPage = () => {
    const params = useParams()
    const router = useRouter()
    const searchParams = useSearchParams()

    const businessId = params?.id
    const productId = searchParams.get('id')



    const [productData, setProductData] = useState(null)
    const [loading, setLoading] = useState(!!productId)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchProduct = async () => {


            if (productId) {
                try {
                    setLoading(true);
                    const res = await product1Service.getProductById1(productId);




                    // Extract the actual product data from the response
                    const product = res.data;


                    if (product) {
                        const normalizedData = {
                            _id: product._id,
                            productName: product.productName || '',
                            exchangeReturn: product.exchangeReturn || '',
                            gst: product.gst || '',
                            hsnCode: product.hsnCode || '',
                            description: product.description || '',
                            price: product.price || 0,
                            happeningPrice: product.happeningPrice || 0,
                            categoryId: product.categoryId?._id || product.categoryId || '',
                            businessId: product.businessId?._id || product.businessId || businessId || '',
                            attributes: product.attributes || {},
                            hasVariants: product.hasVariants || false,
                            productVariations: product.productVariations || [],
                            variants: product.variants || [],
                            images: product.images || [],
                            status: product.status || 'PENDING',
                            sku: product.sku || '',
                            quantity: product.quantity || product.stockQuantity || 0,
                            weight: product.weight || '',
                            styleCode: product.styleCode || ''
                        };
                        console.log(normalizedData, "normalizedDatanormalizedData");


                        setProductData(normalizedData);
                    }
                } catch (error) {
                    console.error("Error fetching product:", error);
                    setError("Failed to load product data");
                    toast.error("Failed to load product data");
                } finally {
                    setLoading(false);
                }
            } else {
                // If no productId, we're creating a new product
                setLoading(false);
                setProductData({
                    productName: '',
                    exchangeReturn: 'NOT RETURN/EXCHANGE',
                    gst: '',
                    hsnCode: '',
                    description: '',
                    price: 0,
                    happeningPrice: 0,
                    categoryId: '',
                    businessId: businessId || '',
                    attributes: {},
                    hasVariants: false,
                    productVariations: [],
                    variants: [],
                    images: [],
                    status: 'DRAFT',
                    sku: '',
                    quantity: 0,
                    weight: '',
                    styleCode: ''
                });
            }
        };




        fetchProduct()
    }, [productId, businessId])

    if (loading) {
        return (
            <Card>
                <CardContent className="flex flex-col items-center justify-center min-h-[400px]">
                    <CircularProgress className="mb-4" />
                    <Typography variant='h6'>
                        Loading Product Data...
                    </Typography>
                </CardContent>
            </Card>
        )
    }

    if (error) {
        return (
            <Card>
                <CardContent className="text-center">
                    <Typography variant='h4' className='mb-4 text-center text-error'>
                        Error
                    </Typography>
                    <Typography className='mb-6'>{error}</Typography>
                    <Button
                        variant="contained"
                        onClick={() => router.back()}
                    >
                        Go Back
                    </Button>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardContent>
                <Typography className="text-2xl font-semibold mb-6 text-center">
                    {productId ? "Update Product" : "Add New Product"}
                </Typography>

                {productData && (
                    <AddEditProductForm
                        productData={productData}
                        productId={productId}
                        businessId={businessId}
                        isEditMode={!!productId}
                    />
                )}
            </CardContent>
        </Card>
    )
}

export default AddEditProductPage
