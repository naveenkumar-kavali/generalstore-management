// src/pages/CustomerBalance.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function CustomerBalance() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:5000/api/users")
            .then(res => setUsers(res.data))
            .catch(err => console.error("Error fetching users:", err));
    }, []);

    return (
        <div className="p-6 bg-green-50 min-h-screen">
            <h1 className="text-3xl font-bold text-green-800 mb-6">💰 Customer Balances</h1>

            {users.length === 0 ? (
                <p className="text-green-700">No users found.</p>
            ) : (
                <div className="bg-white rounded-xl shadow p-4">
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-green-100 text-left">
                                <th className="p-3">Profile</th>
                                <th className="p-3">Name</th>
                                <th className="p-3">Email</th>
                                <th className="p-3">Balance</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user._id} className="border-b hover:bg-green-50">
                                    <td className="p-3">
                                        {user.profilePic ? (
                                            <img
                                                src={user.profilePic}
                                                alt={user.firstName}
                                                className="w-10 h-10 rounded-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-10 h-10 rounded-full bg-green-200 flex items-center justify-center font-bold text-green-800">
                                                {user.firstName?.[0]}{user.lastName?.[0]}
                                            </div>
                                        )}
                                    </td>
                                    <td className="p-3 font-semibold">
                                        <Link to={`/admin/users/${user._id}`} className="text-green-700 hover:underline">
                                            {user.firstName} {user.lastName}
                                        </Link>
                                    </td>

                                    <td className="p-3">{user.email}</td>
                                    <td className="p-3 font-bold text-green-700">₹{user.balance || 0}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
