import { OpenNotificationWithIcon } from "@/utils/OpenNotificationWithIcon";
import axios from "axios"
const baseURL = process.env.NEXT_PUBLIC_API_URL;

export const useApi = async (method, endpoint, header = {}, formData, slug = '') => {
    const url = slug ? `${baseURL}/api/user${endpoint}/${slug}` : `${baseURL}/api/user${endpoint}`
    try {
        const config = {
            method,
            url,
            data: formData,
            headers: {
                ...header,
                ...(method.toLowerCase() === 'get' && {
                    'Cache-Control': 'no-store',
                    'Pragma': 'no-cache',
                    'Expires': '0'
                })
            },
        };
        const response = await axios(config);
        return response?.data
    } catch (error) {
        if (error.response?.status === 401) {
            OpenNotificationWithIcon('error', 'Your token has expired please login again', 2)

            if (window.location.pathname !== '/signin') {
                window.location.href = '/signin';
            }

            throw error
        } else {
            throw error;
        }
    }
}