"use client";

import { useState } from "react";

export function ClientCounter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ border: "2px solid green", padding: "16px" }}>
      <p><strong>CLIENT</strong></p>
      <p>Count: {count}</p>
      <button
        type="button"
        onClick={() => setCount(count + 1)}
        style={{ padding: "8px 16px", marginTop: "8px", cursor: "pointer" }}
      >
        + Add
      </button>
      <button
        type="button"
        onClick={() => setCount(count - 1)}
        style={{ padding: "8px 16px", marginTop: "8px", cursor: "pointer" }}
      >
        - Decrement
      </button>
    </div>
  );
}
