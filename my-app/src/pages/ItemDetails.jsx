import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function ItemDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [item, setItem] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/items/${id}`)
      .then((res) => setItem(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!item) return <p className="p-6">Loading item...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded shadow">
      <img src={item.image} alt={item.name} className="w-full h-64 object-cover rounded mb-4" />
      <h2 className="text-2xl font-bold mb-2">{item.name}</h2>
      <p className="text-green-700 font-semibold mb-4">₹{item.price}</p>

      <div className="flex items-center gap-2 mb-4">
        <label className="font-semibold">Quantity:</label>
        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="w-16 border p-1 text-center"
        />
      </div>

      <button
        onClick={() => addToCart(item, quantity)}
        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
      >
        Add to Cart
      </button>
    </div>
  );
}
