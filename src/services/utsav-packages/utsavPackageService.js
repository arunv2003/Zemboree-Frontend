import axios from 'axios'

const BASE_URL = process.env.NEXTAUTH_URL

const createUtsavPackage = {
    createPackage: async (formData) => {
        const token = sessionStorage.getItem('user_token')
        try {
            const headers = {
                Authorization: `Bearer ${token}`
            }
            const response = await axios.post(`${BASE_URL}/admin/user-form/createPackage`, formData, { headers })
            return response.data
        } catch (error) {
            console.error('Error creating new package', error)
            throw error
        }
    },

}





export default createUtsavPackage

