"use client";

type TodoItemProps = {
  text: string;
  onDelete: () => void;
};

export function TodoItem({ text, onDelete }: TodoItemProps) {
  return (
    <li style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
      <span style={{ flex: 1 }}>{text}</span>
      <button type="button" onClick={onDelete} style={{ cursor: "pointer" }}>
        Delete
      </button>
    </li>
  );
}
