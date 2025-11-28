import { Link } from "react-router-dom";

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav className="bg-green-700 p-4 text-white flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🛒 General Store</h1>
      <div className="space-x-4">
        <Link to="/home" className="hover:text-yellow-300">Home</Link>
        <Link to="/items" className="hover:text-yellow-300">Items</Link>
        <Link to="/cart" className="hover:text-yellow-300">Cart</Link>
         <Link to="/account" className="hover:text-yellow-300">Your Account</Link> {/* ✅ New */}

        {!user ? (
          <>
            <Link to="/signup" className="hover:text-yellow-300">Sign Up</Link>
            <Link to="/login" className="hover:text-yellow-300">Login</Link>
          </>
        ) : (
          <>
            <span className="font-semibold">Hi, {user.firstName} {user.lastName}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
