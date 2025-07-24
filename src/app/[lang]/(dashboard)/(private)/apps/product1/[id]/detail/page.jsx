'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter, useSearchParams } from 'next/navigation'
import { toast } from 'react-toastify'

// MUI Imports
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import productService from "@/services/product/product"
import AddEditProductForm from '@views/apps/product1/detail/page'

const AddEditProductPage = () => {
    const params = useParams()
    const router = useRouter()
    const searchParams = useSearchParams()

    const businessId = params?.id
    const productId = searchParams.get('id')

    const [productData, setProductData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchProduct = async () => {
            if (productId) {
                try {
                    setLoading(true)
                    const res = await productService.getProductById(productId)
                    console.log(res);

                    if (res?.data) {
                        const normalizedData = {
                            name: res.data?.name || '',
                            stock: res.data?.stock || '',
                            actualPrice: res.data?.actualPrice || '',
                            offerPrice: res.data?.offerPrice || '',
                            images: res.data?.images?.map(img => img.url) || [],
                            businessId: res.data?.businessId?._id || businessId,
                            groupId: res.data?.productGroupId?._id || '',
                            description: res.data?.description || '',
                            status: res.data.status || 'PENDING'
                        };
                        setProductData(normalizedData)
                    } else {
                        toast.error("Product not found.")
                        router.back() // Go back if product not found
                    }
                } catch (err) {
                    console.error("Failed to fetch product:", err)
                    setError("Failed to load product data.")
                    toast.error("Failed to load product data.")
                    router.back()
                } finally {
                    setLoading(false)
                }
            } else {
                setLoading(false) // No product ID, so it's an add operation
                setProductData(null) // Ensure no old data for add
            }
        }

        fetchProduct()
    }, [productId, businessId, router])

    const handleFormSubmit = async (formData) => {
        try {
            let res
            if (productId) {
                res = await productService.updateProduct(productId, formData)
            } else {
                res = await productService.addProduct(formData)
            }

            if (res) {
                toast.success(`Product ${productId ? 'updated' : 'created'} successfully.`)
                router.push(`/${params.lang}/apps/product1/business/${businessId}`) // Navigate back to the product list
            } else {
                throw new Error('Unexpected response from server.')
            }
        } catch (err) {
            console.error(err)
            toast.error(err.response?.data?.message || `Failed to ${productId ? 'update' : 'add'} product.`)
        }
    }

    if (loading) {
        return (
            <Card>
                <CardContent>
                    <Typography>Loading product data...</Typography>
                </CardContent>
            </Card>
        )
    }

    if (error) {
        return (
            <Card>
                <CardContent>
                    <Typography color="error">{error}</Typography>
                    <Button variant='contained' onClick={() => router.back()} className='mt-4'>Go Back</Button>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card>
            <CardContent>
                <Typography variant='h4' className='mb-6 text-center'>
                    {productId ? 'Update Product' : 'Add New Product'}
                </Typography>
                <AddEditProductForm
                    initialProductData={productData}
                    onFormSubmit={handleFormSubmit}
                    businessId={businessId}
                />
            </CardContent>
        </Card>
    )
}

export default AddEditProductPage
