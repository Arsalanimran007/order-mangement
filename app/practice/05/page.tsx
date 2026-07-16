import Link from "next/link";
import { EventDemo } from "@/practice/05-dom-events/EventDemo";

export default function Practice05Page() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif", maxWidth: "450px" }}>
      <Link href="/" style={{ color: "gray", fontSize: "14px" }}>← Home</Link>
      <h1 style={{ marginTop: "16px" }}>Chunk 5: DOM & Events</h1>
      <p style={{ color: "gray", fontSize: "14px" }}>bubbling, delegation, stopPropagation</p>
      <div style={{ marginTop: "24px" }}>
        <EventDemo />
      </div>
    </div>
  );
}
