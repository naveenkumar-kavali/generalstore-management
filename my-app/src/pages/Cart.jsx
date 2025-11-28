import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, clearCart } = useCart();

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price);
    const qty = Number(item.quantity);
    return sum + price * qty;
  }, 0);

  const placeOrder = async () => {
  try {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (!token || !user) {
      alert("User not logged in");
      return;
    }

    const res = await axios.post(
      "http://localhost:5000/api/orders",
      {
        userId: user._id, // ✅ Send user id explicitly
        items: cart,
        total,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("✅ Order placed!");
    clearCart();
    
  } catch (err) {
    console.error("❌ Order error:", err.response?.data || err.message);
    alert("❌ Failed to place order");
  }
};


  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p>No items in your cart.</p>
      ) : (
        <div className="bg-white shadow rounded-lg p-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex justify-between border-b py-2 text-lg"
            >
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>₹{Number(item.price) * Number(item.quantity)}</span>
            </div>
          ))}

          <h2 className="font-bold text-xl mt-4">Total: ₹{total}</h2>

          <button
            onClick={placeOrder}
            className="bg-green-600 text-white px-6 py-2 rounded-lg mt-4 hover:bg-green-700 transition"
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}
