import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_URL;

const CategoryBanner = {
    getBanner: async () => {
        const token = sessionStorage.getItem("user_token");
        const headers = {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
        };

        try {
            const response = await axios.get(`${BASE_URL}/admin-category-banner/get-all-category`, { headers });
            return response.data;
        } catch (error) {
            console.error(error);
        }
    },
}
export default CategoryBanner
