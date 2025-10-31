// src/api.js
const API_BASE = "http://localhost:8000";

export async function login(identifier, password) {
  const formData = new URLSearchParams();
  formData.append("username", identifier); // FastAPI expects `username`
  formData.append("password", password);

  const res = await fetch(`${API_BASE}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Login failed");
  }

  return res.json(); // returns { access_token, token_type }
}

export async function getUser(token) {
  const res = await fetch(`${API_BASE}/user`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }
  return res.json();
}
