// src/pages/Items.jsx
import { useState, useEffect, useContext } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Items() {
  const [items, setItems] = useState([]);
  const { addToCart } = useCart();

  // Fetch all items from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/items")
      .then((res) => setItems(res.data))
      .catch((err) => console.error("Error fetching items:", err));
  }, []);

  return (
    <div className="min-h-screen bg-green-50">
      

      <div className="p-6">
        <h1 className="text-3xl font-bold text-green-800 mb-6">🛍 All Items</h1>

        {items.length === 0 ? (
          <p className="text-green-700">No items available.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-32 object-cover rounded mb-3"
                />
                <h3 className="font-bold text-lg text-green-900">
                  {item.name}
                </h3>
                <p className="text-green-700 font-semibold mb-2">
                  ₹{item.price}
                </p>

                {/* Add to Cart Button */}
                <button
                  onClick={() => addToCart(item, 1)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
