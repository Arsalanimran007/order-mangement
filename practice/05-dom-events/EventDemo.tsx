"use client";

import { useState } from "react";

export function EventDemo() {
  const [logs, setLogs] = useState<string[]>([]);

  function addLog(msg: string) {
    setLogs((prev) => [...prev.slice(-4), msg]);
  }

  return (
    <div style={{ border: "2px solid red", padding: "16px", fontSize: "14px" }}>
      <p><strong>DOM EVENTS — Bubbling & Delegation</strong></p>

      {/* Parent — event delegation */}
      <div
        style={{ marginTop: "12px", padding: "12px", background: "#fee", border: "1px dashed red" }}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.dataset.item) {
            addLog(`Parent caught: ${target.dataset.item} (delegation)`);
          } else {
            addLog("Parent clicked (direct)");
          }
        }}
      >
        <p style={{ marginBottom: "8px", color: "gray" }}>Parent div (click anywhere)</p>

        <button
          type="button"
          data-item="Button-A"
          style={{ marginRight: "8px", padding: "6px 12px", cursor: "pointer" }}
        >
          Button A
        </button>

        <button
          type="button"
          data-item="Button-B"
          style={{
            padding: "6px 12px",
            cursor: "pointer",
            background: "#dfd",
            border: "2px solid green",
          }}
          onClick={(e) => {
            e.stopPropagation();
            addLog("Button B — stopPropagation (parent nahi sunega)");
          }}
        >
          Button B (stops bubble)
        </button>
      </div>

      <div style={{ marginTop: "12px" }}>
        <p><strong>Event log:</strong></p>
        {logs.length === 0 && <p style={{ color: "gray" }}>Buttons click karo...</p>}
        {logs.map((log, i) => (
          <p key={i} style={{ margin: "4px 0", fontSize: "13px" }}>→ {log}</p>
        ))}
      </div>
    </div>
  );
}
