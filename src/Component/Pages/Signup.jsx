import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bgVideo from "/src/assets/My/twoV.mp4";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    cpassword: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    const isLogin = localStorage.getItem("isLogin");
    if (isLogin) navigate("/home");
  }, [navigate]);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Please enter name");
    if (!form.email.trim()) return setError("Please enter email");
    if (!form.email.includes("@")) return setError("Invalid email");
    if (!form.password.trim()) return setError("Please enter password");
    if (form.password.length < 6)
      return setError("Password min 6 characters");
    if (form.password !== form.cpassword)
      return setError("Passwords is not right");

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find((u) => u.email === form.email)) {
      return setError("User already exists");
    }

    users.push({
      name: form.name,
      email: form.email,
      password: form.password,
    });

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful! Please login");
    navigate("/login");
  };

  return (
    <div className="signup-page">
      <video className="signup-bg-video" autoPlay loop muted>
        <source src={bgVideo} type="video/mp4" />
      </video>

      <div className="signup-card">
        <h2 className="signup-heading">Create Account</h2>

        {error && <p className="signup-error-msg">{error}</p>}

        <form className="signup-form" onSubmit={submit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={change}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={change}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={change}
          />

          <input
            type="password"
            name="cpassword"
            placeholder="Confirm Password"
            value={form.cpassword}
            onChange={change}
          />

          <button className="signup-submit-btn" type="submit">
            Sign Up
          </button>
        </form>

        <p className="signup-footer-text">
          Already account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
