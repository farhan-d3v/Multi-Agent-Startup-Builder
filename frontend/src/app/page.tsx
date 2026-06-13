"use client";

import { useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState<{ idea: string; research: string; product: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/startup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ idea }),
        }
      );

      const data = await response.json();

      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: "2rem" }}>
      <h1>AI Startup Builder</h1>

      <textarea
        rows={5}
        style={{ width: "100%" }}
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="Enter your startup idea..."
      />

      <br />
      <br />

      <button onClick={generatePlan}>
        {loading ? "Generating..." : "Generate"}
      </button>

      {result && (
        <>
          <h2>Idea Analysis</h2>
          <pre>{result.idea}</pre>

          <h2>Market Research</h2>
          <pre>{result.research}</pre>

          <h2>Product Plan</h2>
          <pre>{result.product}</pre>
        </>
      )}
    </main>
  );
}