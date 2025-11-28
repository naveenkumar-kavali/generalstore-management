// src/pages/Account.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function Account() {
  const loggedInUser = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    password: "",
    profilePic: null,
  });
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (loggedInUser?._id) {
      axios
        .get(`http://localhost:5000/api/users/${loggedInUser._id}`)
        .then((res) => {
          setUser(res.data);
          setFormData({
            firstName: res.data.firstName || "",
            lastName: res.data.lastName || "",
            password: "",
            profilePic: null,
          });
        })
        .catch((err) => console.error("Error fetching user:", err));
    }
  }, [loggedInUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, profilePic: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleUpdate = async () => {
    try {
      const data = new FormData();
      data.append("firstName", formData.firstName);
      data.append("lastName", formData.lastName);
      if (formData.password) data.append("password", formData.password);
      if (formData.profilePic) data.append("profilePic", formData.profilePic);

      await axios.put(
        `http://localhost:5000/api/users/${loggedInUser._id}`,
        data,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      alert("✅ Profile updated successfully!");
      const res = await axios.get(`http://localhost:5000/api/users/${loggedInUser._id}`);


      setUser(res.data);
     
      


      localStorage.setItem("user", JSON.stringify(res.data));
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("❌ Failed to update profile");
    }
  };


  if (!user) return <p className="p-6">Loading account details...</p>;

  return (
    <div className="p-6 bg-green-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-800 mb-6">👤 Your Account</h1>

      {/* ✅ User Info */}
      <div className="bg-white p-4 rounded-xl shadow mb-6 flex items-center gap-4">
        {user.profilePic || preview ? (
          <img
            src={preview || `http://localhost:5000${user.profilePic}`}
            alt={user.firstName}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-green-200 flex items-center justify-center font-bold text-green-800 text-xl">
            {user.firstName?.[0]}{user.lastName?.[0]}
          </div>
        )}
        <div>
  <p className="text-lg font-semibold">
    {user.email || user.phone}
  </p>
  <p className="text-green-700 font-bold">Balance: ₹{user.balance}</p>
</div>

      </div>

      {/* ✅ Profile Update Form */}
      <div className="bg-white p-4 rounded-xl shadow mb-6">
        <h2 className="text-xl font-bold mb-3">✏️ Update Profile</h2>
        <div className="space-y-3">
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="First Name"
            className="border p-2 rounded w-full"
          />
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Last Name"
            className="border p-2 rounded w-full"
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="New Password (leave empty to keep same)"
            className="border p-2 rounded w-full"
          />
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="border p-2 rounded w-full"
          />
          <button
            onClick={handleUpdate}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
          >
            ✅ Save Changes
          </button>
        </div>
      </div>

      {/* ✅ Purchases */}
      <div className="mt-8 bg-white p-4 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-3">📜 Purchase History</h2>
        {user.purchases?.length === 0 ? (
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
                      {it.name} — {it.quantity} × ₹{it.price} = ₹
                      {it.price * it.quantity}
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
