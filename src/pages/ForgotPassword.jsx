import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { requestPasswordReset } from "../api/api"; // ✅ MUST MATCH api.js

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email");
      return;
    }

    try {
      setLoading(true);

      // ✅ Correct API call
      await requestPasswordReset(email);

      alert("OTP sent to your email");
      navigate("/login");
    } catch (error) {
      console.error("Forgot password error ❌", error);
      alert("Failed to send reset OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      <div className="flex-1 flex items-center justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-6 rounded-xl w-full max-w-md"
        >
          <h2 className="text-2xl font-semibold mb-4">Forgot Password</h2>

          <label className="block text-sm mb-2">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 px-3 py-2 rounded bg-gray-800 border border-gray-700"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-400 text-black py-2 rounded font-semibold"
          >
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>
      </div>

      <Footer />
    </div>
  );
}
