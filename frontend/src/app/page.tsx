"use client";

import { useState } from "react";

type StartupResult = {
  idea: string;
  research: string;
  product: string;
  review: string;
};

type HistoryItem = {
  id: string;
  idea: string;
};

export default function Home() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState<StartupResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // CALL BACKEND
  async function generateStartup() {
    if (!idea) return;

    setLoading(true);

    const res = await fetch("http://localhost:5000/api/startup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea }),
    });

    const data = await res.json();

    setResult(data.data);
    setLoading(false);
  }

  // LOAD HISTORY
  async function loadHistory() {
    const res = await fetch("http://localhost:5000/api/startup/history");
    const data = await res.json();
    setHistory(data);
    setShowHistory(true);
  }

  return (
    <div className="container">

      {/* HISTORY ICON */}
      <div className="historyIcon" onClick={loadHistory}>
        📜
      </div>

      {/* CENTER AREA */}
      <div className="centerBox">
        
        {!idea && !result && (
          <h1 className="title">STARTUP BUILDER</h1>
        )}

        <input
          className="input"
          placeholder="Enter your startup idea..."
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
        />

        <button className="btn" onClick={generateStartup}>
          {loading ? "Thinking..." : "Generate"}
        </button>
      </div>

      {/* RESULT SECTION */}
      {result && (
        <div className="resultBox">
          <h2>Idea Analysis</h2>
          <p>{result.idea}</p>

          <h2>Research</h2>
          <p>{result.research}</p>

          <h2>Product Plan</h2>
          <p>{result.product}</p>

          <h2>Review</h2>
          <p>{result.review}</p>
        </div>
      )}

      {/* HISTORY PANEL */}
      {showHistory && (
        <div className="historyPanel">
          <h3>History</h3>
          {history.map((item) => (
            <div key={item.id} className="historyItem">
              <p><b>Idea:</b> {item.idea}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}