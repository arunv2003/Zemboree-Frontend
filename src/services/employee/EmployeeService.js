import axios from 'axios'

const BASE_URL = `${process.env.NEXT_PUBLIC_URL}/employee`
const token = sessionStorage.getItem('user_token')
const headers = {
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json'
}
axios.defaults.headers.common['Authorization'] = headers.Authorization
// import { toast } from 'react-toastify'

const EmployeeService = {
  createEmployee: async values => {
    try {
      const response = await axios.post(`${BASE_URL}/create-employee`, values)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  getAll: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/all-employees`)
      // toast.success(response.data.message)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
//   update: async (id, values) => {
//     try {
//       const response = await axios.put(`${BASE_URL}/employee/${id}`, values)
//       return response.data
//     } catch (error) {
//       console.error('Error fetching data:', error)
//       throw error
//     }
//   },
//   delete: async id => {
//     try {
//       const response = await axios.delete(`${BASE_URL}/employee/${id}`)
//       return response.data
//     } catch (error) {
//       console.error('Error fetching data:', error)
//       throw error
//     }
//   }
}

export default EmployeeService
