'use client';

import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  MenuItem,
  Checkbox,
  Select,
  IconButton,
  InputAdornment
} from '@mui/material';
import CustomTextField from '@/@core/components/mui/TextField';
import { Grid } from '@mui/system';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Autocomplete, TextField } from '@mui/material';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

// Services
import GetCountry from "@/services/location/country.services";
import GetState from "@/services/location/state.services";
import GetCity from "@/services/location/city.service";
import GetArea from "@/services/location/area.services";
import Keyword from "@/services/premium-listing/fixedPackage.service";
import { SearchIcon } from 'lucide-react';

const LocationSelection = ({
  handleNextClick,
  handlePreviousClick,
  keywords
}) => {
  const [country, setCountry] = useState([]);
  const [state, setState] = useState([]);
  const [allCities, setCities] = useState([]);
  const [allAreas, setAllAreas] = useState([]);
  const [formData, setFormData] = useState({
    country: '',
    state: '',
    city: '',
    areas: [], // Changed to array for multiple selection
    keywords: []
  });

  const [keywordState, setKeywordState] = useState({ keywords: [] });
  const [keywordDetails, setKeywordDetails] = useState([]);
  const [keywordAreaData, setKeywordAreaData] = useState({});
  const [expandedKeys, setExpandedKeys] = useState({});
  const [selectedKeywords, setSelectedKeywords] = useState([]);
  const [details, setDetails] = useState([]);
  // const [price, setPrice] = useState([]); // This state is no longer needed globally
  const [initialAreaData, setInitialAreaData] = useState([]);
  const [currentAreaPricing, setCurrentAreaPricing] = useState({});
  const [rawBudgets, setRawBudgets] = useState([]);
  const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
  const checkedIcon = <CheckBoxIcon fontSize="small" />;
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const result = await GetCountry.getCountries();
        setCountry(result.data || []);
      } catch (error) {
        console.error('Failed to fetch countries:', error);
      }
    };
    fetchCountries();
  }, []);

  const fetchStates = async (countryId) => {
    try {
      const result = await GetState.getStateById(countryId);
      console.log(result,'state')
      setState(result.data || []);
      setFormData(prev => ({ ...prev, state: '', city: '', areas: [] }));
    } catch (error) {
      console.error('Failed to fetch states:', error);
    }
  };

  const fetchCities = async (stateId) => {
    try {
      const result = await GetCity.getCityById(stateId);
      setCities(result.data || []);
      setFormData(prev => ({ ...prev, city: '', areas: [] }));
    } catch (error) {
      console.error('Failed to fetch cities:', error);
    }
  };

  const fetchAreas = async (cityId) => {
    try {
      const result = await GetArea.getAreaById(cityId);
      setAllAreas(result.data || []);
      setFormData(prev => ({ ...prev, areas: [] }));
    } catch (error) {
      console.error('Failed to fetch areas:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'country') fetchStates(value);
    if (name === 'state') fetchCities(value);
    if (name === 'city') fetchAreas(value);
  };

  const handleAreaChange = (event) => {
    const {
      target: { value },
    } = event;
    setFormData(prev => ({
      ...prev,
      areas: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  useEffect(() => {
    if (keywords?.length) {
      setKeywordState(prev => ({ ...prev, keywords }));
    }
  }, [keywords]);

  useEffect(() => {
    const fetchKeywordDetails = async () => {
      if (!keywordState?.keywords?.length) return;

      try {
        const results = await Promise.all(
          keywordState.keywords.map(key => Keyword.getKeyWordDetails(key))
        );
        setDetails(results); // `details` now holds the raw API response for each keyword
        console.log(results, 'resultttt');

        const keywordData = results.flatMap(res =>
          res?.data?.map(item => ({
            id: item._id,
            name: item.name,
            prices: item.prices || [] // Keep prices directly with the keyword
          })) || []
        );

        setKeywordDetails(keywordData);
      } catch (error) {
        console.error("Error fetching keyword details", error);
      }
    };

    fetchKeywordDetails();
  }, [keywordState?.keywords]);

  console.log(details, 'dedddddddddddddddddddddddd');

  // New useEffect to process keywordDetails and set keywordAreaData
  useEffect(() => {
    if (keywordDetails.length > 0) {
      const newKeywordAreaData = {};
      const newCurrentAreaPricing = {}; // To store area pricing specific to each keyword

      keywordDetails.forEach(keyword => {
        const keyName = keyword?.name;
        if (!keyName) return;

        const keywordSpecificAreas = keyword.prices.map(item => ({
          area: item?.area?.name || '',
          position1: item?.positionPrices?.[0] || 0,
          position2: item?.positionPrices?.[1] || 0,
          position3: item?.positionPrices?.[2] || 0,
          position4: item?.positionPrices?.[3] || 0,
          position5: item?.positionPrices?.[4] || 0,
          // Store all position prices here for easy access
          allPositionPrices: item?.positionPrices || [],
          budget: item?.positionPrices?.[0] || 0, // Default to position1 budget
          position: 'position1', // Default position
          isSelected: false
        }));

        newKeywordAreaData[keyName] = keywordSpecificAreas;

        // Populate newCurrentAreaPricing for each keyword (if needed, otherwise remove)
        keywordSpecificAreas.forEach(item => {
          newCurrentAreaPricing[item.area] = {
            position1: item.position1,
            position2: item.position2,
            position3: item.position3,
            position4: item.position4,
            position5: item.position5,
          };
        });
      });

      setKeywordAreaData(prev => ({ ...prev, ...newKeywordAreaData }));
      setCurrentAreaPricing(prev => ({ ...prev, ...newCurrentAreaPricing })); // Update if you still need a global area pricing map
    }
  }, [keywordDetails]); // Depend on keywordDetails, as it now includes prices

  const renderSelectedValue = (selectedId, dataList, placeholder) => {
    if (!selectedId) return <span>{placeholder}</span>;
    const selectedItem = dataList.find(item => item._id === selectedId);
    return selectedItem ? selectedItem.name : '';
  };

  const toggleKeyExpansion = (keyName) => {
    setExpandedKeys(prev => ({ ...prev, [keyName]: !prev[keyName] }));
  };

  const handlePositionChange = (keyName, index, newPosition) => {
    setKeywordAreaData(prev => {
      const updatedData = [...prev[keyName]];
      const selectedArea = updatedData[index]?.area;

      // Find the specific keyword's price data for the selected area
      const keywordSpecificPriceData = keywordDetails
        .find(kw => kw.name === keyName)?.prices
        .find(p => p.area?.name === selectedArea);

      // Find the position index (e.g., "position1" -> 0)
      const positionIndex = parseInt(newPosition.replace('position', '')) - 1;

      // Get the new budget from the keyword-specific price data
      const newBudget = keywordSpecificPriceData?.positionPrices?.[positionIndex] || 0;

      updatedData[index] = {
        ...updatedData[index],
        position: newPosition,
        budget: newBudget
      };

      return { ...prev, [keyName]: updatedData };
    });
  };

  const toggleAreaSelection = (keyName, area) => {
    setKeywordAreaData(prev => {
      const updatedData = prev[keyName].map(item =>
        item.area === area
          ? { ...item, isSelected: !item.isSelected }
          : item
      );
      return { ...prev, [keyName]: updatedData };
    });
  };

  const handleCheckChange = (keyName) => (e) => {
    e.stopPropagation();
    const currentData = keywordAreaData[keyName] || [];
    const isChecked = !currentData.every(item => item.isSelected);
    const updatedData = currentData.map(item => ({
      ...item,
      isSelected: isChecked
    }));

    setKeywordAreaData(prev => ({ ...prev, [keyName]: updatedData }));
    setSelectedKeywords(prev =>
      isChecked
        ? [...new Set([...prev, keyName])]
        : prev.filter(k => k !== keyName)
    );
  };

  const calculateTotals = (keyName) => {
    const currentData = keywordAreaData[keyName] || [];
    return currentData.reduce(
      (sum, item) => item.isSelected ? sum + parseInt(item.budget || 0, 10) : sum, 0
    );
  };

  {/* State for search term */ }
  const [areaSearchTerm, setAreaSearchTerm] = useState('');

  {/* Filter areas based on search term */ }
  const filteredAreas = allAreas.filter(area =>
    area.name.toLowerCase().includes(areaSearchTerm.toLowerCase())
  );

  useEffect(() => {
    const fetchKeywordDetailsByArea = async () => {
      const data = {
        city: formData?.city,
        area: formData?.areas,
        keywords: keywordState.keywords // Pass the raw keyword names or IDs
      };
      console.log(data, 'data for getKeyWordDetailsByArea');

      try {
        const result = await Keyword.getKeyWordDetailsByArea(data);
        console.log(result, 'keyword details by area result');

        // This is where you'd update your `keywordAreaData` based on the filtered results
        // You'll need to process `result.data` to match your `keywordAreaData` structure
        // and update `isSelected` and `budget` based on the returned data.

        // Example (conceptual):
        // const updatedKeywordAreaData = { ...keywordAreaData };
        // result.data.forEach(item => {
        //   const keywordName = item.keywordName; // Assuming your API returns keywordName
        //   const areaName = item.areaName; // Assuming your API returns areaName
        //   const position = item.position; // Assuming your API returns selected position
        //   const budget = item.budget; // Assuming your API returns budget

        //   if (updatedKeywordAreaData[keywordName]) {
        //     const areaIndex = updatedKeywordAreaData[keywordName].findIndex(a => a.area === areaName);
        //     if (areaIndex !== -1) {
        //       updatedKeywordAreaData[keywordName][areaIndex] = {
        //         ...updatedKeywordAreaData[keywordName][areaIndex],
        //         isSelected: true, // Mark as selected if returned by API
        //         position: position,
        //         budget: budget
        //       };
        //     }
        //   }
        // });
        // setKeywordAreaData(updatedKeywordAreaData);

      } catch (error) {
        console.error('Error fetching keyword details by area:', error);
      }
    };

    if (formData?.areas?.length && keywordState.keywords.length > 0) {
      fetchKeywordDetailsByArea();
    }
  }, [formData.areas, keywordState.keywords]); // Re-run when selected areas or keywords change


  return (
    <Card className="max-w-4xl mx-auto my-6 shadow-none">
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Business Location
        </Typography>
        <Grid container spacing={3}>
          {[
            { label: 'Country', name: 'country', list: country, disabled: false },
            { label: 'State', name: 'state', list: state, disabled: !formData.country },
            { label: 'City', name: 'city', list: allCities, disabled: !formData.state },
          ].map(({ label, name, list, disabled }) => (
            <Grid size={{xs:12,md:6}} key={name}>
              <CustomTextField
                select
                fullWidth
                label={label}
                className="text-start"
                name={name}
                value={formData[name]}
                onChange={handleChange}
                disabled={disabled}
                SelectProps={{
                  displayEmpty: true,
                  renderValue: (selected) =>
                    renderSelectedValue(selected, list, `Select ${label}`),
                }}
              >
                <MenuItem value="" disabled>{`Select ${label}`}</MenuItem>
                {list.map((item) => (
                  <MenuItem key={item._id} value={item._id}>
                    {item.name}
                  </MenuItem>
                ))}
              </CustomTextField>
            </Grid>
          ))}

          {/* Multi-select Area field */}
          <Grid size={{xs:12,md:6}}>
            <Autocomplete
              multiple
              options={filteredAreas}
              disableCloseOnSelect
              disabled={!formData.city}
              getOptionLabel={(option) => option.name}
              size="small"
              value={allAreas.filter(a => formData.areas.includes(a._id))}
              onChange={(event, newValue) => {
                setFormData(prev => ({
                  ...prev,
                  areas: newValue.map(item => item._id)
                }));
              }}
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <Checkbox
                    icon={icon}
                    checkedIcon={checkedIcon}
                    checked={selected}
                    style={{ marginRight: 8 }}
                  />
                  {option.name}
                </li>
              )}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <span key={option._id} {...getTagProps({ index })}>
                    {option.name}
                  </span>
                ))
              }
              renderInput={(params) => (
                <CustomTextField
                  {...params}
                  label="Area"
                  variant="outlined"
                  size="small"
                  placeholder={formData.areas.length === 0 ? 'Select Area' : ''}
                />
              )}
              isOptionEqualToValue={(option, value) => option._id === value._id}
              PaperProps={{
                style: {
                  maxHeight: '200px',
                  overflowY: 'auto',
                  overflowX: 'hidden',
                },
              }}
            />
          </Grid>

          {formData?.areas.length > 0 && <Grid size={{xs:12,md:12}}>
            <CardContent className="p-2">
              <div className="flex flex-col gap-2 w-full">
                {keywordDetails.map((keyword, idx) => {
                  const keyName = keyword?.name;
                  if (!keyName) return null;

                  const isKeyExpanded = expandedKeys[keyName];
                  const currentData = keywordAreaData[keyName] || [];
                  const displayTotal = calculateTotals(keyName);

                  // Filter currentData to only show areas selected in formData.areas
                  const areasToShow = currentData.filter(item =>
                    formData.areas.includes(allAreas.find(a => a.name === item.area)?._id)
                  );

                  // If no selected areas are found for this keyword, don't render it
                  if (areasToShow.length === 0) return null;


                  return (
                    <div key={`${keyName}-${idx}`} className="w-full">
                      <div
                        className="flex items-center justify-between w-full gap-2 bg-gray-100 cursor-pointer"
                        onClick={() => toggleKeyExpansion(keyName)}
                      >
                        <div className='flex w-full justify-between p-2 items-center'>
                          <div className='flex gap-5'>
                            <Checkbox
                              checked={areasToShow.every(item => item.isSelected)}
                              indeterminate={areasToShow.some(item => item.isSelected) && !areasToShow.every(item => item.isSelected)}
                              onChange={handleCheckChange(keyName)}
                              className="p-0"
                            />
                            <Typography variant="h6" className="text-red-600 font-semibold mt-1">
                              {keyName}
                            </Typography>
                          </div>
                          <div className='flex gap-5 items-center'>
                            <span className="text-sm mt-1">
                              Total Price = ₹{displayTotal.toLocaleString()}
                            </span>
                            <IconButton size="small" className={`transition-transform duration-300 ${isKeyExpanded ? 'rotate-180' : ''}`}>
                              <ExpandMoreIcon />
                            </IconButton>
                          </div>
                        </div>
                      </div>

                      {isKeyExpanded && (
                        <Grid container className="mt-2">
                          <Grid size={{xs:12,md:12}} className="border text-sm">
                            <div className="flex items-center border-b text-sm font-bold">
                              <div className="w-1/12 p-2"></div>
                              <div className="w-4/12 p-2 text-start">Area</div>
                              <div className="w-4/12 p-2 text-start">Position</div>
                              <div className="w-3/12 p-2 text-start">Budget</div>
                            </div>

                            {areasToShow.map((row, index) => {
                              // Get the position prices specifically for this keyword and area
                              const positionPricesForArea = keywordDetails
                                .find(kw => kw.name === keyName)?.prices
                                .find(p => p.area?.name === row.area)?.positionPrices || [];

                              return (
                                <div key={`${row.area}-${index}`} className="flex items-center border-b border-gray-200">
                                  <div className="w-1/12 p-2">
                                    <Checkbox
                                      checked={row.isSelected}
                                      onChange={() => toggleAreaSelection(keyName, row.area)}
                                    />
                                  </div>
                                  <div className="w-4/12 p-2 text-start">{row.area}</div>
                                  <div className="w-4/12 p-2 text-start">
                                    <Select
                                      value={row.position}
                                      onChange={(e) => handlePositionChange(keyName, index, e.target.value)}
                                      variant="standard"
                                      className="w-full"
                                      disableUnderline
                                    >
                                      {positionPricesForArea.map((_, idx) => {
                                        const positionName = `position${idx + 1}`;
                                        return (
                                          <MenuItem key={positionName} value={positionName}>
                                            {positionName}
                                          </MenuItem>
                                        );
                                      })}
                                    </Select>
                                  </div>
                                  <div className="w-3/12 p-2 text-start">₹{row.budget}</div>
                                </div>
                              );
                            })}
                          </Grid>
                        </Grid>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Grid>}

          <Grid size={{xs:12,md:12}} className="flex justify-between mt-4">
            <Button variant="outlined" onClick={handlePreviousClick}>
              Previous
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleNextClick({
                ...formData,
                currentAreaPricing,
                keywordAreaData
              })}
              disabled={
                formData.areas.length === 0 || // Check if at least one area is selected
                !Object.values(keywordAreaData).some(arr => arr.some(item => item.isSelected))
              }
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
