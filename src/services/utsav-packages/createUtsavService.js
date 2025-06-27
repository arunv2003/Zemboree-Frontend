import axios from 'axios';


const BASE_URL = process.env.NEXT_PUBLIC_URL;

const createUtsavService = {
    createUtsav: async requestBody => {

        const token = sessionStorage.getItem('user_token');
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
            };
            const response = await axios.post(`${BASE_URL}/admin/user-form/`, requestBody, { headers });
            return response.data;
        } catch (error) {
            console.error('Error creating new utsav:', error);
            throw error;
        }
    },
};




export default createUtsavService;
