import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
});

// export const attachToken = (token) => {
//   console.log("Attaching token:", token);
//   if (token) {
//     api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
//     console.log("---Authorization header set to:", api.defaults.headers.common["Authorization"]);
//   } else {
//     delete api.defaults.headers.common["Authorization"];
//     console.log("Authorization header removed");
//   }
// };

api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
