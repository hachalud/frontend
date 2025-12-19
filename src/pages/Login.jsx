import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("member");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password,
        role,
      });

      setMessage(res.data.message);

      // Redirect based on role
      if (role === "member") {
        navigate("/customer-dashboard");  // Customer dashboard route
      } else if (role === "admin") {
        navigate("/admin-dashboard");     // Admin dashboard route
      }
    } catch (err) {
      setMessage("Invalid login credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-[380px] bg-white shadow-lg rounded-2xl p-6 flex flex-col gap-4">
        {/* Back to Landing Page */}
        <button
          onClick={() => navigate("/")}
          className="self-start text-blue-600 hover:underline"
        >
          &larr; Back to Home
        </button>

        <h2 className="text-2xl font-bold text-center mb-4">
          Book Rental System Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Login As</label>
            <select
              className="w-full mt-1 p-2 border rounded-xl"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="member">Customer</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium">Email / Username</label>
            <input
              type="text"
              className="w-full mt-1 p-2 border rounded-xl"
              placeholder="Enter email or username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              className="w-full mt-1 p-2 border rounded-xl"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {message && <p className="text-center text-sm text-red-500">{message}</p>}

          <button
            type="submit"
            className="w-full p-2 bg-blue-600 text-white rounded-xl"
          >
            Login
          </button>

          <p className="text-sm text-center mt-2">
            New user?{' '}
            <span
              className="text-green-600 cursor-pointer"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}