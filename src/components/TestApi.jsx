import { useState } from "react";

export default function TestApi() {
  const API_URL = import.meta.env.VITE_API_URL;
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("");

  async function testProfile() {
    try {
      const response = await fetch(`${API_URL}/api/user/profile`, {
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

  async function testBooks() {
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

  async function testBorrow() {
    try {
      const response = await fetch(`${API_URL}/api/borrow`, {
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
      <h2>Test API</h2>

      <div>
        <button onClick={testProfile}>Test /api/user/profile</button>
        <button onClick={testBooks}>Test /api/books</button>
        <button onClick={testBorrow}>Test /api/borrow</button>
      </div>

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