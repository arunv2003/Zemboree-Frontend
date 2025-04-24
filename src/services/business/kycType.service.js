import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const kycTypeService = {
  addKycType: async requestBody => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
        // 'Content-Type': 'application/json'
      }

      const response = await axios.post(`${BASE_URL}/kyc-type/add-kyc`, requestBody, { headers })
      return response.data
    } catch (error) {
      console.error('Error adding kyc type:', error)
      throw error
    }
  },

  getKycTypes: async () => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.get(`${BASE_URL}/kyc-type/get-kyc`, { headers })
      return response.data
    } catch (error) {
      console.error('Error getting kyc type:', error)
      throw error
    }
  },

  //   getKycTypeById: async id => {
  //     const token = sessionStorage.getItem('user_token')

  //     try {
  //       const headers = {
  //         Authorization: `Bearer ${token}`,
  //         'Content-Type': 'application/json'
  //       }

  //       const response = await axios.get(`${BASE_URL}/business-nature/get-natureById/${id}`, { headers })
  //       return response.data
  //     } catch (error) {
  //       console.error('Error getting business nature:', error)
  //       throw error
  //     }
  //   },

  updateKycType: async (kycId, requestBody) => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
        // 'Content-Type': 'application/json'
      }

      const response = await axios.put(`${BASE_URL}/kyc-type/update-kyc/${kycId}`, requestBody, {
        headers
      })
      return response.data
    } catch (error) {
      console.error('Error updating kyc type:', error)
      throw error
    }
  },

  deleteKycType: async kycId => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }

      const response = await axios.delete(`${BASE_URL}/kyc-type/delete-kyc/${kycId}`, { headers })
      return response.data
    } catch (error) {
      console.error('Error delete business nature:', error)
      throw error
    }
  }
}

export default kycTypeService
