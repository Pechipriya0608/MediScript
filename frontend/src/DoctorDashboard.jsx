import "./DoctorDashboard.css";

export default function DoctorDashboard({ onLogout }) {
  return (
    <main className="doctor-dashboard">
      <aside className="doctor-sidebar">
        <h2>MediScript</h2>
        <p>Doctor Portal</p>
        <div className="doctor-active">Dashboard</div>
        <button onClick={onLogout}>Logout</button>
      </aside>

      <section className="doctor-content">
        <header>
          <h1>Doctor Dashboard</h1>
          <p>Welcome to your medical workspace.</p>
        </header>

        <div className="doctor-cards">
          <article><h3>Patients</h3><p>Patient records</p></article>
          <article><h3>Prescriptions</h3><p>Prescription management</p></article>
          <article><h3>Appointments</h3><p>Appointment schedule</p></article>
        </div>
      </section>
    </main>
  );
}