import MedicalPortal from "./MedicalPortal";

export default function ReceptionistDashboard({ onLogout }) {
  return <MedicalPortal role="Receptionist" onLogout={onLogout} />;
}