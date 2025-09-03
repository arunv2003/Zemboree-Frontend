import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const punchService = {
  punchIn: async requestBody => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.post(`${BASE_URL}/admin/attendance/punch-in`, requestBody, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },

  // /today
  getTodayStatus: async () => {
    try {
      const headers = {
        'Content-Type': 'application/json'
      }
      const response = await axios.get(`${BASE_URL}/admin/attendance/today`, { headers })
      return response.data
    } catch (error) {
      console.error('Error fetching punch logs:', error)
    }
  },

  
   getMyAttendance: async () => {
    try {
      const headers = {
        'Content-Type': 'application/json'
      }
      const response = await axios.get(`${BASE_URL}/admin/attendance/myAttendance`, { headers })
      return response.data
    } catch (error) {
      console.error('Error fetching punch logs:', error)
    }
  },

  getPunchLogs: async () => {
    try {
      const token = sessionStorage.getItem('user_token')
      if (!token) {
        throw new Error('No authentication token found')
      }

      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.get(`${BASE_URL}/attendance/logs`, { headers })

      if (response.data && response.data.data) {
        return response.data
      } else {
        throw new Error('Invalid response structure')
      }
    } catch (error) {
      console.error('Error fetching punch logs:', error)

      if (error.response) {
        const errorMessage = error.response.data?.message || 'Server error occurred'
        throw new Error(errorMessage)
      } else if (error.request) {
        throw new Error('Network error - please check your connection')
      } else {
        throw new Error(error.message || 'An unexpected error occurred')
      }
    }
  },

  getSinglePunch: async id => {
    const token = sessionStorage.getItem('user_token')
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }
      const response = await axios.get(`${BASE_URL}/attendance/${id}`, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },

  updatePunch: async (punchId, formData) => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.put(`${BASE_URL}/attendance/${punchId}`, formData, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },

  deletePunch: async id => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.delete(`${BASE_URL}/attendance/${id}`, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  }
}

export default punchService
