// src/RefreshToken.js (or axios.js)
import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true, // for sending cookies
});

let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// ✅ Request Interceptor
instance.interceptors.request.use(
  async (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("🔐 Access token attached to request:", token);
    } else {
      console.log("⚠️ No access token found in localStorage.");
    }
    return config;
  },
  (error) => {
    console.error("❌ Request error before sending:", error);
    return Promise.reject(error);
  }
);

// ✅ Response Interceptor
instance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 & not already retried
    if (
      error.response &&
      error.response.status === 401 &&
      !originalRequest._retry
    ) {
      console.warn("⚠️ Received 401 Unauthorized. Attempting token refresh...");
      
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers["Authorization"] = "Bearer " + token;
            return instance(originalRequest);
          })
          .catch((err) => {
            return Promise.reject(err);
          });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        console.log("🔄 Sending refresh token request to /token/refresh...");
        const res = await instance.get("/token/refresh");

        const newToken = res?.data?.accessToken;

        if (!newToken) {
          console.error("❌ No access token found in refresh response!", res.data);
          throw new Error("Invalid refresh response: accessToken missing.");
        }

        console.log("✅ New access token received:", newToken);

        localStorage.setItem("token", newToken);
        instance.defaults.headers.common["Authorization"] = "Bearer " + newToken;

        processQueue(null, newToken);
        originalRequest.headers["Authorization"] = "Bearer " + newToken;
        return instance(originalRequest);
      } catch (err) {
        console.error("❌ Refresh token invalid or expired:", err);
        processQueue(err, null);
        localStorage.removeItem("token"); // clear any bad token
        window.location.href = "/login";
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default instance;
