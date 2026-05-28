import axios from "axios";

const API_URL = "/ci3_project/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// AUTH API
export const authAPI = {
  login: (email, password) =>
    api.post("/auth/login", { email, password }),

  register: (name, email, password, password_confirmation) =>
    api.post("/auth/register", {
      name,
      email,
      password,
      password_confirmation,
    }),

  logout: () => api.post("/auth/logout"),

  me: () => api.get("/auth/me"),
};

// POSTS API (INI YANG ERROR TADI)
export const postsAPI = {
  getAll: (page = 1, perPage = 10) =>
    api.get(`/post?page=${page}&per_page=${perPage}`),

  getById: (id) =>
    api.get(`/post/${id}`),
};

export default api;