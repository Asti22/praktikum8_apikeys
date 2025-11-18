import axios from "axios";

const API = "http://localhost:5000/api/user";

export const createUserWithApiKey = (data) =>
  axios.post(`${API}/create`, data);
