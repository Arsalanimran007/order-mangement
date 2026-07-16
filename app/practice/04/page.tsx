import Link from "next/link";
import { ArrayMethodsDemo } from "@/practice/04-es6-arrays/ArrayMethodsDemo";

export default function Practice04Page() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif", maxWidth: "450px" }}>
      <Link href="/" style={{ color: "gray", fontSize: "14px" }}>← Home</Link>
      <h1 style={{ marginTop: "16px" }}>Chunk 4: ES6 & Arrays</h1>
      <p style={{ color: "gray", fontSize: "14px" }}>map, filter, find, spread, destructuring</p>
      <div style={{ marginTop: "24px" }}>
        <ArrayMethodsDemo />
      </div>
    </div>
  );
}
