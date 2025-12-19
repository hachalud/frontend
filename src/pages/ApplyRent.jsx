import { useState, useEffect } from "react";
import axios from "axios";

export default function ApplyRent() {
  const [books, setBooks] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/books")
      .then(res => setBooks(res.data.filter(b => b.status === "available")));
  }, []);

  const applyRent = async (isbn) => {
    try {
      const res = await axios.post("http://localhost:5000/api/transactions/rent", {
        isbn,
        member_id: sessionStorage.getItem("user_id"),
      });
      setMessage(res.data.message);
    } catch {
      setMessage("Failed to apply");
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Apply for Rent</h2>

      {message && <p className="text-green-600 mb-3">{message}</p>}

      <div className="grid md:grid-cols-3 gap-4">
        {books.map(book => (
          <div key={book.isbn} className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-bold">{book.title}</h3>
            <button
              className="mt-3 w-full bg-blue-600 text-white p-2 rounded-xl"
              onClick={() => applyRent(book.isbn)}
            >
              Apply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
