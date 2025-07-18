'use client'

import { useEffect, useState } from 'react'
import { Grid, Typography, Card, Button, Autocomplete } from '@mui/material'
import FileUploader from './components/FileUploader'
import ImageService from '@/services/imageService'
import CustomTextField from '@/@core/components/mui/TextField'
import CouponRoute from '@/services/utsav/managecoupon/manage'
import { useAuth } from '@/contexts/AuthContext'
import IslamSettingService from '@/services/spritual/islamSetting'

const IslamSetting = () => {
    const {hasPermission} = useAuth()
    const [loading, setLoading] = useState(false)
    const [imageUploading, setImageUploading] = useState(false)
    const [SearchData, setSearchData] = useState([])
    const [uploadingStatus, setUploadingStatus] = useState({});

    const [inputValue, setInputValue] = useState('')

    const defaultImage = { web_image: '', mobile_image: '' }
    const defaultChant = { title: '', audioURL: '', web_image: '', mobile_image: '' }

    const [settings, setSettings] = useState({
        home: { ...defaultImage },
        home_page: { ...defaultImage },
        featured: {
            sifat: { ...defaultImage },
            tasbih: { ...defaultImage },
            qibla: { ...defaultImage },
            duas: { ...defaultImage },
            mosque: { ...defaultImage },
            maqaah_live: { ...defaultImage },
        },
        donation: { ...defaultImage , link: '' },
    })

    const fetchSettings = async () => {
        try {
            const response = await IslamSettingService.getSettings()
            console.log('Fetched settings:', response);

            if (response) {
                const { _id, updatedAt, updatedBy, createdBy, createdAt, updatedByModel , _v, ...rest } = response.data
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
            console.log(section)
            console.log(dataKey);
            
            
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
            await IslamSettingService.updateSettings(settings)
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
                <Typography variant="h4">Islam Settings</Typography>
            </Grid>

            {/* Home Section */}
            <Grid item xs={12}>
                <Card className="p-4">
                    <Typography variant="h6">Icons</Typography>
                    <Grid container spacing={2}>
                        {renderImageFields('home')}
                    </Grid>
                </Card>
            </Grid>
            {/* Home Section */}
            <Grid item xs={12}>
                <Card className="p-4">
                    <Typography variant="h6">Home Page</Typography>
                    <Grid container spacing={2}>
                        {renderImageFields('home_page')}
                    </Grid>
                </Card>
            </Grid>


            {/* Featured Sections */}
            <Typography variant="h6">Featured Sections</Typography>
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

            
            {/* Additional Pages */}
            
            {['donation'].map((section) => (
                <Grid item xs={12} key={section}>
                    <Card className="p-4">
                        <Typography variant="h6">{section.replaceAll('_', ' ').toUpperCase()}</Typography>
                        <Grid container spacing={2}>
                            {renderImageFields(section)}
                        </Grid>
                    </Card>
                    <CustomTextField
                        label="Link"
                        value={settings[section].link || ''}
                        onChange={(e) => handleSimpleImageChange(section, 'link', e.target.value)}
                        fullWidth
                        margin="normal"
                    />
                </Grid>
            ))}

            {/* Submit Button */}
            <Grid item xs={12}>
                {hasPermission('spiritual_islam_setting:edit') && <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    onClick={handleSubmit}
                    disabled={loading || imageUploading || Object.values(uploadingStatus).some(status => status) }
                >
                    {loading ? 'Submitting...' : 'Submit'}
                </Button>}
            </Grid>
        </Grid>
    )
}

export default IslamSetting
