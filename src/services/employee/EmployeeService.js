import axios from 'axios'
import { toast } from 'react-toastify'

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
      const response = await axios.post(`${BASE_URL}/employee`, values)
      toast.success(response.data.message)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  getAll: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/employees`)
      // toast.success(response.data.message)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  updateEmployee: async (id, values) => {
    try {
      const response = await axios.put(`${BASE_URL}/employee/${id}`, values)
      toast.success(response.data.message)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  deleteEmployee: async id => {
    try {
      const response = await axios.delete(`${BASE_URL}/employee/${id}`)
      toast.success(response.data.message)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  // Swati sinha work here 
  getEmployeeDetailsByMobile: async (phone) => {
    try {
      const response = await axios.get(`${BASE_URL}/employee/employee`, {
        params: { phone }, // sends ?phone=1234567890
        headers: {
          Authorization: `Bearer YOUR_JWT_TOKEN_HERE`, // replace or inject token dynamically
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching employee by mobile:', error);
      throw error;
    }
  },

}

export default EmployeeService
