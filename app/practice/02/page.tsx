import Link from "next/link";
import { TodoApp } from "@/practice/02-props-state/TodoApp";

export default function Practice02Page() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif", maxWidth: "400px" }}>
      <Link href="/" style={{ color: "gray", fontSize: "14px" }}>
        ← Home
      </Link>

      <h1 style={{ marginTop: "16px" }}>Chunk 2: Props & State</h1>
      <p style={{ color: "gray", fontSize: "14px" }}>
        Purple box — todos parent mein, TodoItem ko props se milte hain
      </p>

      <div style={{ marginTop: "24px" }}>
        <TodoApp />
      </div>

      <p style={{ marginTop: "24px", fontSize: "14px", color: "gray" }}>
        Notes: <code>practice/02-props-state/notes.md</code>
      </p>
    </div>
  );
}
