import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:8081/api/",
  withCredentials: true,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor to attach the token
instance.interceptors.request.use(
  (config) => {
    const userData = sessionStorage.getItem("userData");
    let token = "";
    if (userData) {
      try {
        token = JSON.parse(userData).jwt;
      } catch (e) {
        token = "";
      }
    }
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// The correct way to handle responses with an interceptor
instance.interceptors.response.use(
  (response) => {
    // response.data is already a parsed JavaScript object
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default instance;
