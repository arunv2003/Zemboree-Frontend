'use client'
import React, { createContext, useContext, useState, useEffect } from 'react';
import countryService from '@/services/location/country.services';
import stateService from '@/services/location/state.services';
import CityService from '@/services/location/city.service';


// --- Initial State Definitions ---
const initialFormData = {
    temple_name: '',
    main_image: '',
    about_us: '',
    about_temple: [],
    area: '',
    city: '',
    state: '',
    country: '',
    google_map_url: '',
    contact_number: '',
};

const initSocialMediaData = {
    facebook: '',
    instagram: '',
    youtube: '',
    linkedIn: '',
}


const inittimingFormData = {
    darshan: [{
        title: '',
        start: '',
        end: ''
    }],
    aarti: [{
        title: '',
        start: '',
        end: ''
    }],
}

const initGoogleMapData = {
    lattitute: '',
    longitude: ''
}

const initDonationData = {
    image: '',
    description: '',
    button_text: '',
    button_link: '',
}

const initSecurityData = {
    email: '',
    password: '',
    phoneNumber: '',
}



const getInitialErrors = (fields) => {
    const errors = {};
    for (const key in fields) {
        errors[key] = '';
    }
    return errors;
};

// --- Create Context ---
const TempleFormContext = createContext();

// --- Create Provider Component ---
export const TempleFormProvider = ({ children, onSuccess }) => {
    const [formData, setFormData] = useState(initialFormData)
    const [errors, setErrors] = useState(getInitialErrors(initialFormData))

    const [socialMediaData, setSocialMediaData] = useState(initSocialMediaData)
    const [socialMediaErrors, setSocialMediaErrors] = useState(getInitialErrors(initSocialMediaData))



    const [googleMapData, setGoogleMapData] = useState(initGoogleMapData)
    const [googleMapErrors, setGoogleMapErrors] = useState(initGoogleMapData)


    const [bannerImages, setBannerImages] = useState([])
    const [galleryImages, setGalleryImages] = useState([])
    const [galleryErrors, setGalleryErrors] = useState({ bannerImages: '', galleryImages: '' })
    const [tempImageIds, setTempImageIds] = useState([])

    const [donationData, setDonationData] = useState(initDonationData)
    const [donationErrors, setDonationErrors] = useState(getInitialErrors(initDonationData))
    const [donationList, setDonationList] = useState([])



    const [timingFormData, setTimingFormData] = useState(inittimingFormData)
    const [timingErrors, setTimingErrors] = useState(getInitialErrors(inittimingFormData))

    const [countryList, setCountryList] = useState([])
    const [stateList, setStateList] = useState([])
    const [cityList, setCityList] = useState([])

    const [securityFormData, setSecurityFormData] = useState(initSecurityData)
    const [securityErrors, setSecurityErrors] = useState(getInitialErrors(initSecurityData))

    const [emailVerified, setEmailVerified] = useState(false)
    const [mobileVerified, setMobileVerified] = useState(false)

    const [imageId, setImageId] = useState('')




    useEffect(() => {
        getCountry()
        // getRoles()
    }, [])

    console.log("fdf", timingFormData)


    const getCountry = async () => {
        const result = await countryService.getCountries()
        setCountryList(result.data)
    }

    // const getRoles = async () => {
    //     const result = await roleService.getRoles()
    //     console.log('Roles:', result.data);

    //     setRoleList(result.data)
    // }

    const getStatesbyId = async (CountryId) => {
        const result = await stateService.getStateById(CountryId)
        setStateList(result.data)
    }

    const getCityByStateId = async (stateId) => {
        const result = await CityService.getCityById(stateId)
        setCityList(result.data)
    }

    const handleChange = (field) => (e) => {
        const value = e.target.value
        setFormData((prev) => ({ ...prev, [field]: value }))
        if (field === 'email') {
            handleSecurityChange('username')(e)
        }
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: '' }))
        }
    }

    const handleSocialMediaChange = field => e => {
        const value = e.target.value
        setSocialMediaData(prev => ({ ...prev, [field]: value }))
        if (socialMediaErrors[field]) {
            setSocialMediaErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handleDonationDataChange = (field, value) => {
        setDonationData(prev => ({ ...prev, [field]: value }))
        if (donationErrors[field]) {
            setDonationErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handleGoogleMapChange = field => e => {
        const value = e.target.value

        setGoogleMapData(prev => ({ ...prev, [field]: value }))

        if (googleMapErrors[field]) {
            setGoogleMapErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const handleSecurityChange = field => e => {
        const value = e.target.value
        setSecurityFormData(prev => ({ ...prev, [field]: value }))
        if (securityErrors[field]) {
            setSecurityErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const validate = () => {
        const newErrors = {}

        if (!formData.temple_name?.trim()) {
            newErrors.temple_name = 'Temple name is required.'
        }
        if (!formData.about_us?.trim()) {
            newErrors.about_us = 'About Us section is required.'
        }
        if (!formData.area.trim()) {
            newErrors.area = 'Area is required.'
        }
        if (!formData.country.trim()) {
            newErrors.country = 'Country is required.'
        }
        if (!formData.state.trim()) {
            newErrors.state = 'State is required.'
        }
        if (!formData.city.trim()) {
            newErrors.city = 'City is required.'
        }

        if (formData.about_temple?.length <= 0) {
            newErrors.about_temple = 'Additional section is required.'
        }
        if (!formData.main_image?.trim()) {
            newErrors.main_image = 'Main image is required.'
        }

        if (!formData.google_map_url?.trim()) {
            newErrors.google_map_url = 'Map location is required.'
        }
        if (!formData.contact_number?.trim()) {
            newErrors.contact_number = 'Contact number is required.'
        }



        setErrors(newErrors)

        return Object.keys(newErrors).length === 0
    }


    const validateDonationData = () => {
        const newErrors = getInitialErrors(initDonationData)
        let valid = true
        if (!donationData.image.trim()) {
            newErrors.image = 'Image is required'
            valid = false
        }
        if (!donationData.description.trim()) {
            newErrors.description = 'Description is required'
            valid = false
        }
        if (!donationData.button_text.trim()) {
            newErrors.button_text = 'Button text is required'
            valid = false
        }
        if (!donationData.button_link.trim()) {
            newErrors.button_link = 'Button link is required'
            valid = false
        }
        setDonationErrors(newErrors)
        return valid
    }

    const addDonation = () => {
        setDonationList(prev => [...prev, donationData])
        setDonationData(initDonationData)
    }

    const updateDonation = (index) => {
        setDonationList(prev => prev.map((doc, i) => (i === index ? donationData : doc)))
        setDonationData(initDonationData)
    }


    const removeDonation = (index) => {
        setDonationList(prev => prev.filter((_, i) => i !== index))
    }



    const validateSocialMedia = () => {
        const newErrors = getInitialErrors(initSocialMediaData)
        let valid = true

        if (!socialMediaData.facebook.trim()) {
            newErrors.facebook = 'Facebook URL is required'
            valid = false
        }

        if (!socialMediaData.instagram.trim()) {
            newErrors.instagram = 'Instagram URL is required'
            valid = false
        }

        if (!socialMediaData.youtube.trim()) {
            newErrors.youtube = 'YouTube URL is required'
            valid = false
        }

        setSocialMediaErrors(newErrors)

        return valid
    }


    const validateGoogleMap = () => {
        const newErrors = getInitialErrors(initGoogleMapData)
        let valid = true

        if (!googleMapData.lattitute.trim()) {
            newErrors.lattitute = 'Lattitute is required'
            valid = false
        }

        if (!googleMapData.longitude.trim()) {
            newErrors.longitude = 'Longitude is required'
            valid = false
        }

        setGoogleMapErrors(newErrors)

        return valid
    }

    const validateSecurity = () => {
        const newErrors = getInitialErrors(initSecurityData)
        let valid = true
        if (!securityFormData.email.trim()) {
            newErrors.email = 'Email is required'
            valid = false
        }
        if (!securityFormData.password.trim()) {
            newErrors.password = 'Password is required'
            valid = false
        }
        if (!securityFormData.phoneNumber.trim()) {
            newErrors.phoneNumber = 'Phone number is required'
            valid = false
        }
        setSecurityErrors(newErrors)
        return valid
    }



    const validateTiming = () => {
        const newErrors = getInitialErrors(inittimingFormData)
        let valid = true

        if (timingFormData.darshan.length <= 0) {
            newErrors.darshan = 'Morning Darshan is required'
            valid = false
        }

        if (timingFormData.aarti.length <= 0) {
            newErrors.aarti = 'Evening Darshan is required'
            valid = false
        }

        setTimingErrors(newErrors)

        return valid
    }

    const validateGalleryImages = () => {
        const newErrors = {}
        let valid = true

        if (bannerImages.length <= 0) {
            newErrors.bannerImages = 'Banner images are required'
            valid = false
        }
        if (galleryImages.length <= 0) {
            newErrors.galleryImages = 'Gallery images are required'
            valid = false
        }

        setGalleryErrors(newErrors)

        return valid
    }




    // --- Form Reset Function ---
    const resetForm = () => {
        setFormData(initialFormData);

        setErrors(getInitialErrors(initialFormData));

        // Reset fetched lists that depend on selections if necessary
        setStateList([]);
        setCityList([]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log('Form Data:', formData);

        // if (!validPersonal || !validBank || (!isEditMode && !validSecurity)) return


        // onSuccess()
        // resetForm() // Reset the form after submission
    }


    // --- Context Value ---
    const value = {
        formData,
        errors,
        handleChange,

        countryList,
        stateList,
        cityList,

        getStatesbyId, // Expose if needed directly by components
        getCityByStateId, // Expose if needed directly by components
        validate, // Expose validation functions

        handleSubmit, // Expose the main submit handler

        resetForm,
        handleGoogleMapChange,
        googleMapData,
        googleMapErrors,
        validateGoogleMap,

        handleSocialMediaChange,
        socialMediaData,
        socialMediaErrors,
        validateSocialMedia,


        bannerImages, setBannerImages,
        galleryImages, setGalleryImages, validateGalleryImages, galleryErrors, setGalleryErrors,
        donationData, setDonationData,
        donationErrors, setDonationErrors,
        donationList,
        removeDonation,
        validateDonationData,
        addDonation,
        updateDonation,
        handleDonationDataChange,

        handleSecurityChange,
        securityFormData,
        securityErrors,
        validateSecurity,

        timingFormData,
        setTimingFormData,
        tempImageIds, setTempImageIds,

        mobileVerified, setMobileVerified,
        emailVerified, setEmailVerified,

        imageId, setImageId

    };

    return (
        <TempleFormContext.Provider value={value}>
            {children}
        </TempleFormContext.Provider>
    );
};

// --- Custom Hook for Consuming Context ---
export const useTempleContext = () => {
    const context = useContext(TempleFormContext);
    if (context === undefined) {
        throw new Error('useTempleFormContext must be used within an TempleFormProvider');
    }
    return context;
};
