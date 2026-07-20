import axios from "axios";

const api = axios.create({
    // baseURL: "http://localhost:8000/api",
    baseURL: "http://172.20.20.39:8800/api",
    timeout: 30000,
    headers: {
        "Content-Type": "application/json"
    }
});

export default api;