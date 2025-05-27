import axios from 'axios'
import { toast } from 'react-toastify'

const BASE_URL = `${process.env.NEXT_PUBLIC_URL}/spritual/hindu`
const token = sessionStorage.getItem('user_token')
const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
}
axios.defaults.headers.common['Authorization'] = headers.Authorization

const HinduService = {
    createTemple: async (values) => {
        try {
            const response = await axios.post(`${BASE_URL}/temple`, values)
            toast.success(response.data.message)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    updateTemple: async (id, values) => {
        try {
            const response = await axios.put(`${BASE_URL}/temple/${id}`, values)
            toast.success(response.data.message)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    getAllTemple: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/temples`)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    getTempleById: async (id) => {
        try {
            const response = await axios.get(`${BASE_URL}/temple/${id}`)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
}

export default HinduService
