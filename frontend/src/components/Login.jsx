import { useState } from "react";
import logo from "../assets/magenta-logo.png";
const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    console.log("Login attempt with:", email);
    
    try {
      console.log("Fetching http://localhost:8001/login...");
      const res = await fetch("http://localhost:8001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      console.log("Response status:", res.status);

      if (!res.ok) {
        setError("Invalid email or password");
        return;
      }

      const data = await res.json();
      console.log("Login successful, token received");

      // store JWT token
      localStorage.setItem("token", data.access_token);

      // login success → move to dashboard
      if (typeof onLogin === 'function') {
        onLogin();
      } else {
        // Fallback: reload page to trigger App.jsx to check token
        window.location.reload();
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Server error. Try again.");
    }
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
       {/* Logo */}
      <div className="flex justify-center mb-4">
        <img
          src={logo}
          alt="Company Logo"
          className="h-16"
        />
      </div>

      <h2 className="text-2xl font-bold text-center text-fuchsia-700 mb-6">
        Welcome Back
      </h2>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent transition"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-transparent transition"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p className="text-red-600 text-sm text-center">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white py-3 rounded-lg hover:from-fuchsia-700 hover:to-pink-700 transition font-semibold shadow-md"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
