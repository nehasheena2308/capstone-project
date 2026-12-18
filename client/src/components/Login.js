
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        try {
            const response = await axios.get(
                "http://localhost:5000/Users"
            );

            const user = response.data.find(
                (u) =>
                    u.email === email &&
                    u.password === password
            );

            if (user) {
                localStorage.setItem(
                    "loggedInUser",
                    JSON.stringify(user)
                );

                alert("Login successful");
                navigate("/dashboard");
            } else {
                alert("Invalid email or password");
            }

        } catch (error) {
            alert("Login failed. Check backend connection.");
        }
    };

    return (
        <div className="login-container">

            <h2>Medicine Reminder</h2>
            <h3>Login</h3>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>

            </form>

            <p>
                Don't have an account?
                <Link to="/register"> Register</Link>
            </p>

        </div>
    );
}

export default Login;
