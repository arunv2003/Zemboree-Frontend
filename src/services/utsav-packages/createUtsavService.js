// src/services/utsav-packages/createUtsavService.js
import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const createUtsavService = {
  createOrder: async requestBody => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.post(`${BASE_URL}/admin/user-form/createOrder`, requestBody, {
        headers
      })

      return response.data
    } catch (error) {
      console.error('Error creating new utsav:', error)
      throw error?.response?.data || { message: 'Something went wrong while creating the order' }
    }
  }
}

export default createUtsavService
