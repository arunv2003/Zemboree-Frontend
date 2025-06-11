'use client';

import { useState } from 'react';
import { Tabs, Tab, Box, Button, Card } from '@mui/material';
import BasicDetail from './basic-detail';
import KeywordListing from './Keyword';
import LocationSelection from './Location';
import BannerListingInvoice from './Amount';

export default function MultiTabForm() {
  const [tabIndex, setTabIndex] = useState(0);

  // Form state for all tabs
  const [formData, setFormData] = useState({
    basicDetails: { name: '', description: '' },
    keywords: { keywords: '' },
    location: { city: '', country: '' },
    amount: { price: '', discount: '' },
  });

  const [businessKeyword, setBusinessKeyword] = useState()

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  // Common handler for input change per section
  const handleChange = (section, field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: event.target.value,
      },
    }));
  };

  const handleNextClick = (e) => {
    e.preventDefault();
    if (tabIndex < 3) {
      setTabIndex(tabIndex + 1);
    } else {
      console.log('Submit data:', formData);
      alert('Form submitted! Check console for data.');
    }
  };

  const handlePreviousClick = (e) => {
    e.preventDefault();
    if (tabIndex > 0) {
      setTabIndex(tabIndex - 1);
    }
  };

  const Keyword = async (keywords) => {
    setBusinessKeyword(keywords)

  }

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
        <Tab label="Keywords" />
        <Tab label="Location" />
        <Tab label="Amount" />
      </Tabs>

      <form>
        {tabIndex === 0 && (
          <BasicDetail
            data={formData.basicDetails}
            onChange={handleChange('basicDetails')}
            Keyword={Keyword}
          />
        )}
        {tabIndex === 1 && (
          <KeywordListing
            data={formData.keywords}
            onChange={handleChange('keywords')}
            businessKeyword={businessKeyword}
          />
        )}
        {tabIndex === 2 && (
          <LocationSelection
            data={formData.location}
            onChange={handleChange('location')}
          />
        )}
        {tabIndex === 3 && (
          <BannerListingInvoice
            data={formData.amount}
            onChange={handleChange('amount')}
          />
        )}

        <Box className="mt-6 flex gap-2">
          {tabIndex > 0 && (
            <Button variant="outlined" onClick={handlePreviousClick}>
              Previous
            </Button>
          )}
          <Button
            variant="contained"
            color="primary"
            onClick={handleNextClick}
          >
            {tabIndex === 3 ? 'Save & Finish' : 'Next'}
          </Button>
        </Box>
      </form>
    </Card>
  );
}
