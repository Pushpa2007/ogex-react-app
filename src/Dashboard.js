import React, { useEffect, useState } from "react";
import { getUser } from "./api";

export default function Dashboard({ token, onLogout }) {
  const [user, setUser] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let mounted = true;
    setErr("");
    getUser(token)
      .then((u) => {
        if (mounted) setUser(u);
      })
      .catch((e) => {
        setErr("Failed to fetch user info. Try logging in again.");
      });
    return () => {
      mounted = false;
    };
  }, [token]);

  function logout() {
    localStorage.removeItem("token");
    onLogout();
  }

  if (err)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          backgroundColor: "#f7f9fc",
        }}
      >
        <div
          style={{
            maxWidth: 400,
            width: "100%",
            padding: 30,
            textAlign: "center",
            background: "white",
            borderRadius: 10,
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <p style={{ color: "red", marginBottom: 20 }}>{err}</p>
          <button
            onClick={logout}
            style={{
              padding: "10px 20px",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: 5,
              cursor: "pointer",
            }}
          >
            Back to Login
          </button>
        </div>
      </div>
    );

  if (!user)
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          backgroundColor: "#f7f9fc",
        }}
      >
        <h3>Loading...</h3>
      </div>
    );

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f7f9fc",
      }}
    >
      <div
        style={{
          maxWidth: 400,
          width: "100%",
          padding: 30,
          textAlign: "center",
          background: "white",
          borderRadius: 10,
          boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2 style={{ marginBottom: 20 }}>Dashboard</h2>
        <p>
          Welcome, <b>{user.username}</b> ({user.email})
        </p>

        <button
          onClick={logout}
          style={{
            marginTop: 20,
            padding: "10px 20px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
