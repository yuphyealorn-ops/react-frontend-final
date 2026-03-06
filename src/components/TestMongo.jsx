import { useState } from "react";

export default function TestMongo() {
  const API_URL = import.meta.env.VITE_API_URL;
  const [status, setStatus] = useState("");
  const [result, setResult] = useState("");

  async function testMongoConnection() {
    try {
      const response = await fetch(`${API_URL}/api/books`, {
        method: "GET",
        credentials: "include",
      });

      setStatus(`${response.status} ${response.statusText}`);

      const text = await response.text();
      setResult(text);
    } catch (error) {
      setStatus("Network Error");
      setResult(String(error));
    }
  }

  return (
    <div>
      <h2>Test Mongo</h2>

      <button onClick={testMongoConnection}>Test Mongo via /api/books</button>

      <div>
        <h3>Status</h3>
        <pre>{status}</pre>
      </div>

      <div>
        <h3>Response</h3>
        <pre>{result}</pre>
      </div>
    </div>
  );
}