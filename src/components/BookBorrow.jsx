import { useState } from "react";
import { Link, Navigate, useSearchParams } from "react-router-dom";
import { useUser } from "../contexts/UserProvider";

export default function BookBorrow() {
  const API_URL = import.meta.env.VITE_API_URL;
  const { user } = useUser();
  const [searchParams] = useSearchParams();

  const [bookId, setBookId] = useState(searchParams.get("bookId") || "");
  const [targetDate, setTargetDate] = useState("");
  const [message, setMessage] = useState("");

  async function submitBorrow() {
    const result = await fetch(`${API_URL}/api/borrow`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        bookId,
        targetDate,
      }),
    });

    if (result.ok) {
      const data = await result.json();
      setMessage(`Request created: ${data.requestStatus}`);
    } else {
      setMessage("Borrow request failed");
    }
  }

  if (user.role !== "USER") {
    return <Navigate to="/books" replace />;
  }

  return (
    <div>
      <h2>Borrow Book</h2>

      <div>
        <Link to="/books">Back to Books</Link>
        {" | "}
        <Link to="/logout">Logout</Link>
      </div>

      <div>
        <div>
          <label>Book ID: </label>
          <input
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
          />
        </div>
        <div>
          <label>Target Date: </label>
          <input
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
          />
        </div>
      </div>

      <button onClick={submitBorrow}>Submit Request</button>

      {message && <div>{message}</div>}
    </div>
  );
}