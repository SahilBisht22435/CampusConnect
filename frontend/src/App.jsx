import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Connecting to backend...");

  useEffect(() => {
    fetch("/api/health")
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch((error) => {
        console.error("Backend connection failed:", error);
        setMessage("Unable to connect to backend.");
      });
  }, []);

  return (
    <div>
      <h1>CampusConnect</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;