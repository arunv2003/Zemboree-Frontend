import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const AuthService = {
  login: async requestBody => {
    try {
      // Send the POST request with the request body
      const response = await axios.post(`${BASE_URL}/users/login`, requestBody)

      return response.data
    } catch (error) {
      // console.error('Error fetching data:', error)
      throw error
    }
  },

  register: async values => {
    // const requestData = search ? { ...values, referral_id: search } : values;

    try {
      // Send the POST request with the request body
      const response = await axios.post(`${BASE_URL}/users/register`, values)

      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  getUser: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/users/user`, {
        headers: {
          // Authorization: `Bearer ${sessionStorage.getItem('user_token')}`,
          Authorization: `Bearer ${localStorage.getItem('user_token')}`,
          'Content-Type': 'application/json',
        },
      })
      return response.data
    } catch (error) {
      console.error('Error fetching user data:', error)
      throw error
    }
  },
  logoutUser: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/users/logout`, {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem('user_token')}`,
          'Content-Type': 'application/json',
        },
      })
      return response.data
    } catch (error) {
      console.error('Error fetching user data:', error)
      throw error
    }
  }
}

export default AuthService
