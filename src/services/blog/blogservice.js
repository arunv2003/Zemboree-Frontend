import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const blogService = {
  addBlog: async requestBody => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.post(`${BASE_URL}/blog/create-blogs`, requestBody, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },

  getBlog: async requestBody => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.get(`${BASE_URL}/blog/get-blog`, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },

  getSingleBlog: async id => {
    const token = sessionStorage.getItem('user_token')
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }
      const response = await axios.get(`${BASE_URL}/blog/get-single-blog/${id}`, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  },

  updateBlog: async (blogId, formData) => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.put(`${BASE_URL}/blog/updated-blog/${blogId}`, formData, { headers }) //error
      return response.data
    } catch (error) {
      throw error
    }
  },
  updateStatus: async (id, data) => {
    const token = sessionStorage.getItem('user_token')
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }
      const response = await axios.put(`${BASE_URL}/blog/status-update/${id}`, data, { headers }) //error
      return response.data
    } catch (error) {
      throw error
    }
  },

  deleteBlog: async id => {
    const token = sessionStorage.getItem('user_token')

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      }

      const response = await axios.delete(`${BASE_URL}/blog/blog-delete/${id}`, { headers })
      return response.data
    } catch (error) {
      throw error
    }
  }
}

export default blogService
