import { useState } from "react";
import "./App.css";
import DoctorDashboard from "./DoctorDashboard";
import ReceptionistDashboard from "./ReceptionistDashboard";
function MedicalIllustration() {
  return (
    <svg
      viewBox="0 0 420 420"
      className="medical-art"
      role="img"
      aria-label="Prescription clipboard, medical cross and capsules"
    >
      <circle cx="210" cy="210" r="175" fill="#C9E9EC" />
      <circle cx="210" cy="210" r="145" fill="#EAF8F8" />

      <g transform="rotate(-8 190 205)">
        <rect x="95" y="76" width="205" height="270"
          rx="20" fill="#176B80" />
        <rect x="108" y="90" width="179" height="242"
          rx="12" fill="#FFFFFF" />
        <rect x="151" y="64" width="92" height="40"
          rx="12" fill="#0F405A" />
        <path
          d="M140 147h58 M140 172h105 M140 198h105
             M140 224h72 M140 250h95"
          stroke="#80B8C5"
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>

      <g transform="translate(265 220) rotate(35)">
        <rect width="58" height="125" rx="29" fill="#0F8790" />
        <path d="M0 62V29a29 29 0 0 1 58 0v33Z" fill="#FFFFFF" />
        <path d="M15 26v20" stroke="#C9E9EC"
          strokeWidth="7" strokeLinecap="round" />
      </g>

      <circle cx="315" cy="105" r="38" fill="#087F8C" />
      <path d="M315 87v36 M297 105h36" stroke="white"
        strokeWidth="12" strokeLinecap="round" />
    </svg>
  );
}

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [session, setSession] = useState(null);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError(false);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (!data.token || !data.role) {
        throw new Error("Login response is missing the token or role.");
      }

      setSession({ token: data.token, role: data.role });
      setPassword("");
    } catch (err) {
      setError(true);
      setMessage(
        err.message === "Failed to fetch"
          ? "Check that the backend is running."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    setSession(null);
    setEmail("");
    setPassword("");
    setError(false);
    setMessage("");
  }
  if (session?.role === "doctor") {
  return <DoctorDashboard onLogout={handleLogout} />;
}
if (session?.role === "receptionist") {
  return <ReceptionistDashboard onLogout={handleLogout} />;
}

  if (session) {
    const roleName =
      session.role.charAt(0).toUpperCase() + session.role.slice(1);

    return (
      <main style={{
        minHeight: "100vh",
        background: "#EAF8F8",
        padding: "40px",
        color: "#0F405A",
        boxSizing: "border-box"
      }}>
        <h1>MediScript</h1>
        <h2>{roleName} Dashboard</h2>
        <p>Welcome to your dashboard.</p>
        <button type="button" onClick={handleLogout} style={{
          background: "#087F8C",
          color: "white",
          border: "none",
          borderRadius: "8px",
          padding: "12px 24px",
          cursor: "pointer"
        }}>
          Logout
        </button>
      </main>
    );
  }

  return (
    <main className="ms-login">
      <section className="ms-image">
        <MedicalIllustration />
      </section>

      <section className="ms-form-panel">
        <h1>MediScript</h1>
        <p>Sign in to your account.</p>

        <form onSubmit={handleLogin}>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </button>

          {message && (
            <p role="status" style={{
              color: error ? "#B42318" : "#08775E"
            }}>
              {message}
            </p>
          )}
        </form>
      </section>
    </main>
  );
}