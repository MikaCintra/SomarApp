import axios from "axios";
const base = 
    import.meta.env.MODE === "production"
        ?(import.meta.env.VITE_API_URL as string)
        : "/somar";

export const api = axios.create({
    baseURL: base,
    withCredentials: true,
})