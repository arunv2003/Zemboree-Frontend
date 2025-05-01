// Next Imports
import dynamic from 'next/dynamic'

// Component Imports
import EditListing from '@views/apps/listing/edit-listing'

const CompanyDetailTab = dynamic(() => import('@/views/apps/listing/edit-listing/companyDetail'))
const PersonalizedUrlTab = dynamic(() => import('@/views/apps/listing/edit-listing/personalizedUrl'))
const LocationInfoTab = dynamic(() => import('@/views/apps/listing/edit-listing/LocationInfo'))
const ReviewRatingTab = dynamic(() => import('@/views/apps/listing/edit-listing/ReviewRating'))
const TimingPaymentTab = dynamic(() => import('@/views/apps/listing/edit-listing/TimingPayment'))
const FollowingTab = dynamic(() => import('@/views/apps/listing/edit-listing/Following'))
const KeywordsTab = dynamic(() => import('@/views/apps/listing/edit-listing/Keywords'))
const ImagesTab = dynamic(() => import('@/views/apps/listing/edit-listing/Images'))
const GoogleMapTab = dynamic(() => import('@/views/apps/listing/edit-listing/GoogleMap'))
const SocialLinksTab = dynamic(() => import('@/views/apps/listing/edit-listing/SocialLink'))
const FollowUpsTab = dynamic(() => import('@/views/apps/listing/edit-listing/FollowUps'))
const EnquiriesTab = dynamic(() => import('@/views/apps/listing/edit-listing/Enquiries'))
const SecurityMap = dynamic(() => import('@/views/apps/listing/edit-listing/Security'))


// Vars
const tabContentList = () => ({
    companyDetail: <CompanyDetailTab />,
    personalizedUrl: <PersonalizedUrlTab />,
    locationInfo: <LocationInfoTab />,
    reviewRating: <ReviewRatingTab />,
    timingPayment: <TimingPaymentTab />,
    following: <FollowingTab />,
    keywords: <KeywordsTab />,
    images: <ImagesTab />,
    googleMap: <GoogleMapTab />,
    socialLinks: <SocialLinksTab />,
    followUps: <FollowUpsTab />,
    enquiries: <EnquiriesTab />,
    security: <SecurityMap />,
})

const EditListingPage = () => {
    return <EditListing tabContentList={tabContentList()} />
}

export default EditListingPage
