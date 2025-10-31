import React, { useState } from "react";
import { login } from "./api";
import { Link, useNavigate } from "react-router-dom"; // import useNavigate

export default function Login({ onLogin }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate(); // initialize navigate

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");

    try {
      const data = await login(identifier, password);
      console.log("Login success data:", data);

      if (!data.access_token) {
        console.error("No token received from backend");
        setErr("Invalid response from server");
        return;
      }

      localStorage.setItem("token", data.access_token);
      onLogin(data.access_token); // update parent state

      // Redirect to dashboard
      navigate("/dashboard");

    } catch (e) {
      console.error("❌ Login failed:", e);
      setErr(e.message || "Login failed");
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: "auto", marginTop: 50 }}>
      <h2>Login</h2>
      {err && <div style={{ color: "red", marginBottom: 10 }}>{err}</div>}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 10 }}>
          <label>Username or Email</label><br />
          <input
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: 8 }}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: 10,
            background: "#007bff",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>

      <p style={{ marginTop: 10, textAlign: "center" }}>
        Don’t have an account?{" "}
        <Link to="/register" style={{ color: "#007bff", textDecoration: "none" }}>
          Register here
        </Link>
      </p>
    </div>
  );
}
