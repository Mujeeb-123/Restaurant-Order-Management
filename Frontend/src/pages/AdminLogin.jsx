import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    async function handleLogin(e) { 

        e.preventDefault();

        setError("");

        try {

            const response = await fetch(
                "http://127.0.0.1:8000/api/login/",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify({
                        username,
                        password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError("Invalid username or password.");
                return;
            }

            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);

            navigate("/admin/dashboard");

        } catch (error) {

            setError("Server error.");

            console.error(error);

        }

    }

    return (
        <div className="admin-login">

            <form className="login-box" onSubmit={handleLogin}>

                <h1>Admin Login</h1>

                <label>Username</label>

                <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                />

                <label>Password</label>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                />

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className="login-btn"
                >
                    Login
                </button>

            </form>

        </div>
    );
}

export default AdminLogin;