import axios from "axios";

const API_URL = "http://localhost/perfume-store/backend/api/";

export const placeOrder = async (token, orderData) => {
  const res = await axios.post(`${API_URL}place_order.php`, orderData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
