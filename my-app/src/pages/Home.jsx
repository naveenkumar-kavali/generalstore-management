import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [items, setItems] = useState([]);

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

  const trending = [
    { name: "Coke", price: 40 },
    { name: "Amul Butter", price: 50 },
    { name: "Parle-G", price: 10 },
  ];

  // Fetch items when a category is selected
  useEffect(() => {
    if (selectedCategory) {
      console.log("Fetching category:", selectedCategory);
      axios
        .get(
          `http://localhost:5000/api/items/category/${encodeURIComponent(
            selectedCategory
          )}`
        )
        .then((res) => {
          console.log("Response:", res.data);
          setItems(res.data);
        })
        .catch((err) => console.error(err));
    }
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-green-50 font-sans">
      

      {/* Search */}
      <div className="p-4 flex justify-center">
        <input
          type="text"
          placeholder="Search items..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xl p-3 border border-green-400 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-300 placeholder-green-500"
        />
      </div>

      {/* Categories */}
      <section className="p-4">
        <h2 className="text-2xl font-bold mb-6 text-green-800 animate-pulse">
          Shop by Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className="bg-green-100 p-5 rounded-xl shadow-lg cursor-pointer text-center font-semibold text-green-900 transform transition duration-500 hover:scale-105 hover:bg-green-200 hover:shadow-2xl"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Selected Category Items */}
      {selectedCategory && (
        <section className="p-4">
          <h2 className="text-2xl font-bold mb-6 text-green-800">
            {selectedCategory}
          </h2>
          {items.length === 0 ? (
            <p>No items available in this category.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {items.map((item) => (
  <Link
    to={`/item/${item._id}`}
    key={item._id}
    className="bg-white p-4 rounded shadow hover:shadow-lg transition block"
  >
    <img
      src={item.image}
      alt={item.name}
      className="w-full h-32 object-cover rounded mb-2"
    />
    <h3 className="font-bold">{item.name}</h3>
    <p className="text-green-700 font-semibold">₹{item.price}</p>
  </Link>
))}

            </div>
          )}
        </section>
      )}

      
    </div>
  );
}
