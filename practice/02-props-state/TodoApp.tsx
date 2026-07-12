"use client";

import { useState } from "react";
import { TodoItem } from "./TodoItem";

export function TodoApp() {
  const [todos, setTodos] = useState<string[]>([]);
  const [input, setInput] = useState("");

  function addTodo() {
    if (!input.trim()) return;
    setTodos([...todos, input.trim()]);
    setInput("");
  }

  function deleteTodo(index: number) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div style={{ border: "2px solid purple", padding: "16px" }}>
      <p><strong>PROPS + STATE</strong> — state parent mein, props children ko</p>

      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Naya todo..."
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="button" onClick={addTodo} style={{ cursor: "pointer", padding: "8px 12px" }}>
          Add
        </button>
      </div>

      <ul style={{ marginTop: "16px", paddingLeft: "20px" }}>
        {todos.length === 0 && (
          <p style={{ color: "gray", fontSize: "14px" }}>Koi todo nahi — ek add karo</p>
        )}
        {todos.map((text, index) => (
          <TodoItem
            key={index}
            text={text}
            onDelete={() => deleteTodo(index)}
          />
        ))}
      </ul>
    </div>
  );
}
