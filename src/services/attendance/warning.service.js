import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const warningService = {
  addWarning: async requestBody => {
    const token = sessionStorage.getItem('user_token')
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.post(`${BASE_URL}/admin/attendance/createWarning`, requestBody, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },


  getWarning: async (params = {}) => {
    const token = sessionStorage.getItem('user_token')

    if (!token) {
      throw new Error('No authentication token found')
    }

    try {
      const response = await axios.get(`${BASE_URL}/admin/attendance/getWarnings`, {
        headers: {
          Authorization: `Bearer ${token}`
        },
        params: {
          ...params,
          global_view: true
        }
      })

      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch work shifts')
    }
  },

 

}

export default warningService
