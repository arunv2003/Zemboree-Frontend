import axios from 'axios'

const BASE_URL = process.env.NEXT_PUBLIC_URL

const token = sessionStorage.getItem('user_token')
const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json'
}
axios.defaults.headers.common['Authorization'] = headers.Authorization

const TodoService = {
  getTodos: async () => {
    try {
      // Send the GET request to fetch todos
      const response = await axios.get(`${BASE_URL}/todo/get-all-todos`)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },

  addTodo: async data => {
    try {
      // Send the POST request with the request body
      const response = await axios.post(`${BASE_URL}/todo/add-todo`, data)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  updateTodo: async (id, data) => {
    try {
      const response = await axios.put(`${BASE_URL}/todo/update-todo/${id}`, data)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  },
  deleteTodo: async id => {
    try {
      const response = await axios.delete(`${BASE_URL}/todo/delete-todo/${id}`)
      return response.data
    } catch (error) {
      console.error('Error fetching data:', error)
      throw error
    }
  }
}

export default TodoService
