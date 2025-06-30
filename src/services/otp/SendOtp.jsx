import axios from "axios";
import { toast } from "react-toastify";
const BASE_URL = process.env.NEXT_PUBLIC_URL

const PhoneOtpService = {
    sendOtp: async (number) => {
        const phone = {
            phone: number
        }

        const token = sessionStorage.getItem("user_token");
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
            };

            const response = await axios.post(`${BASE_URL}/sms/send-otp`, phone, { headers });
            return response.data;
        } catch (error) {
            console.error('Error sending OTP:', error);
            toast.error(error.response?.data?.message);
            throw error;
        }
    },

    verifyOtp: async (number, otp) => {
        const phone = {
            phone: number,
            otp: otp
        }
        console.log('phone', phone)

        const token = sessionStorage.getItem("user_token");
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
            };

            const response = await axios.post(`${BASE_URL}/sms/verify-otp`, phone, { headers });
            return response.data;
        } catch (error) {
            console.error('Error verifying OTP:', error);
            toast.error(error.response?.data?.message);
            throw error;
        }
    },

    // Send sign otp for registration it checks vendor already exists or not

    sendSignUpOtp: async (number) => {
        const phone = {
            phone: number
        }

        const token = sessionStorage.getItem("user_token");
        try {
            const headers = {
                Authorization: `Bearer ${token}`,
            };

            const response = await axios.post(`${BASE_URL}/admin-business/send-otp`, phone, { headers });
            return response.data;
        } catch (error) {
            console.error('Error sending OTP:', error);
            toast.error(error.response?.data?.message);
            throw error;
        }
    }
}
export default PhoneOtpService;
