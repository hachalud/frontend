import { useEffect, useState } from "react";
import axios from "axios";

export default function SearchBooks() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Search Books</h2>

      <input
        type="text"
        placeholder="Search by title or author"
        className="w-full md:w-1/2 p-2 mb-4 border rounded-xl"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-3 gap-4">
        {filteredBooks.map(book => (
          <div key={book.isbn} className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold">{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>Status: {book.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
