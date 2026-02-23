import axios from "axios";

export const getAxiosInstance = () => axios.create({
  baseURL: process.env.PUBLIC_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});