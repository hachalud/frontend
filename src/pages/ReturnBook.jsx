import { useEffect, useState } from "react";
import axios from "axios";

export default function ReturnBook() {
  const [borrowed, setBorrowed] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/transactions/borrowed/${sessionStorage.getItem("user_id")}`)
      .then(res => setBorrowed(res.data));
  }, []);

  const returnBook = async (borrow_id) => {
    const res = await axios.put(`http://localhost:5000/api/transactions/return/${borrow_id}`);
    setMessage(res.data.message);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Return Book</h2>

      {message && <p className="text-green-600 mb-3">{message}</p>}

      {borrowed.map(b => (
        <div key={b.borrow_id} className="bg-white p-4 mb-3 rounded-xl shadow flex justify-between">
          <span>{b.title}</span>
          <button
            className="bg-red-600 text-white px-4 py-1 rounded-xl"
            onClick={() => returnBook(b.borrow_id)}
          >
            Return
          </button>
        </div>
      ))}
    </div>
  );
}
