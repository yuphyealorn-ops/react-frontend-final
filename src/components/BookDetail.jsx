import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useUser } from "../contexts/UserProvider";

export function BookDetail() {
  const API_URL = import.meta.env.VITE_API_URL;
  const { id } = useParams();
  const { user } = useUser();

  const [book, setBook] = useState(null);
  const [message, setMessage] = useState("");

  async function loadBook() {
    const result = await fetch(`${API_URL}/api/books/${id}`, {
      method: "GET",
      credentials: "include",
    });

    if (result.ok) {
      const data = await result.json();
      setBook(data);
    } else {
      setMessage("Cannot load book");
    }
  }

  async function updateBook() {
    const result = await fetch(`${API_URL}/api/books/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(book),
    });

    if (result.ok) {
      setMessage("Book updated");
      loadBook();
    } else {
      setMessage("Update failed");
    }
  }

  async function deleteBook() {
    const result = await fetch(`${API_URL}/api/books/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    if (result.ok) {
      setMessage("Book deleted");
      loadBook();
    } else {
      setMessage("Delete failed");
    }
  }

  useEffect(() => {
    loadBook();
  }, [id]);

  if (user.role !== "ADMIN") {
    return <Navigate to="/books" replace />;
  }

  if (!book) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h2>Manage Book</h2>

      <div>
        <Link to="/books">Back to Books</Link>
        {" | "}
        <Link to="/logout">Logout</Link>
      </div>

      <div>
        <div>
          <label>Title: </label>
          <input
            value={book.title || ""}
            onChange={(e) => setBook({ ...book, title: e.target.value })}
          />
        </div>
        <div>
          <label>Author: </label>
          <input
            value={book.author || ""}
            onChange={(e) => setBook({ ...book, author: e.target.value })}
          />
        </div>
        <div>
          <label>Quantity: </label>
          <input
            value={book.quantity || ""}
            onChange={(e) => setBook({ ...book, quantity: e.target.value })}
          />
        </div>
        <div>
          <label>Location: </label>
          <input
            value={book.location || ""}
            onChange={(e) => setBook({ ...book, location: e.target.value })}
          />
        </div>
        <div>
          <label>Status: </label>
          <input
            value={book.status || ""}
            onChange={(e) => setBook({ ...book, status: e.target.value })}
          />
        </div>
      </div>

      <button onClick={updateBook}>Update</button>
      <button onClick={deleteBook}>Soft Delete</button>

      {message && <div>{message}</div>}
    </div>
  );
}