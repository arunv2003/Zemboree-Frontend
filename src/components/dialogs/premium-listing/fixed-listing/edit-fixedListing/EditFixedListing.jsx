'use client';

import { useEffect, useState } from 'react';
import { Tabs, Tab, Box, Button, Card, Tooltip } from '@mui/material';
import { toast } from 'react-toastify';
import FixedListings from "@/services/premium-listing/fixedListing.service"
import { set } from 'date-fns';
import EditBasicDetail from './EditFixedBasicDetail';
import EditKeywordManager from './EditFixedKeyword';
import EditLocationSelection from './EditFixedLocation';
import EditFixedListingInvoice from './EditFixedAmount';

export default function EditFixedMultiTabForm({ setModalOpen, getFixedListing, FixedPosation }) {

  console.log(FixedPosation,'FixedPosationFixedPosation');
  


  const [tabIndex, setTabIndex] = useState(0);
  const [businessKeyword, setBusinessKeyword] = useState();
  // Form state for all tabs with proper initialization
  const [formData, setFormData] = useState({
    basicDetails: {
      vendorId: '', validity: '', publishDate: "", perDayPrice: "", FixedListing: ""
    },
    status: "PENDING",
    keywords: { keywords: [] }, // Properly initialized
    location: { displayLocation: '', selectedAreas: [], selectedCities: [], selectedCity: '', selectedState: '' },
    amount: { TAX18: '', Subtotal: '', RoundOFF: '', EstimateTotal: '' },
  });

  const [location, setLocation] = useState({
    displayLocation: '',
    selectedAreas: [],
    selectedCities: [],
    selectedCity: '',
    selectedState: ''
  });

  useEffect(() => {
    if (FixedPosation?.basicDetails) {
      setFormData((prev) => ({
        ...prev,
        basicDetails: {
          ...prev.basicDetails,
          FixedListing: FixedPosation?.basicDetails?.FixedListing || '',
          vendorId: FixedPosation?.basicDetails?.vendorId || '',
          validity: FixedPosation?.basicDetails?.validity || '',
          publishDate: FixedPosation?.basicDetails?.publishDate || '',
          perDayPrice: FixedPosation?.basicDetails?.perDayPrice || ''
        },
      }));
    }
    if (FixedPosation?.keywords) {
      setFormData(prev => ({
        ...prev,
        keywords: FixedPosation.keywords.map(element => element)
      }));
    }
    if (FixedPosation?.amount) {
      setFormData((prev) => ({
        ...prev,
        amount: {
          ...prev.amount,
          TAX18: FixedPosation?.amount?.TAX18 || '',
          Subtotal: FixedPosation?.amount?.Subtotal || '',
          RoundOFF: FixedPosation?.amount?.RoundOFF || '',
          EstimateTotal: FixedPosation?.amount?.EstimateTotal || ''
        },
      }))
    }
  }, [FixedPosation]);



  

  // Handler for basic details
  const handleBasicDetails = (basicDetailsData) => {
    setFormData((prev) => ({
      ...prev,
      basicDetails: {
        ...prev.basicDetails,
        ...basicDetailsData,
      },
    }));
  };

  // Safe handler for keywords
  const handleKeyword = async (keywords) => {
    const keywordNames = keywords.map((element) => element?.name);

    setFormData((prev) => ({
      ...prev,
      keywords: keywordNames, // Storing an array of names
    }));
  };


  const GetLocution = async (LocutionData) => {
    setFormData((prev) => ({
      ...prev,
      location: LocutionData
    }))

  }


  const getKeyKeyword = (keywords) => {
    setBusinessKeyword(keywords)
  };


  // Robust validation functions
  const isBasicDetailsValid = () => {
    const { vendorId, validity, perDayPrice } = formData.basicDetails || {};
    return vendorId && validity && perDayPrice;
  };


  const getPrice = (priceDetail) => {
    setFormData((prev) => ({
      ...prev,
      amount: priceDetail
    }))
  }



  const isKeywordsValid = () => {
    const keywords = formData.keywords;
    return Array.isArray(keywords) && keywords.length > 0;
  };

  const isLocationValid = () => {
    const { displayLocation, selectedAreas, selectedCities, selectedCity } = formData.location || {};
    return displayLocation;
  };

  const isAmountValid = () => {
    const { TAX18, Subtotal, RoundOFF, EstimateTotal } = formData.amount || {};
    return TAX18 && Subtotal && RoundOFF && EstimateTotal;
  };

  // Tab disable logic with proper checks
  const getTabDisabledState = (tabNumber) => {
    switch (tabNumber) {
      case 1: return !isBasicDetailsValid();
      case 2: return !isBasicDetailsValid() || !isKeywordsValid();
      case 3: return !isBasicDetailsValid() || !isKeywordsValid() || !isLocationValid();
      default: return false;
    }


  };

  // Safe tab change handler
  const handleTabChange = (event, newValue) => {
    if (getTabDisabledState(newValue)) {
      return;
    }
    setTabIndex(newValue);
  };

  // Generic change handler
  const handleChange = (section, field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: event.target.value,
      },
    }));
  };

  // Next button handler with validation
  const handleNextClick = async (e) => {
    let currentTabValid = false;
    switch (tabIndex) {
      case 0: currentTabValid = isBasicDetailsValid(); break;
      case 1: currentTabValid = isKeywordsValid(); break;
      case 2: currentTabValid = isLocationValid(); break;
      case 3: currentTabValid = isAmountValid(); break;
      default: currentTabValid = false;
    }
    if (tabIndex < 3) {
      setTabIndex(tabIndex + 1);
    } else {
      const id=FixedPosation?._id
      const result = await FixedListings.updateFixedListing(id,formData)
      setModalOpen(false)
      toast.success(result?.message)
      getFixedListing()
    }
  };

  useEffect(() => {
    if (FixedPosation?.location) {
      setLocation({
        displayLocation: FixedPosation?.location?.displayLocation || '',
        selectedAreas: FixedPosation?.location?.selectedAreas || [],
        selectedCities: FixedPosation?.location?.selectedCities || [],
        selectedCity: FixedPosation?.location?.selectedCity || '',
        selectedState: FixedPosation?.location?.selectedState || ''
      });
    }

  }, [FixedPosation?.location]);


  return (
    <Card className="shadow-none p-4">
      <Tabs
        value={tabIndex}
        onChange={handleTabChange}
        textColor="primary"
        indicatorColor="primary"
        className="mb-6"
      >
        <Tab label="Basic Details" />
        <Tooltip
          title={!isBasicDetailsValid() ? "Complete Basic Details first" : ""}
          placement="top"
        >
          <span>
            <Tab
              label="Keywords"
              disabled={getTabDisabledState(1)}
            />
          </span>
        </Tooltip>
        <Tooltip
          title={
            !isBasicDetailsValid() ? "Complete Basic Details first" :
              !isKeywordsValid() ? "Complete Keywords first" : ""
          }
          placement="top"
        >
          <span>
            <Tab
              label="Location"
              disabled={getTabDisabledState(2)}
            />
          </span>
        </Tooltip>
        <Tooltip
          title={
            !isBasicDetailsValid() ? "Complete Basic Details first" :
              !isKeywordsValid() ? "Complete Keywords first" :
                !isLocationValid() ? "Complete Location first" : ""
          }
          placement="top"
        >
          <span>
            <Tab
              label="Amount"
              disabled={getTabDisabledState(3)}
            />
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
            handleNext={handleNextClick}
            data={formData}
            onChange={handleChange('keywords')}
            businessKeyword={businessKeyword}
            handleKeyword={handleKeyword}
          />
        )}

        {tabIndex === 2 && (
          <EditLocationSelection
            handleNext={handleNextClick}
            data={location}
            GetLocution={GetLocution}
            onChange={handleChange('location')}
          />
        )}

        {tabIndex === 3 && (
          <EditFixedListingInvoice
            handleNext={handleNextClick}
            formData={formData}
            getPrice={getPrice}
            data={formData.amount}
            onChange={handleChange('amount')}
          />
        )}

        <Box className="mt-6 flex gap-2">
          {/* {tabIndex > 0 && (
            <Button variant="outlined" onClick={handlePreviousClick}>
              Previous
            </Button>
          )} */}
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
              {tabIndex === 3 && <Button
                variant="contained"
                color="primary"
                onClick={handleNextClick}
                disabled={
                  (tabIndex === 0 && !isBasicDetailsValid()) ||
                  (tabIndex === 1 && !isKeywordsValid()) ||
                  (tabIndex === 2 && !isLocationValid()) ||
                  (tabIndex === 3 && !isAmountValid())
                }
              >
                {tabIndex === 3 ? 'Submit' : 'Next'}
              </Button>}
            </span>
          </Tooltip>
        </Box>
      </form>
    </Card>
  );
}
