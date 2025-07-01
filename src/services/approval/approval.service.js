import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const approvalService = {
    listingApproval: async (businessId, requestBody) => {
        const token = sessionStorage.getItem('user_token')

        try {
            const headers = {
                Authorization: `Bearer ${token}`
                // 'Content-Type': 'application/json'
            }

            const response = await axios.put(`${BASE_URL}/admin/approval/status/${businessId}`, requestBody, { headers })
            return response.data
        } catch (error) {
            console.error('Error adding category:', error)
            throw error
        }
    },

    allImageApprove: async (businessId, requestBody) => {
        const token = sessionStorage.getItem('user_token')
        console.log(token, "token token");

        try {
            const headers = {
                Authorization: `Bearer ${token}`,
                // 'Content-Type': 'application/json'
            };
            console.log(headers, "headers headers");

            const response = await axios.put(`${BASE_URL}/admin/approval/all-image/${businessId}`, requestBody, { headers })
            console.log(response.data, "response.data");

            return response.data
        } catch (error) {
            console.error('Error adding category:', error)
            throw error
        }
    },

    updateBusinessImageStatus: async (imageId, requestBody) => {
        const token = sessionStorage.getItem('user_token')

        try {
            const headers = {
                Authorization: `Bearer ${token}`
                // 'Content-Type': 'application/json'
            }

            const response = await axios.put(`${BASE_URL}/admin/approval/image-status/${imageId}`, requestBody, { headers })
            return response.data
        } catch (error) {
            console.error('Error adding category:', error)
            throw error
        }
    },

    productApproval: async (productId, requestBody) => {
        const token = sessionStorage.getItem('user_token')

        try {
            const headers = {
                Authorization: `Bearer ${token}`
                // 'Content-Type': 'application/json'
            }

            const response = await axios.put(`${BASE_URL}/admin/approval/product-status/${productId}`, requestBody, { headers })
            return response.data
        } catch (error) {
            console.error('Error adding category:', error)
            throw error
        }
    },

    updateProductImageStatus: async (imageId, requestBody) => {
        const token = sessionStorage.getItem('user_token')

        try {
            const headers = {
                Authorization: `Bearer ${token}`
                // 'Content-Type': 'application/json'
            }

            const response = await axios.put(`${BASE_URL}/admin/approval/product-image-status/${imageId}`, requestBody, { headers })
            return response.data
        } catch (error) {
            console.error('Error adding category:', error)
            throw error
        }
    }

}

export default approvalService
