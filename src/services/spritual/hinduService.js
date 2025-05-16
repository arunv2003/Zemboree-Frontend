import axios from 'axios'

const BASE_URL = `${process.env.NEXT_PUBLIC_URL}/spritual/hindu`
const token = sessionStorage.getItem('user_token')
const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
}
axios.defaults.headers.common['Authorization'] = headers.Authorization

const hinduService = {
    createTemple: async (values) => {
        try {
            const response = await axios.post(`${BASE_URL}/temple`, values)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
}
