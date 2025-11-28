import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function UpdateItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/items").then((res) => setItems(res.data));
  }, []);

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold text-green-700">🛠 Manage Items</h1>
        <Link
          to="/admin/items/new"
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          ➕ Add Item
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <Link
            key={item._id}
            to={`/admin/items/${item._id}`}
            className="bg-white p-4 rounded shadow text-center hover:bg-green-100"
          >
            <img src={item.image} alt={item.name} className="w-24 h-24 mx-auto mb-2" />
            <p className="font-bold">{item.name}</p>
            <p>₹{item.price}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
