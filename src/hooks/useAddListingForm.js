'use client'
import React, { createContext, useContext, useState } from 'react'

// Initial form data structures
const initialFormData = {
  companyName: '',
  establishYear: '',
  companyCeo: '',
  businessNature: '',
  businessCategory: '',
  businessSubCategory: '',
  employeeNumber: '',
  businessLegal: '',
  companyWebsite: '',
  aboutUs: '',
  homeLandline: '',
  officeLandline: '',
  tollFreeNumber: '',
  email: '',
  phoneNo: '',
  alternateNo: '',
  url: '',
  country: '',
  state: '',
  city: '',
  area: '',
  pincode: '',
  address: '',
  displayHours: '',
  day: '',
  openTime: '',
  closeTime: '',
  isClosed: '',
  isOpen24Hours: '',
  paymentOptions: {
    cash: '',
    debitCard: '',
    creditCard: '',
    masterCard: '',
    visaCard: '',
    americanExpressCard: '',
    dinersClubCard: '',
    moneyOrders: '',
    travellersCheque: '',
    cheques: '',
    financingAvailable: ''
  },
  bankerName: '',
  keywords: [
    {
      keywordId: '',
      name: ''
    }
  ],
  googleLocation: {
    latitude: '',
    longitude: ''
  },
  socialMediaLinks: [
    {
      platform: '',
      url: ''
    }
  ],
  businessImages: [
    {
      images: ''
    }
  ],
  logo: '',
  coverImage: ''
}

const initCompanyFormData = {
  companyName: '',
  establishYear: '',
  companyCeo: '',
  businessNature: '',
  businessCategory: '',
  businessSubCategory: '',
  employeeNumber: '',
  businessLegal: '',
  companyWebsite: '',
  aboutUs: '',
  homeLandline: '',
  officeLandline: '',
  tollFreeNumber: '',
  email: '',
  phoneNo: '',
  alternateNo: ''
}

const initUrlFormData = {
  url: ''
}

const initLocationFormData = {
  country: '',
  state: '',
  city: '',
  area: '',
  pincode: '',
  address: ''
}

const getInitialErrors = fields => {
  const errors = {}
  for (const key in fields) {
    errors[key] = ''
  }
  return errors
}

const AddListingFormContext = createContext()

export const AddListingProvider = ({ onSuccess, children }) => {
  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState(getInitialErrors(initialFormData))

  const [companyFormData, setCompanyFormData] = useState(initCompanyFormData)
  const [companyErrors, setCompanyErrors] = useState(getInitialErrors(initCompanyFormData))

  const [urlFormData, setUrlFormData] = useState(initUrlFormData)
  const [urlErrors, setUrlErrors] = useState(getInitialErrors(initUrlFormData))

  const [locationFormData, setLocationFormData] = useState(initLocationFormData)
  const [locationErrors, setLocationErrors] = useState(getInitialErrors(initLocationFormData))

  const [testData, settestData] = useState('test')

  const validate = () => {
    const newErrors = getInitialErrors(initialFormData)
    let valid = true

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First Name is required'
      valid = false
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last Name is required'
      valid = false
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
      valid = false
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid'
      valid = false
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required'
      valid = false
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits'
      valid = false
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
      valid = false
    }

    const requiredFields = [
      'companyName',
      'establishYear',
      'companyCeo',
      'businessNature',
      'businessCategory',
      'businessSubCategory',
      'employeeNumber:'
    ]
    requiredFields.forEach(field => {
      if (!formData[field].trim()) {
        newErrors[field] = `${field} is required`
        valid = false
      }
    })

    setErrors(newErrors)
    return valid
  }

  const validateCompany = () => {
    const newErrors = getInitialErrors(initCompanyFormData)
    let valid = true

    if (!companyFormData.companyName.trim()) {
      newErrors.companyName = 'company Name is required'
      valid = false
    }
    if (!companyFormData.establishYear.trim()) {
      newErrors.establishYear = 'Establish Year is required'
      valid = false
    }
    if (!companyFormData.companyCeo.trim()) {
      newErrors.companyCeo = 'company CEO is required'
      valid = false
    }
    if (!companyFormData.businessNature.trim()) {
      newErrors.businessNature = 'Business Nature is required'
      valid = false
    }
    if (!companyFormData.businessCategory.trim()) {
      newErrors.businessCategory = 'Business Category is required'
      valid = false
    }
    if (!companyFormData.businessSubCategory.trim()) {
      newErrors.businessSubCategory = 'Business Sub Category is required'
      valid = false
    }
    if (!companyFormData.employeeNumber.trim()) {
      newErrors.employeeNumber = 'Employee Number is required'
      valid = false
    }
    if (!companyFormData.businessLegal.trim()) {
      newErrors.businessLegal = 'Business Legal Status is required'
      valid = false
    }
    if (!companyFormData.companyWebsite.trim()) {
      newErrors.companyWebsite = 'Website Url is required'
      valid = false
    }
    if (!companyFormData.aboutUs.trim()) {
      newErrors.aboutUs = 'About us is required'
      valid = false
    }
    if (!companyFormData.email.trim()) {
      newErrors.email = 'Email is required'
      valid = false
    }
    if (!companyFormData.phoneNo.trim()) {
      newErrors.phoneNo = 'Phone Number is required'
      valid = false
    }
    if (!companyFormData.alternateNo.trim()) {
      newErrors.alternateNo = 'Alternate Number is required'
      valid = false
    }

    setCompanyErrors(newErrors)
    return valid
  }

  const validateLocation = () => {
    const newErrors = getInitialErrors(initCompanyFormData)
    let valid = true

    if (!locationFormData.country.trim()) {
      newErrors.country = 'Country is required'
      valid = false
    }
    if (!locationFormData.state.trim()) {
      newErrors.state = 'State is required'
      valid = false
    }
    if (!locationFormData.city.trim()) {
      newErrors.city = 'City is required'
      valid = false
    }
    if (!locationFormData.area.trim()) {
      newErrors.area = 'Area is required'
      valid = false
    }
    if (!locationFormData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required'
      valid = false
    }
    if (!locationFormData.address.trim()) {
      newErrors.address = 'Address is required'
      valid = false
    }

    setLocationErrors(newErrors)
    return valid
  }

  const validateUrl = () => {
    const newErrors = getInitialErrors(initialFormData)
    let valid = true

    if (!urlFormData.url.trim()) {
      newErrors.url = 'URL is required'
      valid = false
    }
    setUrlErrors(newErrors)
    return valid
  }

  const resetForm = () => {
    setFormData(initialFormData)
    setErrors(getInitialErrors(initialFormData))
    setCompanyFormData(initCompanyFormData)
    setCompanyErrors(getInitialErrors(initCompanyFormData))
  }

  const handleCompanyChange = field => e => {
    const value = e.target.value
    setCompanyFormData(prev => ({ ...prev, [field]: value }))
    if (companyErrors[field]) {
      setCompanyErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleUrlChange = field => e => {
    const value = e.target.value
    setUrlFormData(prev => ({ ...prev, [field]: value }))
    if (urlErrors[field]) {
      setUrlErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleLocationChange = field => e => {
    const value = e.target.value
    setLocationFormData(prev => ({ ...prev, [field]: value }))
    if (locationErrors[field]) {
      setLocationErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleChange = field => e => {
    const value = e.target.value
    setFormData(prev => ({ ...prev, [field]: value }))
    if (field === 'email') {
      handleCompanyChange('username')(e)
    }
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = e => {
    e.preventDefault()
    const companyValid = validateCompany()
    const urlValid = validateUrl()
    const locationValid = validateLocation()
    if (!companyValid || !urlValid || !locationValid) return
    console.log('Company Data:', companyFormData)
    console.log('url Data:', urlFormData)
    console.log('location Data:', locationValid)
    nextHandle()
  }

  const handleSecurityChange = () => {}

  const value = {
    handleChange,
    handleSubmit,

    handleCompanyChange,
    companyFormData,
    companyErrors,
    validateCompany,
    
    handleUrlChange,
    urlFormData,
    urlErrors,
    validateUrl,
    handleSecurityChange,
    validate, // Expose validation functions
    testData
  }
  return <AddListingFormContext.Provider value={value}>{children}</AddListingFormContext.Provider>
}

// --- Custom Hook for Consuming Context ---
export const useAddListingFormContext = () => {
  const context = useContext(AddListingFormContext)
  if (context === undefined) {
    throw new Error('useAddListingFormContext must be used within an AddListingFormContext')
  }
  return context
}

// export const useAddListingForm = () => {
//   const [formData, setFormData] = useState(initialFormData)
//   const [currentTab, setCurrentTab] = useState('companyDetail')
//   const [errors, setErrors] = useState({})

//   // Handle change for form fields
//   const handleChange = (field, value) => {
//     setFormData(prev => ({
//       ...prev,
//       [field]: value
//     }))

//     // Clear error when field changes
//     if (errors[field]) {
//       setErrors(prev => {
//         const newErrors = { ...prev }
//         delete newErrors[field]
//         return newErrors
//       })
//     }
//   }

//   // Handle array fields (like keywords)
//   const handleArrayChange = (field, value, action = 'add') => {
//     setFormData(prev => {
//       const currentArray = prev[field] || []
//       let newArray

//       if (action === 'add') {
//         newArray = [...currentArray, value]
//       } else if (action === 'remove') {
//         newArray = currentArray.filter(item => item !== value)
//       } else if (action === 'replace') {
//         newArray = value
//       }

//       return {
//         ...prev,
//         [field]: newArray
//       }
//     })
//   }

//   // Reset form
//   const handleReset = () => {
//     setFormData(initialFormData)
//     setErrors({})
//   }

//   // Validate current tab
//   const validateCurrentTab = () => {
//     const newErrors = {}
//     let isValid = true

//     switch (currentTab) {
//       case 'companyDetail':
//         if (!formData.companyName.trim()) {
//           newErrors.companyName = 'Company name is required'
//           isValid = false
//         }
//         if (!formData.establishYear) {
//           newErrors.establishYear = 'Establishment year is required'
//           isValid = false
//         }
//         if (!formData.email) {
//           newErrors.email = 'Email is required'
//           isValid = false
//         } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
//           newErrors.email = 'Email is invalid'
//           isValid = false
//         }
//         if (!formData.phoneNo) {
//           newErrors.phoneNo = 'Phone number is required'
//           isValid = false
//         }
//         break

//       case 'locationInfo':
//         if (!formData.country) {
//           newErrors.country = 'Country is required'
//           isValid = false
//         }
//         if (!formData.address) {
//           newErrors.address = 'Address is required'
//           isValid = false
//         }
//         break

//       // Add validation for other tabs as needed
//     }

//     setErrors(newErrors)
//     return isValid
//   }

//   // Handle next tab
//   const handleNext = () => {
//     if (validateCurrentTab()) {
//       const tabOrder = [
//         'companyDetail',
//         'personalizedUrl',
//         'locationInfo',
//         'timingPayment',
//         'keywords',
//         'images',
//         'googleMap',
//         'socialLinks',
//         'security'
//       ]

//       const currentIndex = tabOrder.indexOf(currentTab)
//       if (currentIndex < tabOrder.length - 1) {
//         setCurrentTab(tabOrder[currentIndex + 1])
//       }
//     }
//   }

//   // Handle previous tab
//   const handlePrevious = () => {
//     const tabOrder = [
//       'companyDetail',
//       'personalizedUrl',
//       'locationInfo',
//       'timingPayment',
//       'keywords',
//       'images',
//       'googleMap',
//       'socialLinks',
//       'security'
//     ]

//     const currentIndex = tabOrder.indexOf(currentTab)
//     if (currentIndex > 0) {
//       setCurrentTab(tabOrder[currentIndex - 1])
//     }
//   }

//   // Final form submission
//   const handleSubmit = e => {
//     e.preventDefault()

//     if (validateCurrentTab()) {
//       // Here you would typically make an API call to submit the data
//       console.log('Submitting form data:', formData)
//       // await apiService.submitListing(formData);
//       return true
//     }
//     return false
//   }

//   return {
//     formData,
//     errors,
//     currentTab,
//     setCurrentTab,
//     handleChange,
//     handleArrayChange,
//     handleReset,
//     handleNext,
//     handlePrevious,
//     handleSubmit
//   }
// }
