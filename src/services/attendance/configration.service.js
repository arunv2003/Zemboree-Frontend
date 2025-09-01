import { updateConfig } from '@formkit/drag-and-drop'
import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const configService = {
  // CREATE CONFIG

addConfig: async requestBody => {
    const token = sessionStorage.getItem('user_token')
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.post(`${BASE_URL}/admin/attendance/createConfig`, requestBody, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },

   updateConfig: async (id, formData) => {
    const token = sessionStorage.getItem('user_token')
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }
      const response = await axios.put(`${BASE_URL}/admin/attendance/updateConfig/${id}`, formData, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },
  // UPDATE CONFIG
 }

export default configService
