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
  const [price, setPrice] = useState([]);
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
      const result = await GetState.allStateGet(countryId);
      setState(result.data || []);
      setFormData(prev => ({ ...prev, state: '', city: '', areas: [] }));
    } catch (error) {
      console.error('Failed to fetch states:', error);
    }
  };

  const fetchCities = async (stateId) => {
    try {
      const result = await GetCity.getCities(stateId);
      setCities(result.data || []);
      setFormData(prev => ({ ...prev, city: '', areas: [] }));
    } catch (error) {
      console.error('Failed to fetch cities:', error);
    }
  };

  const fetchAreas = async (cityId) => {
    try {
      const result = await GetArea.getAllAreas(cityId);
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
        setDetails(results);
        console.log(results, 'resultttt');

        const keywordData = results.flatMap(res =>
          res?.data?.map(item => ({
            id: item._id,
            name: item.name
          })) || []
        );

        setKeywordDetails(keywordData);
      } catch (error) {
        console.error("Error fetching keyword details", error);
      }
    };

    fetchKeywordDetails();
  }, [keywordState?.keywords]);

  useEffect(() => {
    if (!details?.length) return;
    const allPrices = details.flatMap(item => item?.data?.[0]?.prices || []);
    setPrice(allPrices);
  }, [details]);

  useEffect(() => {
    if (!price?.length) return;

    const areaData = price.map((item) => ({
      area: item?.area?.name || '',
      position1: item?.positionPrices?.[0] || '00:00',
      position2: item?.positionPrices?.[1] || '00:00',
      position3: item?.positionPrices?.[2] || '00:00',
      position4: item?.positionPrices?.[3] || '00:00',
      position5: item?.positionPrices?.[4] || '00:00',
    }));

    const raw = price.map(item => item?.positionPrices || []);
    setInitialAreaData(areaData);
    setRawBudgets(raw);

    // Create area-wise pricing map
    const pricingMap = {};
    areaData.forEach(item => {
      pricingMap[item.area] = {
        position1: item.position1,
        position2: item.position2,
        position3: item.position3,
        position4: item.position4,
        position5: item.position5,
      };
    });
    setCurrentAreaPricing(pricingMap);
  }, [price]);

  useEffect(() => {
    if (keywordDetails.length > 0 && initialAreaData.length > 0) {
      const newKeywordAreaData = {};
      keywordDetails.forEach(keyword => {
        const keyName = keyword?.name;
        if (keyName && !keywordAreaData[keyName]) {
          newKeywordAreaData[keyName] = initialAreaData.map(item => ({
            area: item.area,
            budget: item.position1,
            position: 'position1',
            isSelected: false
          }));
        }
      });

      if (Object.keys(newKeywordAreaData).length > 0) {
        setKeywordAreaData(prev => ({ ...prev, ...newKeywordAreaData }));
      }
    }
  }, [keywordDetails, initialAreaData]);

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
      const areaPricing = currentAreaPricing[selectedArea] || {};

      updatedData[index] = {
        ...updatedData[index],
        position: newPosition,
        budget: areaPricing?.[newPosition] || ''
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
            <Grid size={{ xs: 12, md: 6 }} key={name}>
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
          <Grid size={{ xs: 12, md: 6 }}>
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





          {formData?.areas.length>0&&<Grid size={{ xs: 12, md: 12 }}>
            <CardContent className="p-2">
              <div className="flex flex-col gap-2 w-full">
                {keywordDetails.map((keyword, idx) => {
                  const keyName = keyword?.name;
                  if (!keyName) return null;

                  const isKeyExpanded = expandedKeys[keyName];
                  const currentData = keywordAreaData[keyName] || [];
                  const displayTotal = calculateTotals(keyName);

                  return (
                    <div key={`${keyName}-${idx}`} className="w-full">
                      <div
                        className="flex items-center justify-between w-full gap-2 bg-gray-100 cursor-pointer"
                        onClick={() => toggleKeyExpansion(keyName)}
                      >
                        <div className='flex w-full justify-between p-2 items-center'>
                          <div className='flex gap-5'>
                            <Checkbox
                              checked={currentData.every(item => item.isSelected)}
                              indeterminate={currentData.some(item => item.isSelected) && !currentData.every(item => item.isSelected)}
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
                          <Grid size={{ xs: 12, md: 12 }} className="border text-sm">
                            <div className="flex items-center border-b text-sm font-bold">
                              <div className="w-1/12 p-2"></div>
                              <div className="w-4/12 p-2 text-start">Area</div>
                              <div className="w-4/12 p-2 text-start">Position</div>
                              <div className="w-3/12 p-2 text-start">Budget</div>
                            </div>

                            {currentData.map((row, index) => (
                              <div key={`${row.area}-${index}`} className="flex items-center border-b border-gray-200">
                                <div className="w-1/12 p-2 ">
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
                                    {['position1', 'position2', 'position3', 'position4', 'position5'].map(pos => (
                                      <MenuItem key={pos} value={pos}>
                                        {pos}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </div>
                                <div className="w-3/12 p-2 text-start">₹{row.budget}</div>
                              </div>
                            ))}
                          </Grid>
                        </Grid>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Grid>}

          <Grid size={{ xs: 12, md: 12 }} className="flex justify-between mt-4">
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
