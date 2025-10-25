import axios from "axios";

const API_URL = "http://localhost/perfume-store/backend/api/";

export const registerUser = async (email, password) => {
  const res = await axios.post(`${API_URL}register.php`, { email, password });
  return res.data;
};

export const loginUser = async (email, password) => {
  const res = await axios.post(`${API_URL}login.php`, { email, password });
  return res.data;
};
