import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "../contexts/UserProvider";

export default function Books() {
  const API_URL = import.meta.env.VITE_API_URL;
  const { user } = useUser();

  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [form, setForm] = useState({
    title: "",
    author: "",
    quantity: "",
    location: "",
  });
  const [message, setMessage] = useState("");

  async function loadBooks() {
    const result = await fetch(
      `${API_URL}/api/books?title=${encodeURIComponent(title)}&author=${encodeURIComponent(author)}`,
      {
        method: "GET",
        credentials: "include",
      }
    );

    if (result.ok) {
      const data = await result.json();
      setBooks(data);
    } else {
      setMessage("Cannot load books");
    }
  }

  async function createBook() {
    const result = await fetch(`${API_URL}/api/books`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(form),
    });

    if (result.ok) {
      setMessage("Book created");
      setForm({
        title: "",
        author: "",
        quantity: "",
        location: "",
      });
      loadBooks();
    } else {
      setMessage("Create failed");
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div>
      <h2>Books</h2>

      <div>
        <Link to="/logout">Logout</Link>
        {" | "}
        <Link to="/books">Books</Link>
        {user.role === "USER" && (
          <>
            {" | "}
            <Link to="/borrow">Borrow</Link>
          </>
        )}
      </div>

      <hr />

      <div>
        <h3>Search</h3>
        <input
          placeholder="Search by title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Search by author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <button onClick={loadBooks}>Search</button>
      </div>

      {user.role === "ADMIN" && (
        <div>
          <h3>Create Book</h3>
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            placeholder="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
          />
          <input
            placeholder="Quantity"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />
          <input
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
          <button onClick={createBook}>Create</button>
        </div>
      )}

      {message && <div>{message}</div>}

      <hr />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Quantity</th>
            <th>Location</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book._id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.quantity}</td>
              <td>{book.location}</td>
              <td>{book.status}</td>
              <td>
                {user.role === "ADMIN" && (
                  <Link to={`/books/${book._id}`}>Manage</Link>
                )}
                {user.role === "USER" && book.status === "ACTIVE" && (
                  <Link to={`/borrow?bookId=${book._id}`}>Borrow</Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}