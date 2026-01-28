import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/magenta-logo.png";

const LoginPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const endpoint = isLogin ? "login" : "signup";
    
    try {
      const res = await fetch(`http://localhost:8001/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.detail || (isLogin ? "Invalid credentials" : "Signup failed"));
        return;
      }

      if (isLogin) {
        const data = await res.json();
        localStorage.setItem("token", data.access_token);
        if (typeof onLogin === "function") {
          onLogin();
        } else {
          window.location.reload();
        }
      } else {
        // Signup success - switch to login
        setIsLogin(true);
        setEmail("");
        setPassword("");
        setError("");
      }
    } catch (err) {
      setError("Server error. Try again.");
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center overflow-hidden transition-all duration-500 ${
      isLogin 
        ? "bg-gradient-to-br from-pink-50 via-white to-fuchsia-50" 
        : "bg-gradient-to-br from-slate-100 via-white to-indigo-50"
    }`}>
      <div className={`relative w-[900px] h-[520px] bg-white rounded-3xl shadow-2xl flex overflow-hidden border ${
        isLogin ? "border-fuchsia-200" : "border-indigo-200"
      }`}>
        
        {/* Animated Panel */}
        <motion.div
          animate={{ x: isLogin ? 0 : "100%" }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className={`absolute top-0 left-0 w-1/2 h-full flex flex-col items-center justify-center z-10 ${
            isLogin 
              ? "bg-gradient-to-br from-fuchsia-500 to-pink-500" 
              : "bg-gradient-to-br from-indigo-900 to-slate-800"
          }`}
          style={{
            borderRadius: isLogin ? "24px 150px 150px 24px" : "150px 24px 24px 150px",
          }}
        >
          <motion.div
            key={isLogin ? "loginPanel" : "signupPanel"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center px-8"
          >
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <img src={logo} alt="Magenta Logo" className="h-16" />
            </div>
            
            <h2 className="text-3xl font-bold text-white mb-3">
              {isLogin ? "Hello, Welcome!" : "Welcome Back!"}
            </h2>
            <p className={`mb-6 ${isLogin ? "text-pink-100" : "text-indigo-200"}`}>
              {isLogin ? "Don't have an account?" : "Already have an account?"}
            </p>
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
                setEmail("");
                setPassword("");
              }}
              className={`px-8 py-3 border-2 border-white text-white rounded-full font-semibold transition-all duration-300 ${
                isLogin 
                  ? "hover:bg-white hover:text-fuchsia-600" 
                  : "hover:bg-white hover:text-indigo-900"
              }`}
            >
              {isLogin ? "Register" : "Login"}
            </button>
          </motion.div>
        </motion.div>

        {/* Form - Right/Left Side */}
        <div className={`w-1/2 h-full flex flex-col items-center justify-center px-12 transition-all duration-500 ${isLogin ? "ml-auto" : "ml-0"}`}>
          <motion.div
            key={isLogin ? "loginForm" : "signupForm"}
            initial={{ opacity: 0, x: isLogin ? 50 : -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="w-full max-w-sm"
          >
            <h2 className={`text-3xl font-bold text-center mb-8 ${isLogin ? "text-fuchsia-600" : "text-indigo-900"}`}>
              {isLogin ? "Login" : "Sign Up"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={`w-full px-4 py-3 bg-gray-50 text-gray-800 rounded-lg border focus:outline-none transition ${
                  isLogin 
                    ? "border-fuchsia-200 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200" 
                    : "border-indigo-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200"
                } placeholder-gray-400`}
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`w-full px-4 py-3 bg-gray-50 text-gray-800 rounded-lg border focus:outline-none transition ${
                  isLogin 
                    ? "border-fuchsia-200 focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-200" 
                    : "border-indigo-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200"
                } placeholder-gray-400`}
              />

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <button
                type="submit"
                className={`w-full py-3 rounded-full font-semibold transition-all duration-300 shadow-md ${
                  isLogin
                    ? "bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white hover:from-fuchsia-600 hover:to-pink-600"
                    : "bg-gradient-to-r from-indigo-900 to-slate-800 text-white hover:from-indigo-800 hover:to-slate-700"
                }`}
              >
                {isLogin ? "Login" : "Sign Up"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
