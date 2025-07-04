'use client'

import { useState, useEffect } from 'react'
import { Box, Button, TextField, Typography, Stack, InputAdornment } from '@mui/material'
import { useAddListingFormContext } from '@/hooks/useAddListingForm'

import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'
import { useRouter, useParams } from 'next/navigation'

// Import Material-UI Icons
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import YouTubeIcon from '@mui/icons-material/YouTube'
import PinterestIcon from '@mui/icons-material/Pinterest'

const BASE_URL_MAP = {
  facebook: 'https://facebook.com/',
  twitter: 'https://x.com/',
  instagram: 'https://instagram.com/',
  linkedIn: 'https://linkedin.com/in/', // Changed to /in/ for LinkedIn profiles
  youTube: 'https://youtube.com/channel/', // Typically channel or user, using channel as a common base
  pinterest: 'https://pinterest.com/',
};

export default function SocialLinksForm() {
  const params = useParams()
  const businessId = params?.id
  const [isUpdating, setIsUpdating] = useState(!!businessId)

  const {
    socialLinksData,
    handleSocialLinkChange,
  } = useAddListingFormContext()
  const router = useRouter()

  return (
    <Box p={2} border='1px solid #ccc' borderRadius={2}>
      <Typography variant='h6' mb={2}>
        Social Links
      </Typography>

      <Stack spacing={2}>
        {/* Facebook */}
        <TextField
          // label="Facebook"
          placeholder="your_user_name"
          value={socialLinksData.facebook || ''}
          onChange={(e) => handleSocialLinkChange('facebook', e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <FacebookIcon color="primary" /> {BASE_URL_MAP.facebook}
              </InputAdornment>
            ),
          }}
          fullWidth
          size='small'
        />

        {/* Twitter (X) */}
        <TextField
          // label="X (Twitter)"
          placeholder="your_user_name"
          value={socialLinksData.twitter || ''}
          onChange={(e) => handleSocialLinkChange('twitter', e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <TwitterIcon color="primary" /> {BASE_URL_MAP.twitter}
              </InputAdornment>
            ),
          }}
          fullWidth
          size='small'
        />

        {/* Instagram */}
        <TextField
          // label="Instagram"
          placeholder="your_user_name"
          value={socialLinksData.instagram || ''}
          onChange={(e) => handleSocialLinkChange('instagram', e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <InstagramIcon color="primary" /> {BASE_URL_MAP.instagram}
              </InputAdornment>
            ),
          }}
          fullWidth
          size='small'
        />

        {/* LinkedIn */}
        <TextField
          // label="LinkedIn"
          placeholder="your_user_name"
          value={socialLinksData.linkedIn || ''}
          onChange={(e) => handleSocialLinkChange('linkedIn', e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LinkedInIcon color="primary" /> {BASE_URL_MAP.linkedIn}
              </InputAdornment>
            ),
          }}
          fullWidth
          size='small'
        />

        {/* YouTube */}
        <TextField
          // label="YouTube"
          placeholder="your_channel_id_or_username"
          value={socialLinksData.youTube || ''}
          onChange={(e) => handleSocialLinkChange('youTube', e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <YouTubeIcon color="error" /> {BASE_URL_MAP.youTube}
              </InputAdornment>
            ),
          }}
          fullWidth
          size='small'
        />

        {/* Pinterest */}
        <TextField
          // label="Pinterest"
          placeholder="your_user_name"
          value={socialLinksData.pinterest || ''}
          onChange={(e) => handleSocialLinkChange('pinterest', e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PinterestIcon color="error" /> {BASE_URL_MAP.pinterest}
              </InputAdornment>
            ),
          }}
          fullWidth
          size='small'
        />
      </Stack>

      {/* <Box mt={5}>
        <Button variant='contained' color='primary' onClick={handleSubmit}>
          {isUpdating ? 'Update Listing' : 'Save Listing'}
        </Button>
      </Box> */}
    </Box>
  );
}



// 'use client'

// import { useState, useEffect } from 'react'
// import { Box, Button, TextField, Typography, Stack, InputAdornment } from '@mui/material'
// import { useUpdateListingFormContext } from '@/hooks/updateListingForm'
// import manageBusinessService from '@/services/business/manageBusiness.service'
// import { toast } from 'react-toastify'
// import { useRouter, useParams } from 'next/navigation'

// // Import Material-UI Icons
// import FacebookIcon from '@mui/icons-material/Facebook'
// import TwitterIcon from '@mui/icons-material/Twitter'
// import InstagramIcon from '@mui/icons-material/Instagram'
// import LinkedInIcon from '@mui/icons-material/LinkedIn'
// import YouTubeIcon from '@mui/icons-material/YouTube'
// import PinterestIcon from '@mui/icons-material/Pinterest'

// const BASE_URL_MAP = {
//   facebook: 'https://facebook.com/',
//   twitter: 'https://x.com/',
//   instagram: 'https://instagram.com/',
//   linkedIn: 'https://linkedin.com/in/', // Changed to /in/ for LinkedIn profiles
//   youTube: 'https://youtube.com/channel/', // Typically channel or user, using channel as a common base
//   pinterest: 'https://pinterest.com/',
// };

// export default function SocialLinksForm() {
//   const params = useParams()
//   const businessId = params?.id
//   const [isUpdating, setIsUpdating] = useState(!!businessId)

//   const {
//     socialLinksData,
//     handleSocialLinkChange,
//     allData,
//   } = useUpdateListingFormContext()
//   const router = useRouter()
//   // console.log(handleSocialLinkChange, "dsasasasasasasasas");

//   // const [displayedUsernames, setDisplayedUsernames] = useState({});

//   // useEffect(() => {
//   //   const newDisplayedUsernames = {};
//   //   Object.keys(BASE_URL_MAP).forEach(platform => {
//   //     const existingLink = socialLinksData.find(link => link.platform === platform);
//   //     const fullUrl = existingLink?.url || '';
//   //     const baseUrl = BASE_URL_MAP[platform] || 'https://';

//   //     // Extract username or identifier, handling cases where the full URL might not strictly start with baseUrl
//   //     let username = '';
//   //     if (fullUrl.startsWith(baseUrl)) {
//   //       username = fullUrl.replace(baseUrl, '');
//   //     } else {
//   //       username = fullUrl;
//   //     }
//   //     newDisplayedUsernames[platform] = username;
//   //   });
//   //   setDisplayedUsernames(newDisplayedUsernames);
//   // }, [socialLinksData]);

//   // const handleDisplayedUsernameChange = (platformValue, newUsername) => {
//   //   const baseUrl = BASE_URL_MAP[platformValue] || 'https://';
//   //   const newFullUrl = newUsername ? `${baseUrl}${newUsername}` : '';

//   //   const indexToUpdate = socialLinksData.findIndex(link => link.platform === platformValue);

//   //   if (indexToUpdate !== -1) {
//   //     handleSocialLinkChange(indexToUpdate, 'url', newFullUrl);
//   //   } else {
//   //     if (newUsername) {
//   //       console.warn(`Platform ${platformValue} not found in context. Will be added on submit if URL is present.`);
//   //     }
//   //   }

//   //   setDisplayedUsernames(prev => ({
//   //     ...prev,
//   //     [platformValue]: newUsername,
//   //   }));
//   // };

//   return (
//     <Box p={2} border='1px solid #ccc' borderRadius={2}>
//       <Typography variant='h6' mb={2}>
//         Social Links
//       </Typography>

//       <Stack spacing={2}>
//         {/* Facebook */}
//         <TextField
//           // label="Facebook"
//           placeholder="your_user_name"
//           value={displayedUsernames.facebook || ''}
//           onChange={(e) => handleDisplayedUsernameChange('facebook', e.target.value)}
//           // InputProps={{
//           //   startAdornment: (
//           //     <InputAdornment position="start">
//           //       <FacebookIcon color="primary" /> {BASE_URL_MAP.facebook}
//           //     </InputAdornment>
//           //   ),
//           // }}
//           fullWidth
//           size='small'
//         />

//         {/* Twitter (X) */}
//         <TextField
//           // label="X (Twitter)"
//           placeholder="your_user_name"
//           value={displayedUsernames.twitter || ''}
//           onChange={(e) => handleDisplayedUsernameChange('twitter', e.target.value)}
//           // InputProps={{
//           //   startAdornment: (
//           //     <InputAdornment position="start">
//           //       <TwitterIcon color="primary" /> {BASE_URL_MAP.twitter}
//           //     </InputAdornment>
//           //   ),
//           // }}
//           fullWidth
//           size='small'
//         />

//         {/* Instagram */}
//         <TextField
//           label="Instagram"
//           placeholder="your_user_name"
//           value={displayedUsernames.instagram || ''}
//           onChange={(e) => handleDisplayedUsernameChange('instagram', e.target.value)}
//           // InputProps={{
//           //   startAdornment: (
//           //     <InputAdornment position="start">
//           //       <InstagramIcon color="primary" /> {BASE_URL_MAP.instagram}
//           //     </InputAdornment>
//           //   ),
//           // }}
//           fullWidth
//           size='small'
//         />

//         {/* LinkedIn */}
//         <TextField
//           label="LinkedIn"
//           placeholder="your_user_name"
//           value={displayedUsernames.linkedIn || ''}
//           onChange={(e) => handleDisplayedUsernameChange('linkedIn', e.target.value)}
//           // InputProps={{
//           //   startAdornment: (
//           //     <InputAdornment position="start">
//           //       <LinkedInIcon color="primary" /> {BASE_URL_MAP.linkedIn}
//           //     </InputAdornment>
//           //   ),
//           // }}
//           fullWidth
//           size='small'
//         />

//         {/* YouTube */}
//         <TextField
//           label="YouTube"
//           placeholder="your_channel_id_or_username"
//           value={displayedUsernames.youTube || ''}
//           onChange={(e) => handleDisplayedUsernameChange('youTube', e.target.value)}
//           // InputProps={{
//           //   startAdornment: (
//           //     <InputAdornment position="start">
//           //       <YouTubeIcon color="error" /> {BASE_URL_MAP.youTube}
//           //     </InputAdornment>
//           //   ),
//           // }}
//           fullWidth
//           size='small'
//         />

//         {/* Pinterest */}
//         <TextField
//           label="Pinterest"
//           placeholder="your_user_name"
//           value={displayedUsernames.pinterest || ''}
//           onChange={(e) => handleDisplayedUsernameChange('pinterest', e.target.value)}
//           // InputProps={{
//           //   startAdornment: (
//           //     <InputAdornment position="start">
//           //       <PinterestIcon color="error" /> {BASE_URL_MAP.pinterest}
//           //     </InputAdornment>
//           //   ),
//           // }}
//           fullWidth
//           size='small'
//         />
//       </Stack>
//     </Box>
//   );
// }


// // 'use client'

// // import { Box, Button, TextField, Typography, Stack, InputAdornment } from '@mui/material'
// // import { useAddListingFormContext } from "@/hooks/useAddListingForm"
// // import manageBusinessService from '@/services/business/manageBusiness.service'
// // import { toast } from 'react-toastify'
// // import { useRouter } from 'next/navigation'
// // import { useAuth } from '@/contexts/AuthContext'

// // const SOCIAL_OPTIONS = [
// //   { label: 'Facebook', value: 'facebook', icon: 'tabler-brand-facebook', placeholder: 'https://facebook.com/your_user_name' },
// //   { label: 'Twitter', value: 'twitter', icon: 'tabler-brand-twitter', placeholder: 'https://x.com/your_user_name' },
// //   { label: 'Instagram', value: 'instagram', icon: 'tabler-brand-instagram', placeholder: 'https://instagram.com/your_user_name' },
// //   { label: 'Linked In', value: 'linkedIn', icon: 'tabler-brand-linkedin', placeholder: 'https://linkedin.com/your_user_name' },
// //   { label: 'YouTube', value: 'youTube', icon: 'tabler-brand-youtube', placeholder: 'https://youtube.com/your_user_name' },
// //   { label: 'Pinterest', value: 'pinterest', icon: 'tabler-brand-pinterest', placeholder: 'https://pinterest.com/your_user_name' }
// // ]


// // export default function SocialLinksForm({ nextHandle }) {


// //   const { hasPermission } = useAuth()

// //   const {
// //     socialLinksData,
// //     handleSocialLinkChange,
// //     allData
// //   } = useAddListingFormContext()
// //   const router = useRouter()

// //   const handleSubmit = async (e) => {
// //     e.preventDefault()

// //     try {
// //       const payload = {
// //         companyFormData: allData.companyFormData,
// //         contactFormData: allData.contactFormData,
// //         locationFormData: allData.locationFormData,
// //         url: allData.url,
// //         displayHours: allData.displayHours,
// //         businessHours: allData.businessHours,
// //         paymentOptions: allData.paymentOptions,
// //         bankerName: allData.bankerName,
// //         keywordsFormData: allData.keywordsFormData,
// //         googleMapData: allData.googleMapData,
// //         socialLinksData: allData.socialLinksData,
// //         logo: allData.logo,
// //         coverImage: allData.coverImage,
// //         businessImages: allData.businessImages
// //       }

// //       const res = await manageBusinessService.addBusiness(payload)
// //       if (res.statusCode === 201) {
// //         toast.success(res.message)
// //         // router.push(`/all-listing`)
// //       } else {
// //         toast.error("Something Went Wrong")
// //       }
// //     } catch (error) {
// //       console.error('Error:', error)
// //       const errorMessage = error.response?.data?.message || error.message || "Something went wrong"
// //       toast.error(errorMessage)
// //     }
// //   }

// //   return (
// //     <Box p={2} border='1px solid #ccc' borderRadius={2}>
// //       <Typography variant='h6' mb={2}>
// //         Social Links
// //       </Typography>

// //       {socialLinksData.map((link, index) => {
// //         const platformOption = SOCIAL_OPTIONS.find(opt => opt.value === link.platform)
// //         const iconClass = platformOption?.icon || 'tabler-link'

// //         const baseUrlMap = {
// //           facebook: 'https://facebook.com/',
// //           twitter: 'https://x.com/',
// //           instagram: 'https://instagram.com/',
// //           linkedIn: 'https://linkedin.com/',
// //           youTube: 'https://youtube.com/',
// //           pinterest: 'https://pinterest.com/'
// //         }

// //         const baseUrl = baseUrlMap[link.platform] || 'https://'

// //         // Get only the username from the full URL
// //         const username = link.url?.replace(baseUrl, '') || ''

// //         const handleUsernameChange = (e) => {
// //           const fullUrl = baseUrl + e.target.value
// //           handleSocialLinkChange(index, 'url', fullUrl)
// //         }

// //         return (
// //           <Stack key={index} direction='row' spacing={2} alignItems='center' mb={1}>
// //             <Box width={40} display='flex' justifyContent='center' alignItems='center'>
// //               <i className={`${iconClass} text-xl`} />
// //             </Box>

// //             <TextField
// //               fullWidth
// //               size='small'
// //               placeholder='your_user_name'
// //               value={username}
// //               onChange={handleUsernameChange}
// //               InputProps={{
// //                 startAdornment: (
// //                   <InputAdornment position="start">
// //                     {baseUrl}
// //                   </InputAdornment>
// //                 )
// //               }}
// //             />
// //           </Stack>
// //         )
// //       })}

// //       {hasPermission("listing_add_listing:add") &&
// //         <Box mt={5}>
// //           <Button variant='contained' color='primary' onClick={handleSubmit}>
// //             Save Business
// //           </Button>
// //         </Box>
// //       }
// //     </Box>
// //   )
// // }
