import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function EditItem() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
  });
  const [message, setMessage] = useState("");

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

  // Fetch item details
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/items/${id}`)
      .then((res) => setForm(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Update item
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(
        `http://localhost:5000/api/items/${id}`,
        form
      );
      setMessage(res.data.message);
      setTimeout(() => navigate("/admin/update-items"), 1000);
    } catch (err) {
      setMessage("❌ Error updating item");
    }
  };

  // Delete item
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        const res = await axios.delete(`http://localhost:5000/api/items/${id}`);
        alert(res.data.message);
        navigate("/admin/update-items");
      } catch (err) {
        alert("❌ Error deleting item");
      }
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4 text-green-700">✏️ Edit Item</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Item Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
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
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Update Item
        </button>
      </form>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        className="w-full mt-4 bg-red-600 text-white p-2 rounded hover:bg-red-700"
      >
        🗑️ Delete Item
      </button>

      {message && (
        <p className="mt-3 text-center text-sm text-green-600">{message}</p>
      )}
    </div>
  );
}
