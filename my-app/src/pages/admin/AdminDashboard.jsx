// src/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  return (
    <div className="min-h-screen bg-green-100">
      {/* ✅ Greeting */}
      <div className="p-6 border-b border-green-300 bg-white shadow">
        <h1 className="text-3xl font-bold text-green-700">
          👑 Welcome Admin {user?.firstName} {user?.lastName}
        </h1>
        <p className="mt-2 text-lg text-green-800">
          Here you can manage users, products, and orders.
        </p>
      </div>

      {/* ✅ Show users */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4 text-green-800">Customers</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {users.map((u) => (
            <Link
              key={u._id}
              to={`/admin/users/${u._id}`}  // ✅ fixed (plural "users")
              className="p-4 bg-white shadow rounded hover:shadow-lg text-center"
            >
              {u.profilePic ? (
                <img
                  src={`http://localhost:5000${u.profilePic}`}
                  alt={`${u.firstName} ${u.lastName}`}
                  className="w-20 h-20 rounded-full mx-auto mb-2 object-cover"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-green-300 flex items-center justify-center text-xl font-bold mx-auto mb-2">
                  {u.firstName?.[0]}{u.lastName?.[0]}
                </div>
              )}
              <h3 className="font-semibold">
                {u.firstName} {u.lastName}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
