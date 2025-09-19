'use client'

import { useContext, useEffect, useState } from 'react'
// MUI Imports

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Tab from '@mui/material/Tab'
import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'


// Style Imports
import '@/libs/styles/tiptapEditor.css'
import { useRouter } from 'next/navigation'
import ProductGroupSelection from './ProductTabsDetails/ProductGroup'
import BasicInfoTab from './ProductTabsDetails/ProductBasicDetails'
import OverviewTab from './ProductTabsDetails/Product Information'
import GroupCategoryTab from './ProductTabsDetails/ProductBrand'
import { useproductContext } from '@/contexts/productContext'
import ImagesTab from './ProductTabsDetails/ImageTab'
import VariationsTab from './ProductTabsDetails/VariationsTab'
import ProductDetailsTab from './ProductTabsDetails/ProductDetails'
import ShippingTab from './ProductTabsDetails/Shipping'
import ManufacturingDetails from './ProductTabsDetails/ManufacturingDetails'
import SEODetails from './ProductTabsDetails/SEODetails'
import ProductAddAndUpdate from "@/services/product/product1"
import { toast } from 'react-toastify'


const AddEditProductForm = ({ productId }) => {
    const router = useRouter()
    const [activeTab, setActiveTab] = useState('basic')

    const { formData } = useproductContext()

    // ✅ Update non-variant details


    const handleSubmit = async () => {
        console.log(formData, 'form data in submit');
        const result = await ProductAddAndUpdate.addProduct1(formData)
        toast.success(result.data.businessId?._id ? 'Product created successfully' : 'Failed to create product')
        router.push(`/apps/product1/add-product/${result.data.businessId?._id}`);

    }

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    // Define tab order for navigation
    const tabOrder = ['basic', 'groupCategory', 'details', 'shipping', 'Manufacturing', 'seo']
    const currentTabIndex = tabOrder.indexOf(activeTab);
    const isFirstTab = currentTabIndex === 0;
    const isLastTab = currentTabIndex === tabOrder.length - 1;

    // Navigation functions
    const goToNextTab = () => {

        if (!isLastTab) {
            setActiveTab(tabOrder[currentTabIndex + 1]);
        }
    };

    const goToPrevTab = () => {
        if (!isFirstTab) {
            setActiveTab(tabOrder[currentTabIndex - 1]);
        }
    };


    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {/* Tab Navigation */}
            <TabContext value={activeTab}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <TabList onChange={handleTabChange} aria-label="product form tabs">
                        <Tab label="Product Identity" value="basic" />
                        <Tab label="Product Description" value="groupCategory" />
                        <Tab label="Product details" value="details" />
                        <Tab label="Shipping Details" value="shipping" />
                        <Tab label="Manufaturing Details" value="Manufacturing" />
                        <Tab label="Product SEO" value="seo" />
                    </TabList>
                </Box>
                <TabPanel value="basic" sx={{ p: 0, mt: 3 }} className='flex gap-7 flex-col'>
                    <ProductGroupSelection />
                    <BasicInfoTab />
                    <VariationsTab />
                    <OverviewTab />
                    <ImagesTab />
                </TabPanel>
                <TabPanel value="groupCategory" sx={{ p: 0, mt: 3 }} className='flex gap-7 flex-col'>
                    <GroupCategoryTab />
                </TabPanel>
                <TabPanel value="details" sx={{ p: 0, mt: 3 }}>
                    <ProductDetailsTab />
                </TabPanel>

                <TabPanel value="shipping" sx={{ p: 0, mt: 3 }}>
                    <ShippingTab />
                </TabPanel>
                <TabPanel value="Manufacturing" sx={{ p: 0, mt: 3 }}>
                    <ManufacturingDetails />
                </TabPanel>

                <TabPanel value="seo" sx={{ p: 0, mt: 3 }}>
                    <SEODetails />
                </TabPanel>
            </TabContext>


            {/* Navigation Buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                {!isFirstTab && (
                    <Button
                        variant="outlined"
                        onClick={goToPrevTab}
                        startIcon={<i className="tabler-arrow-left" />}
                    >
                        Previous
                    </Button>
                )}

                <Box sx={{ display: 'flex', gap: 2, ml: 'auto' }}>
                    {!isLastTab ? (
                        <Button
                            variant="contained"
                            onClick={goToNextTab}
                            endIcon={<i className="tabler-arrow-right" />}
                        >
                            Save & Next
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            onClick={handleSubmit}
                            startIcon={<i className="tabler-check" />}
                        >
                            {productId ? 'Update Product' : 'Create Product'}
                        </Button>
                    )}
                </Box>
            </Box>
        </Box>
    )
}

export default AddEditProductForm
