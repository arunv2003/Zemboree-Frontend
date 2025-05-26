import axios from 'axios'
import { toast } from 'react-toastify'

const BASE_URL = `${process.env.NEXT_PUBLIC_URL}/bug`
const token = sessionStorage.getItem('user_token')
const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
}
axios.defaults.headers.common['Authorization'] = headers.Authorization
const BugService = {
    
    getAllBugs: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/bugs`)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    addBug: async (values) => {
        try {
            const response = await axios.post(`${BASE_URL}/bug`, values)
             toast.success(response.data.message)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    updateBug: async (id, values) => {
        try {
            const response = await axios.put(`${BASE_URL}/bug/${id}`, values)
             toast.success(response.data.message)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    deleteBug: async (id) => {
        try {
            const response = await axios.delete(`${BASE_URL}/bug/${id}`)
             toast.success(response.data.message)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    getAllBugCategories: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/categories`)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    createBugCategory: async (values) => {
        try {
            const response = await axios.post(`${BASE_URL}/category`, values)
             toast.success(response.data.message)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    updateBugCategory: async (id, values) => {
        try {
            const response = await axios.put(`${BASE_URL}/category/${id}`, values)
             toast.success(response.data.message)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    },
    deleteBugCategory: async (id) => {
        try {
            const response = await axios.delete(`${BASE_URL}/category/${id}`)
             toast.success(response.data.message)
            return response.data
        } catch (error) {
            console.error('Error fetching data:', error)
            throw error
        }
    }
}

export default BugService
