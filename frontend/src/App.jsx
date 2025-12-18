import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");

  const generateComponent = async () => {
    const res = await fetch("http://localhost:5000/generate-component", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ componentName: name }),
    });

    const data = await res.json();
    setCode(data.code);
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">MCP Component Generator</h1>
        <p className="subtitle">
          Generate clean React components instantly
        </p>

        <div className="input-group">
          <input
            className="input-box"
            placeholder="Component name (eg: ProfileCard)"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button className="generate-btn" onClick={generateComponent}>
            Generate
          </button>
        </div>
      </div>

      {code && (
        <div className="code-wrapper">
          <div className="code-header">Generated Code</div>
          <pre className="code-box">{code}</pre>
        </div>
      )}
    </div>
  );
}

export default App;
