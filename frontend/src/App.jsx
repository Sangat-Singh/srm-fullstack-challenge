import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const submitData = async () => {
    const arr = input.split(",").map((item) => item.trim());

    const res = await fetch("https://srm-fullstack-challenge-64cn.onrender.com/bfhl", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data: arr }),
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #111827, #1e293b)",
        color: "white",
        fontFamily: "Arial, sans-serif",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "auto",
          background: "rgba(255,255,255,0.08)",
          padding: "35px",
          borderRadius: "20px",
          backdropFilter: "blur(12px)",
          boxShadow: "0 0 35px rgba(0,255,255,0.15)",
        }}
      >
        {/* Heading */}
        <h1
          style={{
            textAlign: "center",
            fontSize: "42px",
            marginBottom: "10px",
            fontWeight: "bold",
            background: "linear-gradient(90deg,#22d3ee,#3b82f6,#06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 0 25px rgba(34,211,238,0.35)",
            letterSpacing: "1px",
            lineHeight: "1.2",
          }}
        >
          SRM Full Stack Engineering Challenge
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#cbd5e1",
            fontSize: "18px",
            marginBottom: "28px",
          }}
        >
          Analyze hierarchical node structures instantly
        </p>

        {/* Textarea */}
        <textarea
          rows="6"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="A->B, A->C, B->D"
          style={{
            width: "100%",
            padding: "18px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            fontSize: "16px",
            background: "#020617",
            color: "white",
            resize: "none",
            boxSizing: "border-box",
          }}
        />

        {/* Button */}
        <button
          onClick={submitData}
          style={{
            marginTop: "20px",
            width: "100%",
            padding: "16px",
            border: "none",
            borderRadius: "12px",
            background: "linear-gradient(90deg,#06b6d4,#3b82f6)",
            color: "white",
            fontSize: "18px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Analyze Data
        </button>

        {/* Result */}
        {result && (
          <div
            style={{
              marginTop: "30px",
              background: "#020617",
              padding: "25px",
              borderRadius: "15px",
              overflowX: "auto",
              boxShadow: "0 0 20px rgba(59,130,246,0.15)",
            }}
          >
            <h2
              style={{
                color: "#22d3ee",
                marginBottom: "15px",
              }}
            >
              Analysis Result
            </h2>

            <pre
              style={{
                color: "#e2e8f0",
                fontSize: "15px",
                lineHeight: "1.6",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;