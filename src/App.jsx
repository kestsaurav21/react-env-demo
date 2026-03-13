import { useEffect, useState } from "react";

function App() {
  const [apiUrl, setApiUrl] = useState("");

  useEffect(() => {
    const url = import.meta.env.VITE_API_BASE_URL;
    setApiUrl(url);
  }, []);

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>React Jenkins Deployment Demo</h1>
      <p>Backend API URL:</p>
      <h2>{apiUrl}</h2>
    </div>
  );
}

export default App;