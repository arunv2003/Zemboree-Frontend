import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_URL;

const interest = {
  createInterest: async (data) => {
    const token = sessionStorage.getItem("user_token");
    try {

      const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      }
      const response = await axios.post(`${BASE_URL}/interest/add-interest`, data, { headers })
      return response.data

    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);

      // Re-throw the original error with full Axios structure
      throw error;
    }
  },

  getInterest: async () => {

    const token = sessionStorage.getItem("user_token");

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      }

      const response = await axios.get(`${BASE_URL}/interest/get-interest`, { headers })
      return response.data
    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);

      // Re-throw the original error with full Axios structure
      throw error;
    }

  },

  deleteInterest: async (id) => {
    const token = sessionStorage.getItem("user_token");
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      }


      const response = await axios.delete(`${BASE_URL}/interest/delete-interest/${id}`, { headers })
      return response.data

    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      // Re-throw the original error with full Axios structure
      throw error;
    }
  },

  updateInterest: async (data) => {

    console.log(data)
    const id = data._id
    const token = sessionStorage.getItem("user_token");
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      }


      const response = await axios.put(`${BASE_URL}/interest//update-interest/${id}`,data,{headers})

      return response.data

    } catch (error) {
      console.error("API Error:", error.response?.data || error.message);
      // Re-throw the original error with full Axios structure
      throw error;
    }
  }



}

export default interest
