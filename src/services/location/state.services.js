import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const stateService = {
  addState: async requestBody => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
        // 'Content-Type': 'multipart/form-data'
      }

      const response = await axios.post(`${BASE_URL}/location/add-state`, requestBody, { headers })
      return response.data
    } catch (error) {
      console.error('Error adding state:', error)
      throw error
    }
  },

  getStates: async () => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.get(`${BASE_URL}/location/getall-state`, { headers })
      return response.data
    } catch (error) {
      console.error('Error getting state:', error)
      throw error
    }
  },

  // get states by country id
  getStateById: async id => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.get(`${BASE_URL}/location/get-state/${id}`, { headers })
      return response.data
    } catch (error) {
      console.error('Error dalete state:', error)
      throw error
    }
  },

  updateState: async (stateId, requestBody) => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.put(`${BASE_URL}/location/update-state/${stateId}`, requestBody, { headers })
      return response.data
    } catch (error) {
      console.error('Error updating state:', error)
      throw error
    }
  },

  deleteState: async stateId => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.delete(`${BASE_URL}/location/delete-state/${stateId}`, { headers })
      return response.data
    } catch (error) {
      console.error('Error dalete state:', error)
      throw error
    }
  }
}

export default stateService
