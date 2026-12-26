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
          <form className="mp-form" onSubmit={e => e.preventDefault()}>
            <h2>Register Patient</h2>
            <p>Patient details · Form preview (saving not connected)</p>
            <div className="mp-fields">
              <label>Full name<input required placeholder="Enter full name" /></label>
              <label>Email address<input required type="email" placeholder="Enter email" /></label>
            </div>
            <button className="mp-action" type="button"
              onClick={() => setShowForm(false)}>Close form</button>
          </form>
        )}
      </section>
    </main>
  );
}