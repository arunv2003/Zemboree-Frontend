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
import product1Service from '@/services/product/product1'
import AddEditProductForm from '@views/apps/product1/detail/page'

const AddEditProductPage = () => {
    const params = useParams()
    const router = useRouter()
    const searchParams = useSearchParams()

    const businessId = params?.id
    const productId = searchParams.get('id')
    console.log(productId, "productIdproductId productIdproductId");

    const [productData, setProductData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchProduct = async () => {
            if (productId) {
                try {
                    setLoading(true)
                    const res = await product1Service.getProductById1(productId)
                    const data = res.data;

                    if (data) {
                        const normalizedData = {
                            attributes: data?.attributes || '',
                            businessId: data?.businessId || '',
                            categoryId: data?.categoryId || '',
                            description: data?.description || '',
                            gst: data?.gst || '',
                            hsnCode: data?.hsnCode || '',
                            name: data?.name || '',
                            styleCode: data?.styleCode || '',
                            weight: data?.weight || '',
                            productVariations: data?.productVariations || '',
                            variants: data?.variants || '',
                            images: data?.images?.map(img => img.url) || [],
                            status: data.status || 'PENDING'
                        };
                        setProductData(normalizedData)
                    }
                } catch (error) {
                    console.log("log error");
                }
            }

        }

        fetchProduct()
    }, [productId, businessId, params.lang, router])


    return (
        <Card>
            <CardContent>
                <Typography variant='h4' className='mb-6 text-center'>
                    {productId ? 'Update Product' : 'Add New Product'}
                </Typography>
                <AddEditProductForm
                    initialProductData={productData}
                    productId={productId}
                    businessId={businessId}
                    isEditMode={!!productId}
                />
            </CardContent>
        </Card>
    )
}

export default AddEditProductPage
