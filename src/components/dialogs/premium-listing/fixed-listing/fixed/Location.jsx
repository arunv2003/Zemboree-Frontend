'use client'

import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  MenuItem,
  Checkbox,
  Select,
  IconButton
} from '@mui/material';
import CustomTextField from '@/@core/components/mui/TextField';
import { Grid } from '@mui/system';
import GetCountry from "@/services/location/country.services"
import GetState from "@/services/location/state.services"
import GetCity from "@/services/location/city.service"
import GetArea from "@/services/location/area.services"
import Keyword from "@/services/premium-listing/fixedPackage.service"

const positionPricing = {
  'Position 1': 300,
  'Position 2': 200,
  'Position 3': 150,
  'Position 4': 120,
  'Position 5': 100,
};

const initialData = [
  { area: 'Indira Nagar', position: 'Position 1' },
  { area: 'Bhootnath', position: 'Position 2' },
  { area: 'Alambag', position: 'Position 2' },
  { area: 'Charbagh', position: 'Position 5' },
];

const LocationSelection = ({
  handleNextClick,
  handlePreviousClick,
  keywords
}) => {
  const [country, setCountry] = useState([]);
  const [state, setState] = useState([]);
  const [allCitys, setcityes] = useState([]);
  const [allArea, setAllArea] = useState([]);
  const [formData, setFormData] = useState({
    country: '',
    state: '',
    city: '',
    area: '',
    keywords: []
  });

  const [keywordState, setKeywordState] = useState({
    keywords: []
  });

  const [expandedKey, setExpandedKey] = useState(null);




  const [selected, setSelected] = useState([]);
  const [data, setData] = useState(
    initialData.map((item) => ({
      ...item,
      budget: positionPricing[item.position],
      isSelected: false
    }))
  );

  const [expanded, setExpanded] = useState(false);
  const label = 'Printing Press';

  const [keyword, setKyeword] = useState([])

  // Calculate totals
  const selectedTotal = data.reduce((sum, item) => item.isSelected ? sum + item.budget : sum, 0);
  const allAreasTotal = data.reduce((sum, item) => sum + item.budget, 0);
  const displayTotal = selected.includes(label) ? allAreasTotal : selectedTotal;

  const handlePositionChange = (index, newPosition) => {
    const updated = [...data];
    updated[index] = {
      ...updated[index],
      position: newPosition,
      budget: positionPricing[newPosition]
    };
    setData(updated);
  };

  const toggleAreaSelection = (area) => {
    const updatedData = data.map(item => {
      if (item.area === area) {
        return { ...item, isSelected: !item.isSelected };
      }
      return item;
    });
    setData(updatedData);

    // If unchecking an area, make sure to uncheck the main checkbox if it was checked
    const isUnselecting = updatedData.find(item => item.area === area).isSelected === false;
    if (isUnselecting && selected.includes(label)) {
      setSelected(prev => prev.filter(item => item !== label));
    }
  };

  const toggleKeywordSelection = () => {
    const isSelectingAll = !selected.includes(label);
    const updatedData = data.map(item => ({
      ...item,
      isSelected: isSelectingAll
    }));
    setData(updatedData);
    setSelected(prev => isSelectingAll ? [...prev, label] : prev.filter(item => item !== label));
  };

  const handleKeywordHeaderClick = () => {
    setExpanded(!expanded);
    if (!expanded) {
      // Only auto-select when expanding
      toggleKeywordSelection();
    }
  };

  useEffect(() => {
    if (keywords) {
      setKeywordState(prev => ({
        ...prev,
        keywords: keywords
      }));
    }
  }, [keywords]);
  const [KeyDetails, setKeywordDetails] = useState([])

  useEffect(() => {
    const fetchKeywordDetails = async () => {
      if (!keywordState?.keywords?.length) return;
      try {
        const results = await Promise.all(
          keywordState.keywords.map((key) => Keyword.getKeyWordDetails(key))
        );
        setKeywordDetails(results);
        console.log(results);
      } catch (error) {
        console.error("Error fetching keyword details", error);
      }
    };

    fetchKeywordDetails();
  }, [keywordState?.keywords]);


  const handleCheckChange = (e) => {
    e.stopPropagation();
    const isChecked = !data.every((item) => item.isSelected);
    const updatedData = data.map((row) => ({
      ...row,
      isSelected: isChecked,
    }));
    setData(updatedData);
    setSelected((prev) =>
      isChecked ? [...prev, label] : prev.filter((item) => item !== label)
    );
  };




  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const result = await GetCountry.getCountries();
        setCountry(result.data);
      } catch (error) {
        console.error('Failed to fetch countries:', error);
      }
    };
    fetchCountries();
  }, []);

  const fetchStates = async (countryId) => {
    try {
      const result = await GetState.allStateGet(countryId);
      setState(result.data);
      setFormData(prev => ({ ...prev, state: '', city: '', area: '' }));
    } catch (error) {
      console.error('Failed to fetch states:', error);
    }
  };

  const fetchCities = async (stateId) => {
    try {
      const result = await GetCity.getCities(stateId);
      setcityes(result.data);
      setFormData(prev => ({ ...prev, city: '', area: '' }));
    } catch (error) {
      console.error('Failed to fetch cities:', error);
    }
  };

  const fetchAreas = async (cityId) => {
    try {
      const result = await GetArea.getAllAreas(cityId);
      setAllArea(result.data);
      setFormData(prev => ({ ...prev, area: '' }));
    } catch (error) {
      console.error('Failed to fetch areas:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'country' && value) {
      fetchStates(value);
    } else if (name === 'state' && value) {
      fetchCities(value);
    } else if (name === 'city' && value) {
      fetchAreas(value);
    }
  };

  // Replace single expanded state with key-based tracking
  const [expandedKeys, setExpandedKeys] = useState({});

  const toggleKeyExpansion = (keyName) => {
    setExpandedKeys(prev => ({
      ...prev,
      [keyName]: !prev[keyName]
    }));
  };

  return (
    <Card className="max-w-4xl mx-auto my-6 shadow-none">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Business Location
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 3 }}>
            <CustomTextField
              select
              fullWidth
              label="Country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              SelectProps={{
                displayEmpty: true,
                renderValue: (selected) => {
                  if (!selected) return <span>Select Country</span>;
                  const selectedItem = country.find(item => item._id === selected);
                  return selectedItem ? selectedItem.name : '';
                },
              }}
            >
              <MenuItem value="" disabled>Select Country</MenuItem>
              {country.map((item) => (
                <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
              ))}
            </CustomTextField>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <CustomTextField
              select
              fullWidth
              label="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              disabled={!formData.country}
              SelectProps={{
                displayEmpty: true,
                renderValue: (selected) => {
                  if (!selected) return <span>Select State</span>;
                  const selectedItem = state.find(item => item._id === selected);
                  return selectedItem ? selectedItem.name : '';
                },
              }}
            >
              <MenuItem value="" disabled>Select State</MenuItem>
              {state.map((item) => (
                <MenuItem key={item._id} value={item._id}>{item.name}</MenuItem>
              ))}
            </CustomTextField>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <CustomTextField
              select
              fullWidth
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              disabled={!formData.state}
              SelectProps={{
                displayEmpty: true,
                renderValue: (selected) => {
                  if (!selected) return <span>Select City</span>;
                  const selectedItem = allCitys.find(item => item._id === selected);
                  return selectedItem ? selectedItem.name : '';
                },
              }}
            >
              <MenuItem value="" disabled>Select City</MenuItem>
              {allCitys.map((city) => (
                <MenuItem key={city._id} value={city._id}>{city.name}</MenuItem>
              ))}
            </CustomTextField>
          </Grid>

          <Grid size={{ xs: 12, md: 3 }}>
            <CustomTextField
              select
              fullWidth
              label="Area"
              name="area"
              value={formData.area}
              onChange={handleChange}
              disabled={!formData.city}
              SelectProps={{
                displayEmpty: true,
                renderValue: (selected) => {
                  if (!selected) return <span>Select Area</span>;
                  const selectedItem = allArea.find(item => item._id === selected);
                  return selectedItem ? selectedItem.name : '';
                },
              }}
            >
              <MenuItem value="" disabled>Select Area</MenuItem>
              {allArea.map((area) => (
                <MenuItem key={area._id} value={area._id}>{area.name}</MenuItem>
              ))}
            </CustomTextField>
          </Grid>

          <Grid size={{ xs: 12, md: 12 }}>
            <CardContent className="p-2">
              <div className="flex items-center gap-2 w-full flex-col">
                {KeyDetails.map((key) => {
                  const keyName = key?.data[0]?.name;
                  const isKeyExpanded = expandedKeys[keyName] || false;

                  return (
                    <div className='w-full' key={keyName}>
                      <div
                        className="flex items-center justify-between w-full gap-2 bg-gray-100  cursor-pointer"
                        onClick={() => toggleKeyExpansion(keyName)}
                      >
                        <div className='flex w-full justify-between p-2 item-center'>
                          <div className='flex gap-5'>
                            <Checkbox
                              checked={data.every((item) => item.isSelected)}
                              indeterminate={
                                data.some((item) => item.isSelected) &&
                                !data.every((item) => item.isSelected)
                              }
                              onChange={(e) => {
                                e.stopPropagation();
                                const isChecked = !data.every((item) => item.isSelected);
                                const updatedData = data.map((row) => ({
                                  ...row,
                                  isSelected: isChecked,
                                }));
                                setData(updatedData);
                                setSelected(prev => isChecked
                                  ? [...prev, label]
                                  : prev.filter(item => item !== label));
                              }}
                              className="p-0"
                            />
                            <Typography variant="h6" className="text-red-600 font-semibold mt-1">
                              {keyName}
                            </Typography>
                          </div>
                          <IconButton
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleKeyExpansion(keyName);
                            }}
                            size="small"
                            className="transform transition-transform duration-200"
                            style={{ transform: isKeyExpanded ? 'rotate(0deg)' : 'rotate(180deg)' }}
                          >
                            ▲
                          </IconButton>
                        </div>
                      </div>

                      {isKeyExpanded && (
                        <Grid container className="mt-2">
                          <Grid size={{ xs: 12, md: 12 }} className="border">
                            <div className="flex items-center border-b">
                              <div className="w-1/12 p-2 text-sm font-bold"></div>
                              <div className="w-4/12 p-2 text-sm font-bold">Area</div>
                              <div className="w-4/12 p-2 text-sm font-bold">Position Available</div>
                              <div className="w-3/12 p-2 text-sm font-bold">Budget</div>
                            </div>

                            {data.map((row, index) => (
                              <div key={index} className="flex items-center border-b border-gray-200">
                                <div className="w-1/12 p-2">
                                  <Checkbox
                                    checked={row.isSelected}
                                    onChange={() => {
                                      toggleAreaSelection(row.area);
                                      const anyAreaSelected = data.some(item => item.isSelected);
                                      if (!anyAreaSelected && selected.includes(label)) {
                                        setSelected(prev => prev.filter(item => item !== label));
                                      }
                                    }}
                                  />
                                </div>
                                <div className="w-4/12 p-2 text-sm">
                                  {row.area}
                                </div>
                                <div className="w-4/12 p-2 text-sm">
                                  <Select
                                    value={row.position}
                                    onChange={(e) => handlePositionChange(index, e.target.value)}
                                    variant="standard"
                                    className="w-full text-sm"
                                    disableUnderline
                                    IconComponent={() => null}
                                  >
                                    {Object.keys(positionPricing).map((pos) => (
                                      <MenuItem key={pos} value={pos} className="text-sm">
                                        ▼ {pos} ▲
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </div>
                                <div className="w-3/12 p-2 text-sm">
                                  ₹{row.budget}
                                </div>
                              </div>
                            ))}
                          </Grid>
                        </Grid>
                      )}
                    </div>
                  )
                })}

                <span className="text-sm">
                  Total Price = ₹{displayTotal}
                </span>
              </div>
            </CardContent>
          </Grid>
          <Grid size={{ xs: 12, md: 12 }} className='flex justify-between mt-4'>
            <Button variant="outlined" onClick={handlePreviousClick}>
              Previous
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleNextClick(formData)}
              disabled={!formData.area}
            >
              Save & Next
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default LocationSelection;
