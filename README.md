OGEX Auth Frontend

A simple React frontend for user registration and login using the OGEX FastAPI backend.
Provides user-friendly forms and real-time error feedback for validation and authentication.

Features:

    Register and Login forms

    Form validation with backend integration

    Display of detailed validation & error messages

    JWT-based authentication (stored temporarily)

    Navigation between Login and Register pages


⚙️ Environment Variables (optional)

You can create .env to store backend URL:

REACT_APP_API_BASE_URL=http://127.0.0.1:8000

🛠️ Setup Instructions
1️⃣ Install dependencies
npm install

2️⃣ Start development server
npm start


Frontend runs at 👉 http://localhost:3000

🔗 API Integration

All requests are sent to the FastAPI backend running on http://127.0.0.1:8000.

Example (in Register.js):

const res = await fetch("http://127.0.0.1:8000/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});

💬 Example Validation Message

Backend error example displayed to the user:

❌ password: String should have at least 8 characters

🧭 Pages
Page	Description
/register	Register new user
/login	Login with username or email
/dashboard	View user info after login