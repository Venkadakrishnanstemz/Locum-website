// api/apiClient.js
import axios from "axios";
import { getAccessToken } from "./auth";

const apiClient = axios.create({
    baseURL: "http://localhost:8000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach token automatically
apiClient.interceptors.request.use(
    (config) => {
        const token = getAccessToken();
        const excludedPaths = ["/auth/token/", "/auth/token/refresh/"];

        // Skip adding token if the request URL ends with any excluded path
        const shouldExclude = excludedPaths.some((path) =>
            config.url.endsWith(path)
        );

        if (!shouldExclude && token && token !== "undefined") {
            config.headers["Authorization"] = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);


export default apiClient;
