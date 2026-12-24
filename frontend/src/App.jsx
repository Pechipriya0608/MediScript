
import { useEffect, useState } from "react";

function App() {
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((response) => response.json())
      .then((data) => {
        setBackendStatus(data.status);
        setMessage(data.project + " Backend connected successfully!");
      })
      .catch(() => {
        setBackendStatus("Disconnected");
        setMessage("Cannot connect to backend.");
      });
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>MediScript</h1>
      <h2>Smart Prescription & Medicine Assistant</h2>

      <h3>Backend Status: {backendStatus}</h3>
      <p>{message}</p>
    </div>
  );
}

export default App;
