import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const businessNatureService = {
  addBusinessNature: async requestBody => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
        // 'Content-Type': 'application/json'
      }

      const response = await axios.post(`${BASE_URL}/business-nature/add-nature`, requestBody, { headers })
      return response.data
    } catch (error) {
      console.error('Error adding business nature:', error)
      throw error
    }
  },

  getBusinessNatures: async () => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.get(`${BASE_URL}/business-nature/get-nature`, { headers })
      return response.data
    } catch (error) {
      console.error('Error getting business nature:', error)
      throw error
    }
  },

  getBusinessNatureById: async id => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.get(`${BASE_URL}/business-nature/get-natureById/${id}`, { headers })
      return response.data
    } catch (error) {
      console.error('Error getting business nature:', error)
      throw error
    }
  },

  updateBusinessNature: async (natureId, requestBody) => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
        // 'Content-Type': 'application/json'
      }

      const response = await axios.put(`${BASE_URL}/business-nature/update-nature/${natureId}`, requestBody, {
        headers
      })
      return response.data
    } catch (error) {
      console.error('Error updating business nature:', error)
      throw error
    }
  },

  deleteBusinessNature: async natureId => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.delete(`${BASE_URL}/business-nature/delete-nature/${natureId}`, { headers })
      return response.data
    } catch (error) {
      console.error('Error delete business nature:', error)
      throw error
    }
  }
}

export default businessNatureService
