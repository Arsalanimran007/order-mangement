// SERVER — "use client" nahi hai

export async function ServerUser() {
  const user = { name: "Arsalan", role: "Developer" };

  return (
    <div style={{ border: "2px solid blue", padding: "16px", marginBottom: "16px" }}>
      <p><strong>SERVER</strong></p>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}
