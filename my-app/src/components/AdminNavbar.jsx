import { Link } from "react-router-dom";

export default function AdminNavbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user || user.role !== "admin") return null;

  return (
    <nav className="bg-green-800 text-white p-4 flex justify-between">
      <div className="font-bold">👑 Admin Panel</div>
      <div className="space-x-4">
        <Link to="/admin" className="hover:text-yellow-300">Dashboard</Link>
        <Link to="/admin/update-items" className="hover:text-yellow-300">Update Items</Link>
        <Link to="/admin/orders" className="hover:text-yellow-300">Orders</Link>
        <Link to="/admin/customer-balance" className="hover:text-yellow-300">Customer Balance</Link>
        <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
      </div>
    </nav>
  );
}
