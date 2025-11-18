import axios from "axios";

const API = "http://localhost:5000/api/admin";

export const adminLogin = (data) => axios.post(`${API}/login`, data);
export const adminRegister = (data) => axios.post(`${API}/register`, data);
export const getAllUsers = (token) =>
  axios.get(`${API}/users`, { headers: { Authorization: `Bearer ${token}` } });
export const getAllApiKeys = (token) =>
  axios.get(`${API}/keys`, { headers: { Authorization: `Bearer ${token}` } });

export const deleteUser = (id, token) =>
  axios.delete(`${API}/user/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const deleteApiKey = (id, token) =>
  axios.delete(`${API}/key/${id}`, { headers: { Authorization: `Bearer ${token}` } });
