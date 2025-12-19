import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCustomerApi } from "../api/customerApi";
import "../styles/login.css";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    name: "",      // ✅ added
    email: "",
    phone: "",     // ✅ added
    password: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const signup = async () => {
    try {
      if (!form.username || !form.name || !form.email || !form.phone || !form.password) {
        alert("All fields are required!");
        return;
      }

      await addCustomerApi(form);

      alert("Signup successful! Please login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Signup failed! Username may already exist.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Create Account 🛒</h2>
        <p className="subtitle">Join MicroShop today</p>

        <input
          name="username"
          placeholder="Username"
          className="input-box"
          onChange={handleChange}
        />

        <input
          name="name"
          placeholder="Full Name"
          className="input-box"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="input-box"
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone Number"
          className="input-box"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="input-box"
          onChange={handleChange}
        />

        <button className="login-btn" onClick={signup}>
          Sign Up
        </button>

        <p style={{ marginTop: "15px" }}>
          Already have an account?{" "}
          <span
            style={{ color: "#ff9900", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
