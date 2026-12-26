import "./DoctorDashboard.css";

export default function ReceptionistDashboard({ onLogout }) {
  return (
    <main className="doctor-dashboard">
      <aside className="doctor-sidebar">
        <h2>MediScript</h2>
        <p>Reception Portal</p>
        <div className="doctor-active">Dashboard</div>
        <button type="button" onClick={onLogout}>Logout</button>
      </aside>

      <section className="doctor-content">
        <h1>Receptionist Dashboard</h1>
        <p>Manage front-desk activities.</p>

        <div className="doctor-cards">
          <article><h3>Patient Registration</h3><p>Register new patients.</p></article>
          <article><h3>Appointments</h3><p>Manage bookings.</p></article>
          <article><h3>Patient Records</h3><p>View patient details.</p></article>
        </div>
      </section>
    </main>
  );
}