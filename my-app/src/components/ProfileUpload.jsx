import { useState } from "react";
import axios from "axios";

export default function ProfileUpload({ userId, currentPic }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Please choose a file!");

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      const res = await axios.post(`http://localhost:5000/api/users/${userId}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Profile picture updated!");
      window.location.reload(); // refresh page to show new pic
    } catch (err) {
      console.error(err);
      alert("❌ Failed to upload");
    }
  };

  return (
    <div className="p-4 text-center">
      <img
        src={currentPic || "/default-avatar.png"}
        alt="Profile"
        className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button
        onClick={handleUpload}
        className="bg-green-600 text-white px-4 py-2 rounded mt-2"
      >
        Upload
      </button>
    </div>
  );
}
