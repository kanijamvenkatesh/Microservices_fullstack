import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../api/authApi";
import { getCustomerByUsernameApi } from "../api/customerApi";
import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "USER"
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const login = async () => {
    try {
      // 🔹 STEP 1: check user exists
      const userRes = await getCustomerByUsernameApi(form.username);

      if (!userRes.data) {
        alert("User not found. Please signup.");
        navigate("/signup");
        return;
      }

      const customer = userRes.data;

      // 🔹 STEP 2: password check
      if (customer.password !== form.password) {
        alert("Invalid password");
        return;
      }

      const customerId = customer.id;

      // 🔴 ADMIN RULE
      if (form.role === "ADMIN" && customerId !== 1) {
        alert("Only Admin (customerId = 1) can login as ADMIN");
        return;
      }

      // 🔹 STEP 3: JWT login (UNCHANGED)
      const res = await loginApi({
        username: form.username,
        role: form.role
      });

      const token =
        typeof res.data === "string" ? res.data : res.data.token;

      // 🔹 STEP 4: save session
      localStorage.setItem("token", token);
      localStorage.setItem("username", customer.username);
      localStorage.setItem("userId", customerId);
      localStorage.setItem("customerId", customerId);
      localStorage.setItem(
        "role",
        customerId === 1 && form.role === "ADMIN" ? "ADMIN" : "USER"
      );

      console.log("Logged in customerId:", customerId);

      // 🔹 STEP 5: go home
      navigate("/home");

    } catch (err) {
      console.error(err);
      alert("Login failed. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Welcome Back 👋</h2>
        <p className="subtitle">Login to continue to MicroShop</p>

        <input
          name="username"
          placeholder="Enter username"
          className="input-box"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          className="input-box"
          onChange={handleChange}
        />

        <select
          name="role"
          className="input-box"
          value={form.role}
          onChange={handleChange}
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button className="login-btn" onClick={login}>
          Login
        </button>
      </div>
    </div>
  );
}
