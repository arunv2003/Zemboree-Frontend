import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid2';

import {
    Button,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Paper,
    TextField,
    CardHeader,
    TablePagination,
    Divider
} from '@mui/material';
import CustomTextField from '@/@core/components/mui/TextField';

import CountryService from '@/services/location/country.services';
import stateService from '@/services/location/state.services';
import CityService from '@/services/location/city.service';
import areaService from '@/services/customers/countryService';

const KeywordPricingForms = () => {
    const [selectedCountry, setSelectedCountry] = useState('');
    const [selectedState, setSelectedState] = useState('');
    const [city, setCity] = useState('');
    const [globalFilter, setGlobalFilter] = useState('');
    const [errors, setErrors] = useState({});

    const [areaOpen, setAreaOpen] = useState(false)

    const [countryList, setCountryList] = useState([]);
    const [statesList, setStatesList] = useState([]);
    const [CityList, setStatesCityList] = useState([]);
    const [AreaList, setAreatList] = useState([])



    const [pricingData, setPricingData] = useState([]);


    useEffect(() => {
        // Example: simulate area data
        setAreatList([
            { name: 'Noida' },
            { name: 'Delhi' },
            { name: 'Mumbai' }
        ]);
    }, []);

    useEffect(() => {
        if (AreaList.length > 0) {
          const generatedPricingData = AreaList.map((area) => ({
            area: area.name,
            listingPrice: '10.00',
            positionPrices: ['100', '100', '100', '100', '100']
          }));
    
          setPricingData([
            ...generatedPricingData,
          ]);
        }
      }, [AreaList]);


    // const [pricingData, setPricingData] = useState([
    //     { area: 'Software Development Company in Noida', listingPrice: '10.00', positionPrices: ['100', '100', '100', '100', '100'] },
    //     { area: 'Web Development Company in Noida', listingPrice: '20.00', positionPrices: ['120', '120', '120', '120', '120'] },
    //     { area: 'Mobile App Development', listingPrice: '30.00', positionPrices: ['150', '150', '150', '150', '150'] },
    //     { area: 'E-commerce Development', listingPrice: '40.00', positionPrices: ['200', '200', '200', '200', '200'] },
    //     { area: 'E-commerce Development', listingPrice: '40.00', positionPrices: ['200', '200', '200', '200', '200'] },
    //     { area: 'E-commerce Development', listingPrice: '40.00', positionPrices: ['200', '200', '200', '200', '200'] },
    //     { area: 'E-commerce Development', listingPrice: '40.00', positionPrices: ['200', '200', '200', '200', '200'] },
    //     { area: 'E-commerce Development', listingPrice: '40.00', positionPrices: ['200', '200', '200', '200', '200'] },
    // ]);

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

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

    const fetchCountries = async () => {
        const response = await CountryService.getCountries();
        setCountryList(response.data || []);
    };

    const fetchStates = async (countryId) => {
        const response = await stateService.getStateById(countryId);
        setStatesList(response.data || []);
    };

    const fetchCity = async (stateId) => {
        const response = await CityService.getCityById(stateId)
        console.log(response)
        setStatesCityList(response.data)
    }
    const fetchArea = async (cityId) => {
        const response = await areaService.getArea(cityId)
        setAreatList(response.data)
    }



    useEffect(() => {
        fetchCountries();
    }, []);

    const handleShow = () => {
        const newErrors = {};

        if (!selectedState) newErrors.state = 'State is required';
        if (!selectedCountry) newErrors.country = 'Country is required';
        if (!city) newErrors.city = 'City is required';
        setErrors(newErrors); // This will set all validation errors

        // Only proceed if there are no errors
        if (Object.keys(newErrors).length <= 0) {

            setAreaOpen(true); // Open modal only if validation passes

            const formData = pricingData.map(row => ({
                area: row.area,
                listingPrice: row.listingPrice,
                positionPrices: row.positionPrices,
            }));

            console.log('Form Data:', formData);
        } else {
            console.log('Validation failed');
        }
    };


    const handleSave = () => {
        const formData = pricingData.map(row => ({
            area: row.area,
            listingPrice: row.listingPrice,
            positionPrices: row.positionPrices
        }));
        console.log('Saving Data:', formData);
    };

    return (
        <Grid container spacing={7} sx={{ maxWidth: '1200px' }}>
            <Grid size={{ xs: 12 }}>
                <CardHeader title='Add Price on keyword' />
            </Grid>

            <Grid size={{ xs: 12 }} className='flex items-start'>
                <Typography>
                    <strong>Keyword Name :</strong>{' '}
                    <span style={{ color: 'orange' }}>Software Development Company in Noida</span>
                </Typography>
            </Grid>

            <Grid size={{ xs: 3 }}>
                <CustomTextField
                    select
                    fullWidth
                    label="Country"
                    value={selectedCountry}
                    onChange={e => {
                        const countryId = e.target.value;
                        setSelectedCountry(countryId);
                        fetchStates(countryId);
                    }}
                    error={!!errors.country}
                    helperText={errors.country}
                >
                    <MenuItem value="" disabled>Select Country</MenuItem>
                    {countryList.map(country => (
                        <MenuItem key={country._id} value={country._id}>
                            {country.name}
                        </MenuItem>
                    ))}
                </CustomTextField>
            </Grid>

            <Grid size={{ xs: 3 }}>
                <CustomTextField
                    select
                    fullWidth
                    label='State'
                    value={selectedState}
                    onChange={e => {
                        const StateId = e.target.value
                        setSelectedState(StateId)
                        fetchCity(StateId)
                    }}
                    error={!!errors.state}
                    helperText={errors.state}
                >
                    <MenuItem value='' disabled>Select State</MenuItem>
                    {statesList.map(state => (
                        <MenuItem key={state._id} value={state._id}>
                            {state.name}
                        </MenuItem>
                    ))}
                </CustomTextField>
            </Grid>

            <Grid size={{ xs: 3 }}>
                <CustomTextField
                    select
                    fullWidth
                    label='City'
                    value={city}
                    onChange={e => {
                        const CityId = e.target.value
                        fetchArea(CityId)
                        setCity(CityId)
                    }}
                    error={!!errors.city}
                    helperText={errors.city}
                >
                    <MenuItem value='' disabled>Select City</MenuItem>
                    {
                        Array.isArray(CityList) && CityList.map((citys) => (
                            <MenuItem key={citys._id} value={citys._id}>{citys.name}</MenuItem>
                        ))
                    }
                </CustomTextField>
            </Grid>

            <Grid size={{ xs: 3 }} className='mt-4'>
                <Button variant="contained" color="primary" fullWidth onClick={handleShow}>
                    Show
                </Button>
            </Grid>
            <Grid size={{ xs: 12 }}>
                <Divider />
            </Grid>

            {areaOpen && <Grid item xs={12} className='mt-2 border flex p-4 flex-col gap-4 rounded-md'>

                <Grid size={{ xs: 4 }}>
                    <TextField
                        value={globalFilter}
                        onChange={handleSearch}
                        placeholder='Search keyword'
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
                                {[1, 2, 3, 4, 5].map(pos => (
                                    <TableCell key={pos}>{`${pos} Position Price (per day)`}</TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {filteredData
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((row, idx) => (
                                    <TableRow key={idx}>
                                        <TableCell className='w-60'>{row.area}</TableCell>
                                        <TableCell>
                                            <TextField
                                                size="small"
                                                fullWidth
                                                value={row.listingPrice}
                                                onChange={e => handleInputChange(idx, 'listingPrice', e.target.value)}
                                            />
                                        </TableCell>
                                        {row.positionPrices.map((price, i) => (
                                            <TableCell key={i}>
                                                <TextField
                                                    size="small"
                                                    fullWidth
                                                    value={price}
                                                    onChange={e => handlePositionPriceChange(idx, i, e.target.value)}
                                                />
                                            </TableCell>
                                        ))}
                                    </TableRow>
                                ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                <Grid size={{ xs: 12 }}>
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
            </Grid>}

        </Grid>
    );
};

export default KeywordPricingForms;
