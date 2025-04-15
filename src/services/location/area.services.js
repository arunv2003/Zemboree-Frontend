import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const areaService = {
  addArea: async requestBody => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.post(`${BASE_URL}/location/add-area`, requestBody, { headers })
      return response.data
    } catch (error) {
      console.error('Error adding area:', error)
      throw error
    }
  },

  getAreas: async () => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.get(`${BASE_URL}/location/getall-area`, { headers })
      return response.data
    } catch (error) {
      console.error('Error getting area:', error)
      throw error
    }
  },

  updateArea: async (areaId, requestBody) => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.put(`${BASE_URL}/location/update-area/${areaId}`, requestBody, { headers })
      return response.data
    } catch (error) {
      console.error('Error updating area:', error)
      throw error
    }
  }

  // deleteCountry: async (areaId) => {

  // }
}

export default areaService
