import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import bgVideo from "/src/assets/My/oneV.mp4";

const Login = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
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

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find((u) => u.email === form.email);

        if (!user) {
            setError("User not found. Please signup first.");
            return;
        }

        if (user.password !== form.password) {
            setError("Invalid password");
            return;
        }
        localStorage.setItem("isLogin", "true");
        localStorage.setItem(
            "loggedUser",
            JSON.stringify({ name: user.name, email: user.email })
        );

        navigate("/home");
    };

    return (
        <div className="login-container">


                <video className="bg-video" autoPlay loop muted>
                    <source src={bgVideo} type="video/mp4" />
                </video>

            <h2>Welcome Back</h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit={submit}>
                <input type="email" name="email" placeholder="Email" value={form.email} onChange={change} required />

                <input type="password" name="password" placeholder="Password" value={form.password} onChange={change} required />

                <button type="submit">Login</button>
            </form>

            <p>Dont have an account?{" "}
                <span onClick={() => navigate("/signup")}>Signup</span>
            </p>
        </div>
    );
};

export default Login;
