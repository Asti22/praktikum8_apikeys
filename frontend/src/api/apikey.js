import axios from "axios";

const API = "http://localhost:5000/api/apikey";

export const generateKey = (userId) =>
  axios.post(`${API}/generate/${userId}`);
