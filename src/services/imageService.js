import axios from 'axios'

const BASE_URL = `${process.env.NEXT_PUBLIC_URL}/upload`
const token = sessionStorage.getItem('user_token')
const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
}
axios.defaults.headers.common['Authorization'] = headers.Authorization

const ImageService = {
    uploadImage: async (formData) => {
        try {
            const response = await axios.post(`${BASE_URL}/buffer`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            return response.data
        } catch (error) {
            console.error('Error uploading image:', error)
            throw error
        }
    },
    uploadMultipleImage: async (formData) => {
        try {
            const response = await axios.post(`${BASE_URL}/buffer-multiple`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
            return response.data
        } catch (error) {
            console.error('Error uploading image:', error)
            throw error
        }
    },
    deleteImage: async (imageId) => {
        try {
            const response = await axios.delete(`${BASE_URL}/delete/${imageId}`)
            return response.data
        } catch (error) {
            console.error('Error deleting image:', error)
            throw error
        }
    },
    markUsed: async (imageId) => {
        try {
            const response = await axios.delete(`${BASE_URL}/mark/${imageId}`)
            return response.data
        } catch (error) {
            console.error('Error marking image:', error)
            throw error
        }
    }
}

export default ImageService;
