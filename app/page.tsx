export default function Home() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif", maxWidth: "500px" }}>
      <h1>Order Management — Practice</h1>
      <p style={{ color: "gray" }}>Frontend concepts + interview prep</p>

      <h2 style={{ marginTop: "24px", fontSize: "18px" }}>Concept Chunks</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <a href="/practice" style={linkStyle("#000")}>Chunk 1 — Server vs Client</a>
        <a href="/practice/02" style={linkStyle("purple")}>Chunk 2 — Props & State</a>
        <a href="/practice/04" style={linkStyle("orange")}>Chunk 4 — ES6 & Arrays</a>
        <a href="/practice/05" style={linkStyle("crimson")}>Chunk 5 — DOM & Events</a>
      </div>

      <h2 style={{ marginTop: "24px", fontSize: "18px" }}>Interview — Daily 10 Q</h2>
      <p style={{ fontSize: "14px", color: "gray" }}>
        Roz 10 questions. Folder kholo:{" "}
        <code style={{ fontSize: "12px" }}>practice/interview/day-XX.md</code>
      </p>
      <ul style={{ fontSize: "14px", lineHeight: "1.8" }}>
        {Array.from({ length: 10 }, (_, i) => (
          <li key={i}>
            Day {String(i + 1).padStart(2, "0")} —{" "}
            <code>practice/interview/day-{String(i + 1).padStart(2, "0")}.md</code>
          </li>
        ))}
      </ul>
      <p style={{ fontSize: "13px", color: "gray" }}>
        Day 11–30 plan: <code>practice/interview/topics-coverage.md</code>
      </p>
    </div>
  );
}

function linkStyle(bg: string) {
  return {
    padding: "10px 20px",
    background: bg,
    color: "white",
    textDecoration: "none" as const,
    borderRadius: "4px",
    textAlign: "center" as const,
  };
}
