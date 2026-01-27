import axios from "axios";

const api = axios.create({
  //   baseURL: "http://127.0.0.1:8000/api/",
  baseURL: "https://hrms-backend-316y.onrender.com/api/",
});

export default api;
