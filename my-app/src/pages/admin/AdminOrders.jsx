// src/pages/AdminOrders.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminOrders() {
    const [orders, setOrders] = useState([]);

    // fetch orders
    useEffect(() => {
        axios
            .get("http://localhost:5000/api/orders")
            .then((res) => setOrders(res.data))
            .catch((err) => console.error("Error fetching orders:", err));
    }, []);

    // update status
    const updateStatus = async (id, newStatus) => {
        try {
            const res = await axios.put(`http://localhost:5000/api/orders/${id}/status`, {
                status: newStatus,
            });

            setOrders((prev) =>
                prev.map((order) => (order._id === id ? { ...order, status: res.data.status } : order))
            );
        } catch (err) {
            console.error("Error updating status:", err);
            alert("❌ Failed to update order status");
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">📦 Latest Orders</h1>
            {orders.length === 0 ? (
                <p>No orders yet.</p>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div
                            key={order._id}
                            className="border rounded p-4 shadow bg-white"
                        >
                            <h2 className="font-semibold text-lg">
                                👤 {order.user ? `${order.user.firstName} ${order.user.lastName}` : "Unknown User"}
                            </h2>

                            <p className="text-sm text-gray-500">
                                📧 {order.user?.email}
                            </p>

                            <p className="text-sm text-gray-500">
                                ⏰ {new Date(order.createdAt).toLocaleString()}
                            </p>
                            <p className="text-green-700 font-semibold mt-2">
                                Total: ₹{order.totalPrice}
                            </p>

                            {/* Status Dropdown */}
                            <div className="flex items-center gap-2 mt-2">
                                <label className="font-medium">Status:</label>
                                <select
                                    value={order.status}
                                    onChange={(e) => updateStatus(order._id, e.target.value)}
                                    className="border rounded px-2 py-1"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Processing">Processing</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>

                            {/* Order items */}
                            <ul className="list-disc list-inside mt-2">
                                {order.items.map((item, idx) => (
                                    <li key={idx}>
                                        {item.name} × {item.quantity} — ₹
                                        {item.price * item.quantity}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
