import axios from "axios"
import { toast } from "react-toastify"

const BASE_URL = process.env.NEXT_PUBLIC_URL

const KeywordService = {
    addKeyword: async (data) => {
        console.log('data', data)
        const token = sessionStorage.getItem('user_token')
        try {
            const headers = {
                Authorization: `Bearer ${token}`
            }
            const response = await axios.post(`${BASE_URL}/keyword/add-keywords`, data, { headers })
            return response.data
        } catch (error) {
            console.error('Error adding Keyword:', error)
            toast.error(error?.response?.data?.message)
            throw error
        }
    },

    getKeyword: async () => {
        const token = sessionStorage.getItem('user_token')
        try {
            const headers = {
                Authorization: `Bearer ${token}`
            }

            const response = await axios.get(`${BASE_URL}/keyword/get-keywords`, { headers })
            return response.data
        } catch (error) {
            console.error('Error adding Keyword:', error)
            toast.error(error?.response?.data?.message)
            throw error
        }
    },

    getSingleKeyword: async (id) => {
        const token = sessionStorage.getItem('user_token')
        try {
            const headers = {
                Authorization: `Bearer ${token}`
            }

            const response = await axios.get(`${BASE_URL}/keyword/single-router/${id}`, { headers })
            return response.data

        } catch (error) {
            console.error('Error adding Keyword:', error)
            toast.error(error?.response?.data?.message)
            throw error
        }
    },

    deleteKeyword: async (id) => {
        console.log(id, 'sssss')
        const token = sessionStorage.getItem('user_token')
        try {
            const headers = {
                Authorization: `Bearer ${token}`
            }
            const response = await axios.delete(`${BASE_URL}/keyword/delete-keywords/${id}`, { headers })
            return response.data

        } catch (error) {
            console.error('Error adding Keyword:', error)
            toast.error(error?.response?.data?.message)
            throw error
        }
    },
    updateKeyword: async (keywordId, formData) => {

        const token = sessionStorage.getItem('user_token')
        try {
            const headers = {
                Authorization: `Bearer ${token}`
            }

            const response = await axios.put(`${BASE_URL}/keyword/update-keywords/${keywordId}`, formData, { headers })
            return response.data
        } catch (error) {
            console.error('Error adding Keyword:', error)
            toast.error(error?.response?.data?.message)
            throw error
        }

    }
}

export default KeywordService
