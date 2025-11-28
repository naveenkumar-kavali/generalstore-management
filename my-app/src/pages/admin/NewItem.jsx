import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function NewItem() {
  const navigate = useNavigate();
  const categories = [
    "Dry Fruits",
    "Cool Drinks",
    "Dairy Items",
    "Chocolates",
    "Biscuits",
    "Detergents",
    "Cereals",
    "Pooja",
    "Ice Creams",
    "Dish Cleaners",
  ];

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: ""
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/items", form);
      setMessage("✅ Item added successfully");
      setTimeout(() => navigate("/admin/update-items"), 1000);
    } catch (err) {
      setMessage("❌ Error adding item");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-green-700 mb-4">➕ Add New Item</h1>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md w-96 space-y-3"
      >
        <input
          type="text"
          name="name"
          placeholder="Enter item name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Enter price"
          value={form.price}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">-- Select Category --</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="image"
          placeholder="Enter image URL"
          value={form.image}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded"
        >
          Add Item
        </button>
        {message && <p className="mt-3 text-center text-sm">{message}</p>}
      </form>
    </div>
  );
}
