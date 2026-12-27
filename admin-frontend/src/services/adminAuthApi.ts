import axios from "axios";

const adminApi = axios.create({
  baseURL: import.meta.env.VITE_ADMIN_API_URL ?? "http://localhost:8081",
  headers: { "Content-Type": "application/json" },
});

export const ADMIN_TOKEN_KEY = "ceyloncompass_admin_token";

// හැම request එකකටම saved JWT token එක automatically attach කරනවා
adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem(ADMIN_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Token expire / invalid නම් clear කරනවා
adminApi.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
    return Promise.reject(err);
  }
);

export const loginAdmin = async (email: string, password: string) => {
  const { data } = await adminApi.post("/api/admin/auth/login", { email, password });
  if (data?.token) {
    localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
  }
  return data;
};

export const registerEmployee = async (payload: {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: string;
}) => {
  const { data } = await adminApi.post("/api/admin/auth/employee-register", payload);
  return data;
};

export const getAdminUsers = async () => {
  const { data } = await adminApi.get("/api/admin/users");
  return data;
};

export const approveEmployee = async (id: string) => {
  const { data } = await adminApi.patch(`/api/admin/users/${id}/approve`);
  return data;
};

export const updateUserStatus = async (id: string, active: boolean) => {
  const { data } = await adminApi.patch(`/api/admin/users/${id}/status`, { active });
  return data;
};

export default adminApi;