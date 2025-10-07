// import axios from 'axios'

// const BASE_URL = process.env.NEXT_PUBLIC_URL

// const holidayService = {
//   addHoliday: async requestBody => {
//     const token = sessionStorage.getItem('user_token')
//     try {
//       const headers = {
//         Authorization: `Bearer ${token}`
//       }

//       const response = await axios.post(`${BASE_URL}/admin/attendance/createHoliday`, requestBody, { headers })
//       return response.data
//     } catch (error) {
//       throw error
//     }
//   },


//   getHoliday: async (params = {}) => {
//     const token = sessionStorage.getItem('user_token')

//     if (!token) {
//       throw new Error('No authentication token found')
//     }

//     try {
//       const response = await axios.get(`${BASE_URL}/admin/attendance/getAllHolidays`, {
//         headers: {
//           Authorization: `Bearer ${token}`
//         },
//         params: {
//           ...params,
//           global_view: true
//         }
//       })

//       return response.data
//     } catch (error) {
//       throw new Error(error.response?.data?.message || 'Failed to fetch work shifts')
//     }
//   },

//   updateHolidays: async (id, formData) => {
//     const token = sessionStorage.getItem('user_token')
//     try {
//       const headers = {
//         Authorization: `Bearer ${token}`
//       }
//       const response = await axios.put(`${BASE_URL}/admin/attendance/updateHoliday/${id}`, formData, { headers })
//       return response.data
//     } catch (error) {
//       throw error
//     }
//   },
//   deleteHoliday: async id => {
//   const token = sessionStorage.getItem('user_token')
//   try {
//     // const headers = { Authorization: `Bearer ${token}` }
//     const response = await axios.delete(`${BASE_URL}/admin/attendance/deleteHoliday/${id}`)
//     return response.data
//   } catch (error) {
//     // Throw a clean error message so frontend can show proper toast
//     throw error.response?.data || error
//   }
// }

// }

// export default holidayService
