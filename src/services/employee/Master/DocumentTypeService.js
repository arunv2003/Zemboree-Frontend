import axios from 'axios'

const BASE_URL = `${process.env.NEXT_PUBLIC_URL}/employee/master`
const token = sessionStorage.getItem('user_token')
const headers = {
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
}
axios.defaults.headers.common['Authorization'] = headers.Authorization
// import { toast } from 'react-toastify'

const DocumentTypeService = {
  create: async values => {
    try {
      const response = await axios.post(`${BASE_URL}/documenttype`, values)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  get: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/documenttype`)
      // toast.success(response.data.message)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  update: async (id, values) => {
    try {
      const response = await axios.put(`${BASE_URL}/documenttype/${id}`, values)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  delete: async id => {
    try {
      const response = await axios.delete(`${BASE_URL}/documenttype/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  }
}

export default DocumentTypeService
