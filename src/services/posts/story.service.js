import axios from "axios"
import { toast } from "react-toastify"

const BASE_URL = process.env.NEXT_PUBLIC_URL

const postsStoryService = {
    createStory: async (data) => {
        console.log(data, 'data to submit');
        const formData = new FormData();
        formData.append('description', data?.description || '');
        formData.append('chooseType', data?.chooseType || '');
        formData.append('chooseTypeId', data?.chooseTypeId || '');
        formData.append('locution', data?.locution || '');
        formData.append('locutionkm', data?.locutionkm || '');
        formData.append('status', data?.status || '');
        formData.append('latCoordinate', data?.latCoordinage|| '');
        formData.append('langCoordinate', data?.langCoordinagee|| '');


        console.log(data, 'data to submit');

        // Append image(s)
        if (Array.isArray(data?.images)) {
            data.images.forEach((image, index) => {
                formData.append('files', image); // use `'images[]'` if backend expects array
            });
        } else if (data?.images) {
            formData.append('files', data.images);
        }

        const token = sessionStorage.getItem('user_token');
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
                // Don't set Content-Type manually; Axios handles it for FormData
            };
            const response = await axios.post(`${BASE_URL}/post-data/story`, formData,
                { headers }
            );

            return response.data;
        } catch (error) {
            console.error('Error adding Keyword:', error)
            toast.error(error?.response?.data?.message)
            throw error
        }
    },


    getStory: async () => {
        const token = sessionStorage.getItem('user_token');
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            const response = await axios.get(`${BASE_URL}/post-data/story`, { headers });
            return response.data;
        } catch (error) {
            console.error('Error fetching stories:', error)
            toast.error(error?.response?.data?.message)
            throw error
        }
    },
    deleteStory: async (id) => {
        console.log(id, 'id to delete');
        const token = sessionStorage.getItem('user_token');
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            const response = await axios.delete(`${BASE_URL}/post-data/story/${id}`, { headers });
            return response.data;
        } catch (error) {
            console.error('Error deleting story:', error)
            toast.error(error?.response?.data?.message)
            throw error
        }
    },
}

export default postsStoryService
