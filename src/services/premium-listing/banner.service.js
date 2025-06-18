import axios from "axios"
import { toast } from "react-toastify"

const BASE_URL = process.env.NEXT_PUBLIC_URL
const token = sessionStorage.getItem('user_token');

const bannerService = {
    getCitys: async (state) => {
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            const response=await axios.get(`${BASE_URL}/location/state-city/${state}`,{headers})
            return(response.data)
        } catch (error) {
            console.error('Error adding post:', error);
            toast.error(error?.response?.data?.message || 'Failed to add post');
            throw error;
        }
    }


}
export default bannerService
