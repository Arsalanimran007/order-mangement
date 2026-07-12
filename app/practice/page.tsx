import { ClientCounter } from "@/practice/01-server-vs-client/ClientCounter";
import { ServerUser } from "@/practice/01-server-vs-client/ServerUser";

export default function PracticePage() {
  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif", maxWidth: "400px" }}>
      <a href="/" style={{ color: "gray", fontSize: "14px" }}>← Home</a>

      <h1 style={{ marginTop: "16px" }}>Chunk 1: Server vs Client</h1>
      <p style={{ color: "gray", fontSize: "14px" }}>
        Neeche 2 boxes — blue = Server, green = Client
      </p>

      <div style={{ marginTop: "24px" }}>
        <ServerUser />
        <ClientCounter />
      </div>
    </div>
  );
}
