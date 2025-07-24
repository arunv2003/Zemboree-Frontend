'use client'

import { useEffect, useState } from 'react'
import { Tabs, Tab, Box, Button, Card, Tooltip } from '@mui/material'
import { toast } from 'react-toastify'
import FixedListings from '@/services/premium-listing/fixedListing.service'
import { set } from 'date-fns' // This import seems unused and can likely be removed
import EditBasicDetail from './EditFixedBasicDetail'
import EditKeywordManager from './EditFixedKeyword'
import EditLocationSelection from './EditFixedLocation'
import EditFixedListingInvoice from './EditFixedAmount'
import { state } from '@formkit/drag-and-drop'

export default function EditFixedMultiTabForm({ setModalOpen, getFixedListing, FixedPosation }) {

  const [tabIndex, setTabIndex] = useState(0)
  const [businessKeyword, setBusinessKeyword] = useState()
  // Form state for all tabs with proper initialization
  const [formData, setFormData] = useState({
    basicDetails: {
      vendorId: '',
      validity: '',
      publishDate: '',
      perDayPrice: '',
      FixedListing: ''
    },
    status: 'PENDING',
    keywords: [],
    location: {
      country: '',
      city: '',
      state: '',
      totalPrice: '',
      keywords: []
    },
    amount: { TAX18: '', Subtotal: '', RoundOFF: '', EstimateTotal: '' }
  })




  useEffect(() => {
    if (!FixedPosation) return;

    const {
      basicDetails,
      amount,
      location
    } = FixedPosation;

    // Optional: Calculate total price from area budgets
    const calculateTotalPrice = () => {
      let total = 0;
      if (location?.keywords?.length) {
        location.keywords.forEach(keyword => {
          keyword.areas?.forEach(area => {
            total += Number(area.budget || 0);
          });
        });
      }
      return total;
    };

    setFormData({
      basicDetails: {
        vendorId: basicDetails?.vendorId || '',
        validity: basicDetails?.validity || '',
        publishDate: basicDetails?.publishDate || '',
        perDayPrice: basicDetails?.perDayPrice || '',
        FixedListing: basicDetails?.FixedListing || ''
      },
      status: 'PENDING',
      keywords: [], // You can update this if needed
      location: {
        country: location?.country || '',
        city: location?.city || '',
        state: location?.state || '', // Not shown in image but defined in your schema
        totalPrice: calculateTotalPrice(),
        keywords: location?.keywords || []
      },
      amount: {
        TAX18: amount?.TAX18 || '',
        Subtotal: amount?.Subtotal || '',
        RoundOFF: amount?.RoundOFF || '',
        EstimateTotal: amount?.EstimateTotal || ''
      }
    });
  }, [FixedPosation]);



  // Helper function to extract keywords in required format
  const extractKeywords = (keywords) => {
    if (!keywords) return [];

    return keywords.map(kw => ({
      keyName: kw.keyName,
      areas: kw.areas.map(area => ({
        areaId: area.areaId?._id || '',
        position: area.position || '',
        budget: area.budget || 0
      }))
    }));
  };


  useEffect(() => {
    if (formData.location.keywords && formData.location.keywords.length > 0) {
      const keywordNames = formData.location.keywords
        .filter(keyword => keyword?.keyName)
        .map(keyword => keyword.keyName);

      setFormData(prev => ({
        ...prev,
        keywords: keywordNames
      }));
    }
  }, [formData.location.keywords]);



  console.log(formData.keywords, 'formData.keywords in EditFixedMultiTabForm');






  const handleBasicDetails = basicDetailsData => {
    setFormData(prev => ({
      ...prev,
      basicDetails: {
        ...prev.basicDetails,
        ...basicDetailsData
      }
    }))
  }

  // Safe handler for keywords - CORRECTED
  const handleKeyword = async keywords => {
    setFormData(prev => ({
      ...prev,
      location: {
        ...prev.location,
        keywords: keywords
      }
    }))
  }

  const GetLocution = async LocutionData => {
    console.log(LocutionData, 'LocutionData in EditFixedMultiTabForm');

    setFormData(prev => ({
      ...prev,
      location: LocutionData
    }))
  }

  const getKeyKeyword = keywords => {
    setBusinessKeyword(keywords)
  }

  // Robust validation functions
  const isBasicDetailsValid = () => {
    const { vendorId, validity, perDayPrice } = formData.basicDetails || {}
    return vendorId && validity && perDayPrice
  }

  const getPrice = priceDetail => {
    setFormData(prev => ({
      ...prev,
      amount: priceDetail
    }))
  }

  const isKeywordsValid = () => {
    // Validate keywords within the location object
    const keywords = formData.location.keywords
    return Array.isArray(keywords) && keywords.length > 0
  }

  const isLocationValid = () => {
    // Check if country, city, or state is selected, and keywords are present
    const { country, city, state, keywords } = formData.location || {}
    return (country || city || state) && Array.isArray(keywords) && keywords.length > 0;
  }

  const isAmountValid = () => {
    const { TAX18, Subtotal, RoundOFF, EstimateTotal } = formData.amount || {}
    return TAX18 && Subtotal && RoundOFF && EstimateTotal
  }

  // Tab disable logic with proper checks
  const getTabDisabledState = tabNumber => {
    switch (tabNumber) {
      case 1: // Keywords tab
        return !isBasicDetailsValid()
      case 2: // Location tab
        return !isBasicDetailsValid() || !isKeywordsValid()
      case 3: // Amount tab
        return !isBasicDetailsValid() || !isKeywordsValid() || !isLocationValid()
      default:
        return false
    }
  }

  // Safe tab change handler
  const handleTabChange = (event, newValue) => {
    if (getTabDisabledState(newValue)) {
      return
    }
    setTabIndex(newValue)
  }

  // Generic change handler (primarily for basicDetails and amount, location is handled by GetLocution)
  const handleChange = (section, field) => event => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: event.target.value
      }
    }))
  }

  const handlePreviousClick = async () => {
    setTabIndex(tabIndex - 1)
  }
  // Next button handler with validation
  const handleNextClick = async e => {
    let currentTabValid = false
    switch (tabIndex) {
      case 0:
        currentTabValid = isBasicDetailsValid()
        break
      case 1:
        currentTabValid = isKeywordsValid()
        break
      case 2:
        currentTabValid = isLocationValid()
        break
      case 3:
        currentTabValid = isAmountValid()
        break
      default:
        currentTabValid = false
    }

    if (!currentTabValid && tabIndex < 3) {
      // Prevent moving to the next tab if current tab is not valid
      let errorMessage = '';
      if (tabIndex === 0) errorMessage = 'Please complete Basic Details before proceeding.';
      else if (tabIndex === 1) errorMessage = 'Please complete Keywords before proceeding.';
      else if (tabIndex === 2) errorMessage = 'Please complete Location before proceeding.';
      toast.error(errorMessage);
      return;
    }

    if (tabIndex < 3) {
      setTabIndex(tabIndex + 1)
    } else {
      console.log('Submitting form data:', formData);

      const id = FixedPosation?._id
      const result = await FixedListings.updateFixedListing(id, formData)
      setModalOpen(false)
      toast.success(result?.message)
      getFixedListing()
    }
  }


  return (
    <Card className='shadow-none p-4'>
      <Tabs value={tabIndex} onChange={handleTabChange} textColor='primary' indicatorColor='primary' className='mb-6'>
        <Tab label='Basic Details' />
        <Tooltip title={!isBasicDetailsValid() ? 'Complete Basic Details first' : ''} placement='top'>
          <span>
            <Tab label='Keywords' disabled={getTabDisabledState(1)} />
          </span>
        </Tooltip>
        <Tooltip
          title={
            !isBasicDetailsValid()
              ? 'Complete Basic Details first'
              : !isKeywordsValid()
                ? 'Complete Keywords first'
                : ''
          }
          placement='top'
        >
          <span>
            <Tab label='Location' disabled={getTabDisabledState(2)} />
          </span>
        </Tooltip>
        <Tooltip
          title={
            !isBasicDetailsValid()
              ? 'Complete Basic Details first'
              : !isKeywordsValid()
                ? 'Complete Keywords first'
                : !isLocationValid()
                  ? 'Complete Location first'
                  : ''
          }
          placement='top'
        >
          <span>
            <Tab label='Amount' disabled={getTabDisabledState(3)} />
          </span>
        </Tooltip>
      </Tabs>

      <form>
        {tabIndex === 0 && (
          <EditBasicDetail
            handleNext={handleNextClick}
            data={formData.basicDetails}
            onChange={handleChange('basicDetails')}
            besicFormData={handleBasicDetails}
            getKeyKeyword={getKeyKeyword}
          />
        )}
        {tabIndex === 1 && (
          <EditKeywordManager
            handlePreviousClick={handlePreviousClick}
            handleNext={handleNextClick}
            data={formData.keywords} // Pass the keywords from location
            onChange={handleChange('location')} // This might not be needed if handleKeyword is precise
            businessKeyword={businessKeyword}
            handleKeyword={handleKeyword}
          />
        )}

        {tabIndex === 2 && (
          <EditLocationSelection
            handleNextClick={handleNextClick}
            handlePreviousClick={handlePreviousClick}
            data={FixedPosation} // Pass the separate location state
            keywords={formData?.keywords} // Pass the keywords from location
            GetLocution={GetLocution}
            onChange={handleChange('location')} // This handles general location fields
          />
        )}

        {tabIndex === 3 && (
          <EditFixedListingInvoice
            handleNext={handleNextClick}
            handlePreviousClick={handlePreviousClick}
            formData={formData} // Pass entire formData if needed by invoice
            getPrice={getPrice}
            data={formData.amount}
            onChange={handleChange('amount')}
          />
        )}

        <Box className="mt-6 flex gap-2 justify-between">

          {tabIndex === 3 && (
            <Button variant="outlined" onClick={handlePreviousClick}>
              Previous
            </Button>
          )}
          <Tooltip
            title={
              tabIndex === 0 && !isBasicDetailsValid() ? "Complete Basic Details" :
                tabIndex === 1 && !isKeywordsValid() ? "Complete Keywords" :
                  tabIndex === 2 && !isLocationValid() ? "Complete Location" :
                    tabIndex === 3 && !isAmountValid() ? "Complete Amount" : ""
            }
            placement="top"
          >
            <span>
              {tabIndex === 3 && (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleNextClick}
                >
                  Submit
                </Button>
              )}
            </span>
          </Tooltip>
        </Box>
      </form>
    </Card>
  )
}
