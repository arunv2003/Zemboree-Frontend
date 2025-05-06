"use client";

import { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid2';
import { TextField, Paper, Typography, CardHeader, Button, Card } from '@mui/material';

import KeywordTable from '@/components/keyword/reportTable/KeywordTable';
import StateTable from '@/components/keyword/reportTable/StateTable';
import CityTable from '@/components/keyword/reportTable/CityTable';
import AreaTables from '@/components/keyword/reportTable/AreaTables';
import SingleStateTable from '@/components/keyword/singletable/SingleStateTable';
import SingleCityTable from '@/components/keyword/singletable/SingleCity';
import SingleAreaTable from '@/components/keyword/singletable/SingleArea';
import { useParams } from 'next/navigation';

// import service

import KeywordService from '@/services/keywords/createKeywordService'

export default function SingleKrywordHits() {

    const params=useParams()
    const id=(params?.id)



    const [startMonth, setStartMonth] = useState('');
    const [endMonth, setEndMonth] = useState('');
    const [startStateMonth, setStartStateMonth] = useState('');
    const [endStateMonth, setEndStateMonth] = useState('');
    const [startCityMonth, setStartCityMonth] = useState('');
    const [endCityMonth, setEndCityMonth] = useState('');
    const [startAreaMonth, setStartAreaMonth] = useState('');
    const [endAreaMonth, setEndAreaMonth] = useState('');

    const [showKeywordTable, setShowKeywordTable] = useState(false);
    const [showStateSection, setShowStateSection] = useState(false);
    const [showStateTable, setShowStateTable] = useState(false);
    const [showCitySection, setShowCitySection] = useState(false);
    const [showCityTable, setShowCityTable] = useState(false);
    const [showAreaSection, setShowAreaSection] = useState(false);
    const [showAreaTable, setShowAreaTable] = useState(false);


    const [errors, setErrors] = useState({ startMonth: '', endMonth: '' });


    const keywordDataState = [
        { state: 'Uttar Pradesh', hits: 255 },
        { state: 'Bihar', hits: 2555 },
        { state: 'Delhi', hits: 2555 },
        { state: 'Delhi', hits: 2555 },
        { state: 'Delhi', hits: 2555 },
        { state: 'Delhi', hits: 2555 },
    ];

    const keywordDataCity = [
        { city: 'Noida', hits: 123 },
        { city: 'Lucknow', hits: 456 },
        { city: 'Kanpur', hits: 789 },
    ];

    const keywordDataArea = [
        { area: 'Sector 15', hits: 150 },
        { area: 'Sector 18', hits: 300 },
        { area: 'Sector 21', hits: 500 },
    ];

  const [singleKeywordData,setSingleKeywordData]=useState()

    const getKeywordById=async()=>{
        const result =await KeywordService.getSingleKeyword(id)
        console.log(result)
        setSingleKeywordData(result.data)
    }
    useEffect(()=>{
        getKeywordById()
    },[])




    const handleSearch = () => {
        const newErrors = { startMonth: '', endMonth: '' };

        if (!startMonth) newErrors.startMonth = 'Start month is required';
        if (!endMonth) newErrors.endMonth = 'End month is required';

        if (startMonth && endMonth && new Date(startMonth) > new Date(endMonth)) {
            newErrors.endMonth = 'End month cannot be before start month';
        }

        setErrors(newErrors);

        if (!newErrors.startMonth && !newErrors.endMonth) {
            console.log('Keyword Search clicked', { startMonth, endMonth });
            setShowKeywordTable(true);
        }
    };

    const handleStateSearch = () => {
        const newErrors = { startMonth: '', endMonth: '' };

        if (!startStateMonth) newErrors.startMonth = 'Start month is required';
        if (!endStateMonth) newErrors.endMonth = 'End month is required';

        if (startStateMonth && endStateMonth && new Date(startStateMonth) > new Date(endStateMonth)) {
            newErrors.endMonth = 'End month cannot be before start month';
        }

        setErrors(newErrors);

        if (!newErrors.startMonth && !newErrors.endMonth) {
            console.log('State Search clicked', { startStateMonth, endStateMonth });
            setShowStateTable(true);
        }
    };

    const handleCitySearch = () => {
        const newErrors = { startMonth: '', endMonth: '' };

        if (!startCityMonth) newErrors.startMonth = 'Start month is required';
        if (!endCityMonth) newErrors.endMonth = 'End month is required';

        if (startCityMonth && endCityMonth && new Date(startCityMonth) > new Date(endCityMonth)) {
            newErrors.endMonth = 'End month cannot be before start month';
        }

        setErrors(newErrors);

        if (!newErrors.startMonth && !newErrors.endMonth) {
            console.log('City Search clicked', { startCityMonth, endCityMonth });
            setShowCityTable(true);
        }
    };

    const handleAreaSearch = () => {
        const newErrors = { startMonth: '', endMonth: '' };

        if (!startAreaMonth) newErrors.startMonth = 'Start month is required';
        if (!endAreaMonth) newErrors.endMonth = 'End month is required';

        if (startAreaMonth && endAreaMonth && new Date(startAreaMonth) > new Date(endAreaMonth)) {
            newErrors.endMonth = 'End month cannot be before start month';
        }

        setErrors(newErrors);

        if (!newErrors.startMonth && !newErrors.endMonth) {
            console.log('Area Search clicked', { startAreaMonth, endAreaMonth });
            setShowAreaTable(true);
        }
    };

    const citytrueFalse = () => {
        setShowCitySection(true);
        setShowCityTable(false);
        setShowAreaSection(false);
        setShowAreaTable(false);
    }

    const AreaTrueFalse = () => {
        setShowAreaSection(true);
        setShowAreaTable(false);
    }

    return (
        <Grid container spacing={2} className=" w-full ">
            {/* State Section */}
            <Card container spacing={2} className=" w-full shadow-none text-start  px-4 rounded-md">
                <Grid size={{ xs: 12 }} className='text-start'>
                    <CardHeader
                        title={
                            <p>
                                Keywords Name: <span className='text-red-400 px-3'>{singleKeywordData?.name}</span>
                            </p>
                        }
                    />   </Grid>

                {/* State Filters */}
                <Grid size={{ xs: 12 }}>
                    <Grid container spacing={2} className="mb-6 ">
                        <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="body2" className="mb-1 font-medium">
                                Start Month *
                            </Typography>
                            <TextField
                                type="month"
                                size="small"
                                fullWidth
                                value={startStateMonth}
                                onChange={(e) => setStartStateMonth(e.target.value)}
                                error={!!errors.startMonth}
                                helperText={errors.startMonth}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6} md={3}>
                            <Typography variant="body2" className="mb-1 font-medium">
                                End Month *
                            </Typography>
                            <TextField
                                type="month"
                                size="small"
                                fullWidth
                                value={endStateMonth}
                                onChange={(e) => setEndStateMonth(e.target.value)}
                                error={!!errors.endMonth}
                                helperText={errors.endMonth}
                            />
                        </Grid>

                        <Grid item xs={12} sm={6} md={2} className="flex items-end ">
                            <Button
                                variant="contained"
                                color="primary"
                                fullWidth
                                size="medium"
                                onClick={handleStateSearch}
                            >
                                Search
                            </Button>
                        </Grid>
                    </Grid>
                </Grid>

                {/* State Table */}
                {showStateTable && (
                    <SingleStateTable keywordDataState={keywordDataState} onSuccess={citytrueFalse} />
                )}
            </Card>

            {/* City Section */}
            {showCitySection && (
                <Card container spacing={2} className="py-8 w-full shadow-md  text-start p-4 shadow-none rounded-md">
                    <Grid size={{ xs: 12 }}>
                        <CardHeader title="State Name: " />
                    </Grid>

                    {/* City Filters */}
                    <card size={{ xs: 12 }}>
                        <Grid container spacing={2} className="mb-6">
                            <Grid item xs={12} sm={6} md={3}>
                                <Typography variant="body2" className="mb-1 font-medium">
                                    Start Month *
                                </Typography>
                                <TextField
                                    type="month"
                                    size="small"
                                    fullWidth
                                    value={startCityMonth}
                                    onChange={(e) => setStartCityMonth(e.target.value)}
                                    error={!!errors.startMonth}
                                    helperText={errors.startMonth}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <Typography variant="body2" className="mb-1 font-medium">
                                    End Month *
                                </Typography>
                                <TextField
                                    type="month"
                                    size="small"
                                    fullWidth
                                    value={endCityMonth}
                                    onChange={(e) => setEndCityMonth(e.target.value)}
                                    error={!!errors.endMonth}
                                    helperText={errors.endMonth}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={2} className="flex items-end">
                                <Button
                                    variant="contained"
                                    color="primary"
                                    fullWidth
                                    size="medium"
                                    onClick={handleCitySearch}
                                >
                                    Search
                                </Button>
                            </Grid>
                        </Grid>
                    </card>

                    {/* City Table */}
                    {showCityTable && (
                        <SingleCityTable keywordDataState={keywordDataCity} onSuccess={AreaTrueFalse} />
                    )}
                </Card>
            )}

            {/* Area Section */}
            {showAreaSection && (
                <Card container spacing={2} className="py-8 w-full w-full text-start shadow-none  p-4 rounded-md">
                    <Grid size={{ xs: 12 }}>
                        <CardHeader title="City Name: " />
                    </Grid>

                    {/* Area Filters */}
                    <Grid size={{ xs: 12 }}>
                        <Grid container spacing={2} className="mb-6">
                            <Grid item xs={12} sm={6} md={3}>
                                <Typography variant="body2" className="mb-1 font-medium">
                                    Start Month *
                                </Typography>
                                <TextField
                                    type="month"
                                    size="small"
                                    fullWidth
                                    value={startAreaMonth}
                                    onChange={(e) => setStartAreaMonth(e.target.value)}
                                    error={!!errors.startMonth}
                                    helperText={errors.startMonth}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={3}>
                                <Typography variant="body2" className="mb-1 font-medium">
                                    End Month *
                                </Typography>
                                <TextField
                                    type="month"
                                    size="small"
                                    fullWidth
                                    value={endAreaMonth}
                                    onChange={(e) => setEndAreaMonth(e.target.value)}
                                    error={!!errors.endMonth}
                                    helperText={errors.endMonth}
                                />
                            </Grid>

                            <Grid item xs={12} sm={6} md={2} className="flex items-end">
                                <Button
                                    variant="contained"
                                    color="primary"
                                    fullWidth
                                    size="medium"
                                    onClick={handleAreaSearch}
                                >
                                    Search
                                </Button>
                            </Grid>
                        </Grid>
                    </Grid>

                    {/* Area Table */}
                    {showAreaTable && (
                        <SingleAreaTable keywordDataState={keywordDataArea} />
                    )}
                </Card>
            )}
        </Grid>
    );
}


