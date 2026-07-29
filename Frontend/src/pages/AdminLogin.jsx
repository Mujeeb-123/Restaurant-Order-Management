import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    function handleLogin(e) {
        e.preventDefault();

        if (username === "admin" && password === "admin123") {
            navigate("/admin/dashboard");
        } else {
            setError("Invalid username or password.");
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