import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function AdminUserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([{ name: "", price: 0, quantity: 1 }]);
  const [total, setTotal] = useState(0);

  // Fetch user info
  useEffect(() => {
    axios.get(`http://localhost:5000/api/users/${id}`)
      .then(res => setUser(res.data))
      .catch(err => console.error("Error fetching user:", err));
  }, [id]);

  // Recalculate total
  useEffect(() => {
    const sum = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(sum);
  }, [items]);

  // Add new row
  const addItemRow = () => {
    setItems([...items, { name: "", price: 0, quantity: 1 }]);
  };

  // Update item value
  const handleChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = field === "price" || field === "quantity" ? Number(value) : value;
    setItems(newItems);
  };

  // Submit purchase
 const handlePurchase = async () => {
  try {
    await axios.put(`http://localhost:5000/api/users/${id}/purchase`, {
      items,
      total
    });
    alert("✅ Purchase recorded & balance updated!");
    setItems([{ name: "", price: 0, quantity: 1 }]);
    setTotal(0);
    // refresh user balance + purchases
    const res = await axios.get(`http://localhost:5000/api/users/${id}`);
    setUser(res.data);
  } catch (err) {
    console.error("Error updating balance:", err);
  }
};


  if (!user) return <p className="p-6">Loading user details...</p>;

  return (
    <div className="p-6 bg-green-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        👤 {user.firstName} {user.lastName}
      </h1>

      <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
        {user.profilePic ? (
          <img src={user.profilePic} alt={user.firstName} className="w-16 h-16 rounded-full object-cover" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-green-200 flex items-center justify-center font-bold text-green-800 text-xl">
            {user.firstName?.[0]}{user.lastName?.[0]}
          </div>
        )}
        <div>
          <p className="text-lg font-semibold">{user.email}</p>
          <p className="text-green-700 font-bold">Balance: ₹{user.balance}</p>
        </div>
      </div>

      {/* Items Form */}
      <h2 className="text-xl font-bold mb-3">🛒 Add Items</h2>
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3">
            <input
              type="text"
              placeholder="Item name"
              value={item.name}
              onChange={(e) => handleChange(index, "name", e.target.value)}
              className="border p-2 rounded w-1/3"
            />
            <input
              type="number"
              placeholder="Price"
              value={item.price}
              onChange={(e) => handleChange(index, "price", e.target.value)}
              className="border p-2 rounded w-1/3"
            />
            <input
              type="number"
              placeholder="Qty"
              value={item.quantity}
              onChange={(e) => handleChange(index, "quantity", e.target.value)}
              className="border p-2 rounded w-1/3"
            />
          </div>
        ))}
      </div>

      <button
        onClick={addItemRow}
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg"
      >
        ➕ Add Another Item
      </button>


      {/* Total & Submit */}
      <div className="mt-6 p-4 bg-white shadow rounded-lg">
        <h3 className="text-xl font-bold">Total: ₹{total}</h3>
        <button
          onClick={handlePurchase}
          className="mt-3 bg-green-700 text-white px-6 py-2 rounded-lg hover:bg-green-800"
        >
          ✅ Record Purchase
        </button>
      </div>

     {/* Purchase History */}
<div className="mt-8 bg-white p-4 rounded-lg shadow">
  <h2 className="text-xl font-bold mb-3">📜 Purchase History</h2>

  {!user.purchases || user.purchases.length === 0 ? (
    <p className="text-green-700">No purchases recorded yet.</p>
  ) : (
    <div className="space-y-4">
      {user.purchases.map((purchase, idx) => (
        <div key={idx} className="border-b pb-3">
          <p className="font-semibold text-green-800">
            🗓 {new Date(purchase.date).toLocaleString()}
          </p>
          <ul className="list-disc list-inside ml-4">
            {purchase.items.map((it, i) => (
              <li key={i}>
                {it.name} — {it.quantity} × ₹{it.price} = ₹{it.price * it.quantity}
              </li>
            ))}
          </ul>
          <p className="font-bold mt-2">Total: ₹{purchase.total}</p>
        </div>
      ))}
    </div>
  )}
</div>


    </div>
  );
}
