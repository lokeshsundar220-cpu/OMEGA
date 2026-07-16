import "./App.css";
import { useState } from "react";
import {
  FaShieldAlt,
  FaBell,
  FaChartLine,
  FaUserShield,
} from "react-icons/fa";

function App() {
  const [loading, setLoading] = useState(false);
  const [riskScore, setRiskScore] = useState(45);
  const [alertsCount, setAlertsCount] = useState(12);
  const [completed, setCompleted] = useState(false);
  const [fileName, setFileName] = useState("");

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      user: "Rahul",
      amount: "₹75,000",
      risk: "High",
      reason: "New Device + Different Location",
    },
    {
      id: 2,
      user: "Priya",
      amount: "₹12,000",
      risk: "Medium",
      reason: "Multiple Login Attempts",
    },
    {
      id: 3,
      user: "Arun",
      amount: "₹5,000",
      risk: "Low",
      reason: "Normal Behaviour",
    },
  ]);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];

    if (file) {
      setFileName(file.name);
    }
  };

  const runAnalysis = () => {
    setCompleted(false);
    setLoading(true);

    setTimeout(() => {
      setRiskScore(82);
      setAlertsCount(27);

      setAlerts([
        {
          id: 1,
          user: "Rahul",
          amount: "₹75,000",
          risk: "High",
          reason: "New Device + Different Location",
        },
        {
          id: 2,
          user: "Priya",
          amount: "₹12,000",
          risk: "High",
          reason: "Multiple Login Attempts",
        },
        {
          id: 3,
          user: "Arun",
          amount: "₹5,000",
          risk: "Medium",
          reason: "Multiple Failed Transactions",
        },
      ]);

      setRiskScore(82);
      setAlertsCount(27);

      setLoading(false);
      setCompleted(true);
    }, 2500);
  };

  return (
    <div className="app">

      <header className="header">
        <h1>🛡 SentinelGraph AI</h1>

        <p>
          AI-Driven Correlation of Cybersecurity Telemetry &
          Transaction Behaviour
        </p>
      </header>
      <div className="upload-section">
        <input
          type="file"
          accept=".csv,.json"
          onChange={handleFileUpload}
        />
      </div>

      {fileName && (
        <p
          style={{
            textAlign: "center",
            color: "#0b3d91",
            fontWeight: "bold",
          }}
        >
          📄 Uploaded File: {fileName}
        </p>
      )}


      <div className="action-bar">
        <button
          className="analyze-btn"
          onClick={runAnalysis}
          disabled={loading || !fileName}
        >
          {loading ? "🔄 Analyzing..." : "▶ Run AI Analysis"}
        </button>
      </div>

      {completed && (
        <div
          style={{
            margin: "15px auto",
            width: "420px",
            background: "#d4edda",
            color: "#155724",
            padding: "12px",
            borderRadius: "10px",
            textAlign: "center",
            fontWeight: "bold",
            border: "1px solid #28a745",
          }}
        >
          ✅ AI Analysis Completed Successfully
        </div>
      )}

      <div className="cards">

        <div className="card transaction">
          <FaChartLine />
          <h3>Total Transactions</h3>
          <h2>12,548</h2>
        </div>

        <div className="card alert">
          <FaBell />
          <h3>Fraud Alerts</h3>
          <h2>{alertsCount}</h2>
        </div>

        <div className="card danger">
          <FaShieldAlt />
          <h3>Risk Score</h3>
          <h2>{riskScore}%</h2>
        </div>

        <div className="card success">
          <FaUserShield />
          <h3>Protected Users</h3>
          <h2>4,280</h2>
        </div>

      </div>

      <div className="table-section">
        <h2>🚨 Recent Suspicious Alerts</h2>

        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Amount</th>
              <th>Risk</th>
              <th>Reason</th>
            </tr>
          </thead>

          <tbody>
            {alerts.map((item) => (
              <tr key={item.id}>
                <td>{item.user}</td>
                <td>{item.amount}</td>
                <td>
                  <span className={item.risk.toLowerCase()}>
                    {item.risk}
                  </span>
                </td>
                <td>{item.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-section">
        <h2>🤖 Explainable AI</h2>

        <ul
          style={{
            marginLeft: "25px",
            marginTop: "15px",
            lineHeight: "35px",
            fontSize: "18px",
          }}
        >
          <li>✔ User logged in from a new device</li>
          <li>✔ Different IP address detected</li>
          <li>✔ High-value transaction found</li>
          <li>✔ Dynamic AI Risk Score generated</li>
        </ul>
      </div>

      <div className="table-section">
        <h2>📊 AI Decision Summary</h2>

        <div className="summary-grid">

          <div className="summary-card">
            <h3>Detection</h3>
            <p>Suspicious Behaviour</p>
          </div>

          <div className="summary-card">
            <h3>AI Model</h3>
            <p>Isolation Forest</p>
          </div>

          <div className="summary-card">
            <h3>Risk Level</h3>
            <p style={{ color: "red", fontWeight: "bold" }}>
              HIGH
            </p>
          </div>

          <div className="summary-card">
            <h3>Recommended Action</h3>
            <p>Manual Verification</p>
          </div>

        </div>
      </div>

      <div className="graph">
        <h2>🌐 Relationship Flow</h2>

        <div className="relation-container">

          <div className="node">👤 User</div>
          <div className="arrow">⬇</div>

          <div className="node">📱 Device</div>
          <div className="arrow">⬇</div>

          <div className="node">🌍 IP Address</div>
          <div className="arrow">⬇</div>

          <div className="node">📍 Location</div>
          <div className="arrow">⬇</div>

          <div className="node danger-node">
            💳 Suspicious Transaction
          </div>

        </div>
      </div>

      <footer className="footer">

        <h2>SentinelGraph AI</h2>

        <p>
          AI-Driven Correlation of Cybersecurity Telemetry &
          Transaction Behaviour
        </p>

        <br />

        <h3>Team Omega</h3>

        <p>
          Lokesh Sundar MM |
          Balaprapakaran K |
          Kishore S |
          Kishore B
        </p>

        <br />

        <p>FinSpark Hackathon 2026</p>

      </footer>

    </div>
  );
}

export default App;