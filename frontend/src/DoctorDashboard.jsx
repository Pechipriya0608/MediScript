import MedicalPortal from "./MedicalPortal";

export default function DoctorDashboard({ onLogout }) {
  return <MedicalPortal role="Doctor" onLogout={onLogout} />;
}