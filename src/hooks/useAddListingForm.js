import { useForm } from 'react-hook-form'

const defaultValues = {
  // Add all fields that are used in every tab
  // company detail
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
  // personaliaed url
  url: '',
  // location
  country: '',
  state: '',
  city: '',
  area: '',
  pincode: '',
  address: '',
  // timing and payment
  day: '',
  openTime: '',
  closeTime: '',
  isClosed: '',
  isOpen24Hours: '',
  displayHours: '',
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
  financingAvailable: '',
  bankerName,
  // keywords
  keywords: [],
  //imags
  url: '',
  // map
  latitude: '',
  longitude: '',
  // social media
  platform: '',
  openingHours: '',
  image: null,
  mapLocation: '',
  facebook: '',
  instagram: '',
  securityQuestion: '',
  billingPlan: '',
  notifications: false
}

const useAddListingForm = () => {
  return useForm({ defaultValues, mode: 'onChange' })
}

export default useAddListingForm
