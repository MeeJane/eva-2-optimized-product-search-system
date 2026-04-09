import axios from "axios";

const BASE_URL =
    window.location.hostname === "localhost"
        ? "http://127.0.0.1:8002/api"
        : "https://jasece07.pythonanywhere.com/api";

const api = axios.create({
    baseURL: BASE_URL,
});

export default api;