'use client'

import { useEffect, useState } from 'react'
import { Grid, Typography, Card, Button, Autocomplete, IconButton } from '@mui/material'
import FileUploader from './components/FileUploader'
import ImageService from '@/services/imageService'
import CustomTextField from '@/@core/components/mui/TextField'
import CouponRoute from '@/services/utsav/managecoupon/manage'
import { set } from 'date-fns'
import hinduSettingService from '@/services/spritual/hinduSetting'
import MusicPlayerSlider from '../../components/MusicPlayer'
import { useAuth } from '@/contexts/AuthContext'
import JainSettingService from '@/services/spritual/jainSetting'
import BuddhismSettingService from '@/services/spritual/buddhaSetting'
import ChristSettingService from '@/services/spritual/christSetting'

const Setting = () => {
    const { hasPermission } = useAuth()
    const [loading, setLoading] = useState(false)
    const [imageUploading, setImageUploading] = useState(false)
    const [SearchData, setSearchData] = useState([])
    const [uploadingStatus, setUploadingStatus] = useState({});

    const [inputValue, setInputValue] = useState('')

    const defaultImage = { web_image: '', mobile_image: '' }
    const defaultChant = { title: '', audioURL: '', web_image: '', mobile_image: '' }

    const [settings, setSettings] = useState({
        home: { ...defaultImage },
        christ_page: { ...defaultImage },
        chants: {
            tab1: { ...defaultChant },
            tab2: { ...defaultChant },
        },
        featured: {
            temple: { ...defaultImage },
            aarti: { ...defaultImage },
            dharmik_gyaan: { ...defaultImage },
            live_darshan: { ...defaultImage },
            festival: { ...defaultImage },
        },
        ad_slider: [],
        mandir_page: { ...defaultImage },
        aarti_chalisa: { ...defaultImage },
        dharmik_gyaan: { ...defaultImage },
        festival: { ...defaultImage },
    })
    const [businessDetails, setBusinessDetails] = useState([])

    const fetchSettings = async () => {
        try {
            const response = await ChristSettingService.get()
            console.log('Fetched settings:', response);

            if (response) {
                const { _id, updatedAt, updatedBy, createdBy, createdAt, updatedByModel, _v, ...rest } = response.data

                //remove  _id , updatedAt, createdAt from settings
                setSettings(rest)
            }
        } catch (error) {
            console.error('Error fetching settings:', error)
        }
    }

    useEffect(() => {
        fetchSettings()
    }, [])

    const setUploaderLoading = (key, value) => {
        setUploadingStatus(prev => ({ ...prev, [key]: value }));
    };

    const isUploaderLoading = (key) => uploadingStatus[key] || false;


    const handleImageChange = (section, key, type, url) => {
        setSettings(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [key]: {
                    ...prev[section][key],
                    [type]: url,
                },
            },
        }))
    }

    const handleSimpleImageChange = (section, type, url) => {
        setSettings(prev => ({
            ...prev,
            [section]: {
                ...prev[section],
                [type]: url,
            },
        }))
    }

    const handleChantChange = (tab, field, value) => {
        setSettings(prev => ({
            ...prev,
            chants: {
                ...prev.chants,
                [tab]: {
                    ...prev.chants[tab],
                    [field]: value,
                },
            },
        }))
    }

    const renderImageFields = (section, dataKey) =>
        ['web_image', 'mobile_image'].map(type => {
            const fieldKey = dataKey ? `${section}_${dataKey}_${type}` : `${section}_${type}`;
            return (
                <Grid item xs={6} key={fieldKey}>
                    <FileUploader
                        key={fieldKey}
                        label={type === 'web_image' ? 'Web Image' : 'Mobile Image'}
                        initialFile={settings[section][type] || settings[section][dataKey]?.[type]}
                        imageUploading={isUploaderLoading(fieldKey)}
                        setImageUploading={(val) => setUploaderLoading(fieldKey, val)}
                        onFileSelect={async (file) => {
                            if (file) {
                                setUploaderLoading(fieldKey, true);
                                const formData = new FormData();
                                formData.append('image', file);
                                const uploaded = await ImageService.uploadImage(formData);
                                dataKey
                                    ? handleImageChange(section, dataKey, type, uploaded.data.url)
                                    : handleSimpleImageChange(section, type, uploaded.data.url);
                                setUploaderLoading(fieldKey, false);
                            }
                        }}
                    />
                </Grid>
            );
        });


    const handleSubmit = async () => {
        setLoading(true)
        try {
            // Add your submit logic here, e.g., send `settings` data to backend API

            console.log('Submitting settings:', settings)
            await ChristSettingService.update(settings)
            // await api.submitSettings(settings)
        } catch (error) {
            console.error('Submit error:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = async (searchValue) => {
        if (searchValue?.length >= 3) {
            try {
                const response = await CouponRoute.getSearchBusiness({ search: searchValue })
                setSearchData(response.data || [])
            } catch (error) {
                setSearchData([])
            }
        } else {
            setSearchData([])
        }
    }



    return (
        <Grid container spacing={4}>
            <Grid item xs={12}>
                <Typography variant="h4">Christian Settings</Typography>
            </Grid>

            {/* Home Section */}
            <Grid item xs={12}>
                <Card className="p-4">
                    <Typography variant="h6">Home</Typography>
                    <Grid container spacing={2}>
                        {renderImageFields('home')}
                    </Grid>
                </Card>
            </Grid>

            {/* Hinduism Page */}
            <Grid item xs={12}>
                <Card className="p-4">
                    <Typography variant="h6">Christ Page</Typography>
                    <Grid container spacing={2}>
                        {renderImageFields('christ_page')}
                    </Grid>
                </Card>
            </Grid>

            {/* Featured Sections */}
            {Object.keys(settings.featured).map(key => (
                <Grid item xs={12} key={key}>
                    <Card className="p-4">
                        <Typography variant="h6">{key.replaceAll('_', ' ').toUpperCase()}</Typography>
                        <Grid container spacing={2}>
                            {renderImageFields('featured', key)}
                        </Grid>
                    </Card>
                </Grid>
            ))}

            {/* Chant Tabs */}
            {['tab1', 'tab2'].map((tab, index) => (
                <Grid item xs={12} key={tab}>
                    <Card className="p-4">
                        <Typography variant="h6">{`Chant Tab ${index + 1}`}</Typography>

                        <CustomTextField
                            type="text"
                            className="border p-2 w-full my-2"
                            placeholder="Title"
                            label="Chant Title"
                            value={settings.chants[tab].title}
                            onChange={(e) => handleChantChange(tab, 'title', e.target.value)}
                        />

                        <input
                            type="file"
                            accept="audio/*"
                            className="my-2"
                            onChange={async (e) => {
                                const file = e.target.files?.[0]
                                if (!file) return
                                const formData = new FormData()
                                formData.append('image', file)
                                const uploaded = await ImageService.uploadImage(formData)
                                handleChantChange(tab, 'audioURL', uploaded.data.url)
                            }}
                        />

                        <MusicPlayerSlider audioUrl={settings.chants[tab].audioURL} />

                        <Grid container spacing={2}>
                            {['web_image', 'mobile_image'].map(type => {
                                const chantKey = `${tab}_${type}`;
                                return (
                                    <Grid item xs={6} key={type}>
                                        <FileUploader
                                            key={chantKey}
                                            label={type === 'web_image' ? 'Web Image' : 'Mobile Image'}
                                            initialFile={settings.chants[tab][type]}
                                            imageUploading={isUploaderLoading(chantKey)}
                                            setImageUploading={(val) => setUploaderLoading(chantKey, val)}
                                            onFileSelect={async (file) => {
                                                if (!file) return;
                                                setUploaderLoading(chantKey, true);
                                                const formData = new FormData();
                                                formData.append('image', file);
                                                const uploaded = await ImageService.uploadImage(formData);
                                                handleChantChange(tab, type, uploaded.data.url);
                                                setUploaderLoading(chantKey, false);
                                            }}
                                        />
                                    </Grid>
                                );
                            })}
                        </Grid>
                    </Card>
                </Grid>
            ))}

            {/* Ad Slider */}
            <Grid item xs={12}>
                <Card className="p-4">
                    <Grid container justifyContent={'space-between'} item xs={12}>
                        <Typography variant="h6">Ad Slider</Typography>
                        <Button
                            variant="contained"
                            className="btn btn-primary"
                            onClick={() => {
                                setSettings(prev => ({
                                    ...prev,
                                    ad_slider: [...prev.ad_slider, { image: '', businessId: '' }]
                                }))
                            }}
                        >
                            Add New Ad
                        </Button>
                    </Grid>
                    <Grid container spacing={2}>
                        {settings.ad_slider.map((ad, index) => {
                            const adKey = `ad_slider_${index}`;
                            return <Grid item xs={6} key={index}>
                                <FileUploader
                                    label={`Ad Image ${index + 1}`}
                                    initialFile={ad.image}
                                    imageUploading={isUploaderLoading(adKey)}
                                    setImageUploading={(val) => setUploaderLoading(adKey, val)}
                                    onFileSelect={async (file) => {
                                        if (!file) {
                                            //remove ad if no file is selected
                                            const updatedAds = [...settings.ad_slider];
                                            updatedAds.splice(index, 1);
                                            setSettings(prev => ({ ...prev, ad_slider: updatedAds }));
                                            return;
                                        };
                                        setUploaderLoading(adKey, true);
                                        const formData = new FormData();
                                        formData.append('image', file);
                                        const uploaded = await ImageService.uploadImage(formData);
                                        const updatedAds = [...settings.ad_slider];
                                        updatedAds[index] = { ...updatedAds[index], image: uploaded.data.url };
                                        setSettings(prev => ({ ...prev, ad_slider: updatedAds }));
                                        setUploaderLoading(adKey, false);
                                    }}
                                />
                                {ad.businessId && <Grid className="flex items-center justify-between mt-2">
                                    <Typography variant="body2">Business Name: {ad.businessId?.companyInfo?.companyName || businessDetails[index] || 'Unknown'}</Typography>
                                    <IconButton onClick={() => {
                                        const updatedAds = [...settings.ad_slider];
                                        updatedAds[index] = { ...updatedAds[index], businessId: '' };
                                        setSettings(prev => ({ ...prev, ad_slider: updatedAds }));
                                    }}>
                                        <i className="tabler-x" />
                                    </IconButton>
                                </Grid>}
                                {!ad.businessId && <Autocomplete
                                    className="w-96"
                                    freeSolo
                                    options={SearchData}
                                    filterOptions={(options, state) => {
                                        const input = state.inputValue.toLowerCase()
                                        return options.filter((option) => {
                                            const companyName = option.companyInfo?.companyName?.toLowerCase() || ''
                                            const vendorId = option.vendorId?.toLowerCase() || ''
                                            const phoneNo = option.contactInfo?.phoneNo?.toLowerCase() || ''
                                            return (
                                                companyName.includes(input) ||
                                                vendorId.includes(input) ||
                                                phoneNo.includes(input)
                                            )
                                        })
                                    }}
                                    getOptionLabel={(option) =>
                                        option.companyInfo?.companyName ||
                                        option.vendorId ||
                                        option.contactInfo?.phoneNo ||
                                        ''
                                    }
                                    onInputChange={(event, newInputValue) => {
                                        handleSearch(newInputValue)

                                    }}
                                    onChange={(event, newValue) => {
                                        if (newValue && newValue._id) {
                                            const updatedAds = [...settings.ad_slider]
                                            updatedAds[index].businessId = newValue._id
                                            setSettings(prev => ({ ...prev, ad_slider: updatedAds }))
                                            setBusinessDetails(prev => {
                                                const updatedDetails = [...prev]
                                                updatedDetails[index] = newValue.companyInfo.companyName
                                                return updatedDetails
                                            })

                                        }
                                    }}
                                    renderInput={(params) => (
                                        <CustomTextField
                                            {...params}
                                            className='w-96'
                                            label="Search Business"
                                            variant="outlined"
                                            placeholder="Type at least 3 characters"
                                        />
                                    )}
                                    renderOption={(props, option) => (
                                        <li {...props} key={option._id}>
                                            {option.companyInfo?.companyName} - {option.vendorId} - {option.contactInfo?.phoneNo}
                                        </li>
                                    )}
                                    noOptionsText={
                                        inputValue.length < 3
                                            ? "Type at least 3 characters to search"
                                            : "No businesses found"
                                    }
                                />}
                            </Grid>
                        })}
                    </Grid>
                </Card>
            </Grid>

            {/* Additional Pages */}
            {['mandir_page', 'aarti_chalisa', 'dharmik_gyaan', 'festival'].map((section) => (
                <Grid item xs={12} key={section}>
                    <Card className="p-4">
                        <Typography variant="h6">{section.replaceAll('_', ' ').toUpperCase()}</Typography>
                        <Grid container spacing={2}>
                            {renderImageFields(section)}
                        </Grid>
                    </Card>
                </Grid>
            ))}

            {/* Submit Button */}
            <Grid item xs={12}>
                {hasPermission('hinduism_setting:add') && <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={handleSubmit}
                    disabled={loading || imageUploading || Object.values(uploadingStatus).some(status => status)}
                >
                    {loading ? 'Submitting...' : 'Submit'}
                </Button>}
            </Grid>
        </Grid>
    )
}

export default Setting
