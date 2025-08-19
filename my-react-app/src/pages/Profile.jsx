import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { loginUser } from "../utils/api.js";

const Profile = () => {
  const { user, login, register, logout } = useContext(AuthContext);

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    console.log("Register data:", registerData); // Debug log
    
    if (registerData.password !== registerData.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }
    
    try {
      // Kiểm tra xem register function có tồn tại không
      if (!register) {
        setMessage("Register function not available");
        return;
      }
      
      const result = await register(
        registerData.name,
        registerData.email,
        registerData.password
      );
      
      console.log("Register result:", result); // Debug log
      setMessage("Đăng ký thành công. Hãy đăng nhập.");
      
      // Clear form after successful registration
      setRegisterData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      console.error("Register error:", err); // Debug log
      setMessage(err.response?.data?.message || err.message || "Lỗi đăng ký");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser(loginData);
      const token = res.data.token;
      
      // Sử dụng try-catch cho localStorage
      try {
        localStorage.setItem("token", token);
      } catch (storageError) {
        console.warn("Could not save to localStorage:", storageError);
      }

      // Gọi hàm login của context để set user
      login(token);

      if (res.data.user.role === "admin") {
        window.location.href = "/admin";
      } else {
        setMessage("Đăng nhập thành công");
      }
    } catch (err) {
      console.error("Login error:", err);
      setMessage(err.response?.data?.message || "Lỗi đăng nhập");
    }
  };

  return (
    <div className="py-10 px-4 min-h-screen bg-white mt-5">
      <h2 className="text-3xl font-semibold mb-8">Profile</h2>
      {message && <div className="text-red-500 mb-4">{message}</div>}
      {user && (
        <div className="mb-6 p-4 border border-green-400 rounded bg-green-50">
          <p><strong>Username:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <button
            onClick={logout}
            className="bg-gray-500 text-white px-3 py-1 rounded mt-2"
          >
            Logout
          </button>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Login Form */}
        <div className="border border-gray-300 rounded-xl p-6 shadow-lg bg-white">
          <h3 className="text-xl font-semibold mb-4">Login</h3>
          <form className="space-y-4" onSubmit={handleLogin}>
            <input
              type="email"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              autoComplete="email"
              required
            />
            <input
              type="password"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              autoComplete="current-password"
              required
            />
            <button
              type="submit"
              className="bg-orange-500 text-white px-4 py-2 rounded w-full"
            >
              Login
            </button>
          </form>
        </div>

        {/* Register Form */}
        <div className="border border-gray-300 rounded-xl p-6 shadow-lg bg-white">
          <h3 className="text-xl font-semibold mb-4">Register</h3>
          <form className="space-y-4" onSubmit={handleRegister}>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Username"
              value={registerData.name}
              onChange={(e) =>
                setRegisterData({ ...registerData, name: e.target.value })
              }
              autoComplete="username"
              required
            />
            <input
              type="email"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Email"
              value={registerData.email}
              onChange={(e) =>
                setRegisterData({ ...registerData, email: e.target.value })
              }
              autoComplete="email"
              required
            />
            <input
              type="password"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Password"
              value={registerData.password}
              onChange={(e) =>
                setRegisterData({ ...registerData, password: e.target.value })
              }
              autoComplete="new-password"
              required
            />
            <input
              type="password"
              className="w-full border border-gray-300 rounded px-3 py-2"
              placeholder="Confirm Password"
              value={registerData.confirmPassword}
              onChange={(e) =>
                setRegisterData({
                  ...registerData,
                  confirmPassword: e.target.value,
                })
              }
              autoComplete="new-password"
              required
            />
            <button
              type="submit"
              className="bg-orange-500 text-white px-4 py-2 rounded w-full"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;