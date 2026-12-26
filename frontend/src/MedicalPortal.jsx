import { useState } from "react";
import "./MedicalPortal.css";

const modules = {
  Doctor: [
    ["Patients", "Review patient information.", "01"],
    ["Prescriptions", "Review and manage prescriptions.", "02"],
    ["Appointments", "View your consultation schedule.", "03"],
  ],
  Receptionist: [
    ["Patient Registration", "Create a new patient profile.", "01"],
    ["Appointments", "Coordinate appointment bookings.", "02"],
    ["Patient Records", "Find registered patient profiles.", "03"],
  ],
};

export default function MedicalPortal({ role, onLogout }) {
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState("");
  const [patientName, setPatientName] = useState("");
const [patientEmail, setPatientEmail] = useState("");
const [patientPassword, setPatientPassword] = useState("");
const [saving, setSaving] = useState(false);

async function registerPatient(e) {
  e.preventDefault();
  setSaving(true);
  setNotice("");

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        full_name: patientName,
        email: patientEmail,
        password: patientPassword,
      }),
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Registration failed.");

    setPatientName("");
    setPatientEmail("");
    setPatientPassword("");
    setShowForm(false);
    setNotice("Patient registered successfully.");
  } catch (err) {
    setNotice(err.message);
  } finally {
    setSaving(false);
  }
}

  function openModule(title) {
    setNotice("");
    if (title === "Patient Registration") {
      setShowForm(true);
    } else {
      setShowForm(false);
      setNotice(`${title} is not connected yet.`);
    }
  }

  return (
    <main className="mp-shell">
      <aside className="mp-sidebar">
        <div className="mp-brand">
          <span className="mp-cross" aria-hidden="true">+</span>
          <div><strong>MediScript</strong><small>Clinical workspace</small></div>
        </div>

        <div className="mp-nav-label">WORKSPACE</div>
        <button className="mp-nav active" onClick={() => {
          setShowForm(false);
          setNotice("");
        }}>Dashboard</button>

        {modules[role].map(([title]) => (
          <button className="mp-nav" key={title}
            onClick={() => openModule(title)}>{title}</button>
        ))}

        <div className="mp-sidebar-bottom">
          <small>{role} portal</small>
          <button className="mp-logout" onClick={onLogout}>Sign out</button>
        </div>
      </aside>

      <section className="mp-main">
        <div className="mp-top">
          <span>MediScript / {role} portal</span>
          <span className="mp-pill">{role} access</span>
        </div>

        <header className="mp-hero">
          <div>
            <div className="mp-eyebrow">CLINICAL WORKSPACE</div>
            <h1>{role} Dashboard</h1>
            <p>{role === "Doctor"
              ? "Your clinical tools and consultation workspace."
              : "Your front-desk workspace for patient coordination."}</p>
          </div>
          <span className="mp-hero-cross" aria-hidden="true">+</span>
        </header>

        <h2 className="mp-heading">Workspace tools</h2>
        <div className="mp-grid">
          {modules[role].map(([title, description, number]) => (
            <article className="mp-card" key={title}>
              <span className="mp-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <button className="mp-action" onClick={() => openModule(title)}>
                Open module <span aria-hidden="true">→</span>
              </button>
            </article>
          ))}
        </div>

        {notice && <p className="mp-notice" role="status">{notice}</p>}

        {showForm && (
          <form className="mp-form" onSubmit={registerPatient}>
  <h2>Register Patient</h2>
  <p>Create a new patient account in MediScript.</p>

  <div className="mp-fields">
    <label>
      Full Name
      <input
        type="text"
        placeholder="Enter patient full name"
        value={patientName}
        onChange={(e) => setPatientName(e.target.value)}
        required
      />
    </label>

    <label>
      Email Address
      <input
        type="email"
        placeholder="Enter patient email"
        value={patientEmail}
        onChange={(e) => setPatientEmail(e.target.value)}
        required
      />
    </label>

    <label>
      Password
      <input
        type="password"
        placeholder="Minimum 8 characters"
        value={patientPassword}
        onChange={(e) => setPatientPassword(e.target.value)}
        minLength={8}
        required
      />
    </label>
  </div>

  <div className="mp-actions">
    <button type="submit" disabled={saving}>
      {saving ? "Registering..." : "Register Patient"}
    </button>

    <button
      type="button"
      onClick={() => setShowForm(false)}
      disabled={saving}
    >
      Close Form
    </button>
  </div>
</form>
        )}
      </section>
    </main>
  );
}