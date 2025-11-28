import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([{ name: "", price: 0, quantity: 1 }]);

  // filters
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = () => {
    axios.get(`http://localhost:5000/api/users/${id}`)
      .then(res => setUser(res.data))
      .catch(err => console.error("Error fetching user:", err));
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = field === "price" || field === "quantity" ? Number(value) : value;
    setItems(newItems);
  };

  const addNewItemField = () => {
    setItems([...items, { name: "", price: 0, quantity: 1 }]);
  };

  const savePurchase = async () => {
    try {
      await axios.put(`http://localhost:5000/api/users/${id}/add-purchase`, { items });
      alert("✅ Purchase added!");
      fetchUser(); // refresh user with updated balance & history
      setItems([{ name: "", price: 0, quantity: 1 }]);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to update purchase");
    }
  };

  if (!user) return <p className="p-6">Loading user...</p>;

  // filter purchases
  let filteredPurchases = user.purchases || [];

  if (selectedDate) {
    filteredPurchases = filteredPurchases.filter(p => 
      new Date(p.date).toISOString().slice(0,10) === selectedDate
    );
  }

  if (selectedMonth) {
    filteredPurchases = filteredPurchases.filter(p => {
      const d = new Date(p.date);
      const monthYear = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`;
      return monthYear === selectedMonth;
    });
  }

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded-xl shadow">
      {/* Profile */}
      <div className="flex items-center gap-4 mb-6">
        {user.profilePic ? (
          <img src={user.profilePic} alt="Profile" className="w-16 h-16 rounded-full object-cover" />
        ) : (
          <div className="w-16 h-16 bg-green-200 rounded-full flex items-center justify-center font-bold text-xl text-green-800">
            {user.firstName?.[0]}{user.lastName?.[0]}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold">{user.firstName} {user.lastName}</h1>
          <p className="text-gray-600">{user.email}</p>
          <p className="font-semibold text-green-700">Balance: ₹{user.balance || 0}</p>
        </div>
      </div>

      {/* Add Purchases */}
      <h2 className="text-xl font-bold mb-4">🛒 Add Purchases</h2>
      {items.map((item, index) => (
        <div key={index} className="flex gap-2 mb-3">
          <input
            type="text"
            placeholder="Item name"
            value={item.name}
            onChange={(e) => handleItemChange(index, "name", e.target.value)}
            className="flex-1 border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Price"
            value={item.price}
            onChange={(e) => handleItemChange(index, "price", e.target.value)}
            className="w-24 border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Qty"
            value={item.quantity}
            onChange={(e) => handleItemChange(index, "quantity", e.target.value)}
            className="w-20 border p-2 rounded"
          />
        </div>
      ))}
      <button onClick={addNewItemField} className="bg-blue-500 text-white px-3 py-1 rounded mr-2">+ Add Item</button>
      <button onClick={savePurchase} className="bg-green-600 text-white px-4 py-2 rounded">Save Purchase</button>

      {/* Purchase History */}
      <h2 className="text-xl font-bold mt-8 mb-4">📜 Purchase History</h2>

      {/* Filters */}
      <div className="flex gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium">Filter by Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => { setSelectedDate(e.target.value); setSelectedMonth(""); }}
            className="border p-2 rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Filter by Month</label>
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => { setSelectedMonth(e.target.value); setSelectedDate(""); }}
            className="border p-2 rounded"
          />
        </div>
        <button
          onClick={() => { setSelectedDate(""); setSelectedMonth(""); }}
          className="self-end bg-gray-400 text-white px-3 py-1 rounded"
        >
          Clear
        </button>
      </div>

      {filteredPurchases.length === 0 ? (
        <p>No purchases found for selected filter.</p>
      ) : (
        <div className="space-y-4">
          {filteredPurchases.map((p, idx) => (
            <div key={idx} className="border rounded-lg p-4 shadow-sm bg-gray-50">
              <p className="font-semibold text-gray-700">
                {new Date(p.date).toLocaleString()}
              </p>
              <ul className="list-disc pl-6">
                {p.items.map((i, iIdx) => (
                  <li key={iIdx}>{i.name} - ₹{i.price} x {i.quantity}</li>
                ))}
              </ul>
              <p className="font-bold text-green-700 mt-2">Total: ₹{p.total}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
