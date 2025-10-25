import React, { useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost/perfume-store/backend/api/";

export default function OrderPage({ cart, user, onClose }) {
  const [details, setDetails] = useState({ name: "", address: "", city: "", postalcode: "" });
  const [payment, setPayment] = useState("cod");
  const [file, setFile] = useState(null);

  const handleOrder = async () => {
    if (!details.name || !details.address) return alert("Enter all details!");

    const formData = new FormData();
    formData.append("user_email", user.email);
    formData.append("name", details.name);
    formData.append("address", details.address);
    formData.append("city", details.city);
    formData.append("postalcode", details.postalcode);
    formData.append("payment", payment);
    formData.append("cart", JSON.stringify(cart));
    if (file) formData.append("screenshot", file);

    try {
      const res = await axios.post(`${API_BASE}place_order.php`, formData);
      alert(res.data.message);
      onClose();
    } catch (err) {
      alert("Server error!");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60">
      <div className="w-full max-w-md p-6 bg-white rounded-lg">
        <h2 className="mb-4 text-lg font-bold text-center">Place Order</h2>

        <input
          placeholder="Full Name"
          className="w-full p-2 mb-2 border rounded"
          onChange={(e) => setDetails({ ...details, name: e.target.value })}
        />
        <input
          placeholder="Address"
          className="w-full p-2 mb-2 border rounded"
          onChange={(e) => setDetails({ ...details, address: e.target.value })}
        />
        <input
          placeholder="City"
          className="w-full p-2 mb-2 border rounded"
          onChange={(e) => setDetails({ ...details, city: e.target.value })}
        />
        <input
          placeholder="Postal Code"
          className="w-full p-2 mb-2 border rounded"
          onChange={(e) => setDetails({ ...details, postalcode: e.target.value })}
        />

        <select
          className="w-full p-2 mb-2 border rounded"
          onChange={(e) => setPayment(e.target.value)}
        >
          <option value="cod">Cash on Delivery</option>
          <option value="online">Online (Upload Screenshot)</option>
        </select>

        {payment === "online" && (
          <input
            type="file"
            accept=".jpg,.png,.pdf"
            className="w-full p-2 mb-2 border rounded"
            onChange={(e) => setFile(e.target.files[0])}
          />
        )}

        <button
          onClick={handleOrder}
          className="w-full py-2 mt-2 text-white bg-green-600 rounded hover:bg-green-700"
        >
          Confirm Order
        </button>

        <button
          onClick={onClose}
          className="w-full py-2 mt-2 text-white bg-gray-600 rounded hover:bg-gray-700"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
