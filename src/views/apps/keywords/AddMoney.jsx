'use client'
import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid2';
import {
  Button, MenuItem, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Typography,
  Paper, TextField, CardHeader, TablePagination, Divider
} from '@mui/material';
import CustomTextField from '@/@core/components/mui/TextField';

import CountryService from '@/services/location/country.services';
import stateService from '@/services/location/state.services';
import CityService from '@/services/location/city.service';
import areaService from '@/services/customers/countryService';
import { toast } from 'react-toastify';
import Keyword from "@/services/keywords/createKeywordService"

const positionList = [1, 2, 3, 4, 5];  // 👈 Used globally

const KeywordPricingForms = ({ selectedKeyword, setModalOpen }) => {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [city, setCity] = useState('');
  const [globalFilter, setGlobalFilter] = useState('');
  const [errors, setErrors] = useState({});
  const [areaOpen, setAreaOpen] = useState(false);

  const [countryList, setCountryList] = useState([]);
  const [statesList, setStatesList] = useState([]);
  const [CityList, setStatesCityList] = useState([]);
  const [AreaList, setAreatList] = useState([]);
  const [pricingData, setPricingData] = useState([]);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // ---------------- FETCHERS ----------------
  const fetchCountries = async () => {
    const response = await CountryService.getCountries();
    setCountryList(response.data || []);
    return response.data || [];
  };

  const fetchStates = async (countryId) => {
    const response = await stateService.getStateById(countryId);
    setStatesList(response.data || []);
    return response.data || [];
  };

  const fetchCity = async (stateId) => {
    const response = await CityService.getCityById(stateId);
    setStatesCityList(response.data || []);
    return response.data || [];
  };

  const fetchArea = async (cityId) => {
    const response = await areaService.getArea(cityId);
    setAreatList(response.data || []);
    return response.data || [];
  };

  // ---------------- AUTO FILL FROM KEYWORD ----------------
  useEffect(() => {
    const loadKeywordData = async () => {
      if (!selectedKeyword?.prices?.length) return;

      const firstPrice = selectedKeyword.prices[0];

      // 1. Country → load states
      setSelectedCountry(firstPrice.country);
      await fetchStates(firstPrice.country);

      // 2. State → load cities
      setSelectedState(firstPrice.state);
      await fetchCity(firstPrice.state);

      // 3. City → load areas
      setCity(firstPrice.city);
      const areas = await fetchArea(firstPrice.city);

      // 4. Map backend prices to areas
      const generatedPricingData = areas.map((area) => {
        const match = selectedKeyword.prices.find((p) => p.area === area._id);
        return {
          areaId: area._id,
          area: area.name,
          latitude: area.latitude,
          longitude: area.longitude,
          listingPrice: match?.listingPrice || '00.00',
          positionPrices: match?.positionPrices || positionList.map(() => '00.00'),
        };
      });

      setPricingData(generatedPricingData);
      setAreaOpen(true); // auto-open table
    };

    loadKeywordData();
  }, [selectedKeyword]);

  // ---------------- HANDLERS ----------------
  const handleInputChange = (idx, field, value) => {
    const newData = [...pricingData];
    newData[idx][field] = value;
    setPricingData(newData);
  };

  const handlePositionPriceChange = (idx, posIdx, value) => {
    const newData = [...pricingData];
    newData[idx].positionPrices[posIdx] = value;
    setPricingData(newData);
  };

  const handleSearch = (event) => {
    setGlobalFilter(event.target.value);
  };

  const filteredData = pricingData.filter((row) =>
    row.area.toLowerCase().includes(globalFilter.toLowerCase())
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleShow = async () => {
    const newErrors = {};
    if (!selectedState) newErrors.state = 'State is required';
    if (!selectedCountry) newErrors.country = 'Country is required';
    if (!city) newErrors.city = 'City is required';
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // fetch areas for selected city
      const areas = await fetchArea(city);

      // if no existing pricing, generate default
      if (pricingData.length === 0) {
        const generatedPricingData = areas.map(area => ({
          areaId: area._id,
          area: area.name,
          latitude: area.latitude,
          longitude: area.longitude,
          listingPrice: '00.00',
          positionPrices: positionList.map(() => '00.00'),
        }));
        setPricingData(generatedPricingData);
      }

      setAreaOpen(true);
    } else {
      toast.error('Validation failed');
    }
  };

  const handleSave = async () => {
    const keywordId = selectedKeyword?._id;
    const formData = pricingData.map(row => ({
      country: selectedCountry,
      state: selectedState,
      city: city,
      areaId: row.areaId,
      latitude: row.latitude,
      longitude: row.longitude,
      areaName: row.area,
      positionPrices: row.positionPrices
    }));
  
    const result = await Keyword.updatePrice(keywordId, formData);
    toast.success(result?.message);
    setModalOpen(false);
  };

  // ---------------- INIT ----------------
  useEffect(() => {
    fetchCountries();
  }, []);

  // ---------------- RENDER ----------------
  return (
    <Grid container spacing={7} sx={{ maxWidth: '1200px' }}>
      <Grid size={{ xs: 12, md: 12 }}>
        <CardHeader title='Add Price on keyword' />
      </Grid>

      <Grid size={{ xs: 12, md: 12 }} className='flex items-start'>
        <Typography>
          <strong>Keyword Name :</strong>{' '}
          <span style={{ color: 'orange' }}>{selectedKeyword?.name}</span>
        </Typography>
      </Grid>

      {/* Country */}
      <Grid size={{ xs: 12, md: 3 }}>
        <CustomTextField
          select
          fullWidth
          label="Country"
          value={selectedCountry}
          onChange={(e) => {
            const countryId = e.target.value;
            setSelectedCountry(countryId);
            fetchStates(countryId);
          }}
          error={!!errors.country}
          helperText={errors.country}
          SelectProps={{
            displayEmpty: true,
            renderValue: (selected) => {
              if (!selected) return <span style={{ color: '#aaa' }}>Select Country</span>;
              const selectedItem = countryList.find(item => item._id === selected);
              return selectedItem ? selectedItem.name : '';
            }
          }}
        >
          <MenuItem value="" disabled>Select Country</MenuItem>
          {countryList.map((country) => (
            <MenuItem key={country._id} value={country._id}>
              {country.name}
            </MenuItem>
          ))}
        </CustomTextField>
      </Grid>

      {/* State */}
      <Grid size={{ xs: 12, md: 3 }}>
        <CustomTextField
          select
          fullWidth
          label='State'
          value={selectedState}
          onChange={e => {
            const StateId = e.target.value;
            setSelectedState(StateId);
            fetchCity(StateId);
          }}
          error={!!errors.state}
          helperText={errors.state}
          SelectProps={{
            displayEmpty: true,
            renderValue: (selected) => {
              if (!selected) return <span style={{ color: '#aaa' }}>Select State</span>;
              const selectedItem = statesList.find(item => item._id === selected);
              return selectedItem ? selectedItem.name : '';
            }
          }}
        >
          <MenuItem value='' disabled>Select State</MenuItem>
          {statesList.map(state => (
            <MenuItem key={state._id} value={state._id}>
              {state.name}
            </MenuItem>
          ))}
        </CustomTextField>
      </Grid>

      {/* City */}
      <Grid size={{ xs: 12, md: 3 }}>
        <CustomTextField
          select
          fullWidth
          label='City'
          value={city}
          onChange={e => {
            const CityId = e.target.value;
            setCity(CityId);
            fetchArea(CityId);
          }}
          error={!!errors.city}
          helperText={errors.city}
          SelectProps={{
            displayEmpty: true,
            renderValue: (selected) => {
              if (!selected) return <span style={{ color: '#aaa' }}>Select City</span>;
              const selectedItem = CityList.find(item => item._id === selected);
              return selectedItem ? selectedItem.name : '';
            }
          }}
        >
          <MenuItem value='' disabled>Select City</MenuItem>
          {CityList.map(city => (
            <MenuItem key={city._id} value={city._id}>{city.name}</MenuItem>
          ))}
        </CustomTextField>
      </Grid>

      {/* Show Button */}
      <Grid size={{ xs: 12, md: 3 }} className='mt-4'>
        <Button variant="contained" color="primary" fullWidth onClick={handleShow}>
          Show
        </Button>
      </Grid>

      <Grid xs={12}><Divider /></Grid>

      {areaOpen && (
        <Grid item xs={12} className='mt-2 border flex p-4 flex-col gap-4 rounded-md'>
          <Grid xs={4}>
            <TextField
              value={globalFilter}
              onChange={handleSearch}
              placeholder='Search area'
              size='small'
              fullWidth
            />
          </Grid>

          <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Area Name</TableCell>
                  <TableCell>Listing Price (per day)</TableCell>
                  {positionList.map(pos => (
                    <TableCell key={pos}>{`${pos} Position Price (per day)`}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{row.area}</TableCell>
                      <TableCell>
                        <TextField
                          size="small"
                          fullWidth
                          value={row.listingPrice}
                          onChange={e => handleInputChange(idx, 'listingPrice', e.target.value)}
                        />
                      </TableCell>
                      {positionList.map((_, posIdx) => (
                        <TableCell key={posIdx}>
                          <TextField
                            size="small"
                            fullWidth
                            value={row.positionPrices[posIdx]}
                            onChange={e => handlePositionPriceChange(idx, posIdx, e.target.value)}
                          />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Grid xs={12}>
            <Button onClick={handleSave} variant="contained" color="primary" size="large">
              SAVE
            </Button>
          </Grid>

          <TablePagination
            rowsPerPageOptions={[5, 10, 15]}
            component="div"
            count={filteredData.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Grid>
      )}
    </Grid>
  );
};

export default KeywordPricingForms;
