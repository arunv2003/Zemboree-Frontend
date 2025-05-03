import axios from 'axios'

const BASE_URL = `${process.env.NEXT_PUBLIC_URL}/employee/master`
const token = sessionStorage.getItem('user_token')
const headers = {
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
}
axios.defaults.headers.common['Authorization'] = headers.Authorization

const DesignationService = {
  create: async values => {
    try {
      const response = await axios.post(`${BASE_URL}/designation`, values)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  get: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/designation`)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  update: async (id, values) => {
    try {
      const response = await axios.put(`${BASE_URL}/designation/${id}`, values)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  delete: async id => {
    try {
      const response = await axios.delete(`${BASE_URL}/designation/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  }
}

export default DesignationService
