'use client'

import { useState } from 'react'
import { Box, Button, TextField, Typography, Stack, InputAdornment } from '@mui/material'
import { useUpdateListingFormContext } from '@/hooks/updateListingForm'
import manageBusinessService from '@/services/business/manageBusiness.service'
import { toast } from 'react-toastify'
import { useRouter, useParams } from 'next/navigation'

// ... (keep your existing imports and BASE_URL_MAP)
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
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    socialLinksData,
    handleSocialLinkChange,
    allData,
    imageData // Get imageData from context
  } = useUpdateListingFormContext()
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Check if we have any files to upload
      const hasNewFiles =
        imageData.businessImages.some(img => img.fileObject) ||
        imageData.logo?.fileObject ||
        imageData.coverImage?.fileObject;

      if (hasNewFiles) {
        // Handle as FormData for file uploads
        const formData = new FormData();

        // Append files
        imageData.businessImages.forEach((img, index) => {
          if (img.fileObject) {
            formData.append('businessImages', img.fileObject);
          }
        });

        if (imageData.logo?.fileObject) {
          formData.append('logo', imageData.logo.fileObject);
        }

        if (imageData.coverImage?.fileObject) {
          formData.append('coverImage', imageData.coverImage.fileObject);
        }

        // Append other data as JSON string
        const jsonData = {
          ...allData,
          socialLinksData,
          existingBusinessImages: imageData.businessImages
            .filter(img => !img.fileObject && img.url)
            .map(img => img.url),
          existingLogo: imageData.logo?.url && !imageData.logo.fileObject
            ? imageData.logo.url
            : undefined,
          existingCoverImage: imageData.coverImage?.url && !imageData.coverImage.fileObject
            ? imageData.coverImage.url
            : undefined
        };

        formData.append('data', JSON.stringify(jsonData));

        // Send FormData
        const res = businessId
          ? await manageBusinessService.updateBusiness(businessId, formData, true) // true for FormData
          : await manageBusinessService.addBusiness(formData, true);

        handleResponse(res);
      } else {
        // No files - send as regular JSON
        const payload = {
          ...allData,
          socialLinksData,
          businessImages: imageData.businessImages.map(img => ({
            url: img.url,
            status: img.status || 'PENDING'
          })),
          logo: imageData.logo ? {
            url: imageData.logo.url,
            status: imageData.logo.status || 'PENDING'
          } : undefined,
          coverImage: imageData.coverImage ? {
            url: imageData.coverImage.url,
            status: imageData.coverImage.status || 'PENDING'
          } : undefined
        };

        const res = businessId
          ? await manageBusinessService.updateBusiness(businessId, payload)
          : await manageBusinessService.addBusiness(payload);

        handleResponse(res);
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error(error.response?.data?.message || error.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResponse = (res) => {
    if (res.statusCode === 200 || res.statusCode === 201) {
      toast.success(res.message);
      router.push(`/en/apps/listing/all-listing`);
    } else {
      toast.error(res.message || "Something Went Wrong");
    }
  };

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

      <Box mt={5}>
        <Button
          variant='contained'
          color='primary'
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Processing...' : isUpdating ? 'Update Listing' : 'Save Listing'}
        </Button>
      </Box>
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

// const SOCIAL_OPTIONS = [
//   { label: 'Facebook', value: 'facebook', icon: 'tabler-brand-facebook', placeholder: 'your_user_name' },
//   { label: 'Twitter', value: 'twitter', icon: 'tabler-brand-twitter', placeholder: 'your_user_name' },
//   { label: 'Instagram', value: 'instagram', icon: 'tabler-brand-instagram', placeholder: 'your_user_name' },
//   { label: 'Linked In', value: 'linkedIn', icon: 'tabler-brand-linkedin', placeholder: 'your_user_name' },
//   { label: 'YouTube', value: 'youTube', icon: 'tabler-brand-youtube', placeholder: 'your_channel_id_or_username' },
//   { label: 'Pinterest', value: 'pinterest', icon: 'tabler-brand-pinterest', placeholder: 'your_user_name' }
// ];

// const BASE_URL_MAP = {
//   facebook: 'https://facebook.com/',
//   twitter: 'https://x.com/',
//   instagram: 'https://instagram.com/',
//   linkedIn: 'https://linkedin.com/',
//   youTube: 'https://www.youtube.com/',
//   pinterest: 'https://pinterest.com/'
// };

// export default function SocialLinksForm() {
//   const params = useParams()
//   const businessId = params?.id
//   const [isUpdating, setIsUpdating] = useState(!!businessId)

//   const {
//     socialLinksData, // This is the array: [{ platform, url, _id }, ...]
//     handleSocialLinkChange, // Function from context: (index, field, value) => void
//     allData, // Contains all form data including the socialLinksData
//   } = useUpdateListingFormContext()
//   const router = useRouter()

//   // State to hold the displayed usernames (derived from socialLinksData)
//   const [displayedUsernames, setDisplayedUsernames] = useState({});

//   // Effect to initialize displayedUsernames when socialLinksData from context changes
//   useEffect(() => {
//     const newDisplayedUsernames = {};
//     SOCIAL_OPTIONS.forEach(option => {
//       const existingLink = socialLinksData.find(link => link.platform === option.value);
//       // Ensure existingLink?.url is a string before attempting operations
//       const fullUrl = existingLink?.url || ''; // Safe access, defaults to empty string
//       const baseUrl = BASE_URL_MAP[option.value] || 'https://';

//       const username = fullUrl.startsWith(baseUrl) ? fullUrl.replace(baseUrl, '') : fullUrl;
//       newDisplayedUsernames[option.value] = username;
//     });
//     setDisplayedUsernames(newDisplayedUsernames);
//   }, [socialLinksData]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const finalSocialLinksData = socialLinksData
//         .filter(link => link.url != null && link.url.trim() !== '')
//         .map(link => ({
//           platform: link.platform,
//           url: link.url.trim(),
//         }));

//       const payload = {
//         ...allData,
//         socialLinksData: finalSocialLinksData,
//       };

//       console.log(payload, "payload for update");


//       let res;
//       if (businessId) {
//         res = await manageBusinessService.updateBusiness(businessId, payload);
//       } else {
//         res = await manageBusinessService.addBusiness(payload);
//       }

//       if (res.statusCode === 200 || res.statusCode === 201) {
//         toast.success(res.message);
//         router.push(`/en/apps/listing/all-listing`);
//       } else {
//         toast.error(res.message || "Something Went Wrong");
//       }
//     } catch (error) {
//       console.error('Error:', error);
//       const errorMessage = error.response?.data?.message || error.message || "Something went wrong";
//       toast.error(errorMessage);
//     }
//   };

//   const handleSocialLinkChange = (platformValue, newUsername) => {
//     const baseUrl = BASE_URL_MAP[platformValue] || 'https://';
//     const newFullUrl = newUsername ? `${baseUrl}${newUsername}` : '';

//     const indexToUpdate = socialLinksData.findIndex(link => link.platform === platformValue);

//     if (indexToUpdate !== -1) {
//       handleSocialLinkChange(indexToUpdate, 'url', newFullUrl);
//     } else {
//       console.warn(`Attempted to update a social platform (${platformValue}) not found in socialLinksData.`);
//       // If you want to dynamically add a new platform if not found,
//       // you would call an addSocialLink function from context here.
//       // E.g., addSocialLink({ platform: platformValue, url: newFullUrl, _id: '' });
//     }

//     setDisplayedUsernames(prev => ({
//       ...prev,
//       [platformValue]: newUsername,
//     }));
//   };

//   return (
//     <Box p={2} border='1px solid #ccc' borderRadius={2}>
//       <Typography variant='h6' mb={2}>
//         Social Links
//       </Typography>

//       {SOCIAL_OPTIONS.map((option) => {
//         const iconClass = option.icon || 'tabler-link';
//         const baseUrl = BASE_URL_MAP[option.value] || 'https://';
//         const currentUsername = displayedUsernames[option.value] || '';

//         return (
//           <Stack key={option.value} direction='row' spacing={2} alignItems='center' mb={1}>
//             <Box width={40} display='flex' justifyContent='center' alignItems='center'>
//               <i className={`${iconClass} text-xl`} />
//             </Box>

//             <TextField
//               fullWidth
//               size='small'
//               // label={option.label}
//               placeholder={option.placeholder || 'Enter username or full URL'}
//               value={currentUsername}
//               onChange={(e) => handleDisplayedUsernameChange(option.value, e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     {baseUrl}
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </Stack>
//         );
//       })}

//       <Box mt={5}>
//         <Button variant='contained' color='primary' onClick={handleSubmit}>
//           {isUpdating ? 'Update Listing' : 'Save Listing'}
//         </Button>
//       </Box>
//     </Box>
//   );
// }
