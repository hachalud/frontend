import { useEffect, useState } from "react";
import axios from "axios";

export default function RequestStatus() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/transactions/member/${sessionStorage.getItem("user_id")}`)
      .then(res => setRequests(res.data));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Request Status</h2>

      <table className="w-full bg-white rounded-xl shadow">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Book</th>
            <th>Status</th>
            <th>Borrow Date</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.borrow_id} className="text-center border-t">
              <td className="p-2">{r.title}</td>
              <td>{r.status}</td>
              <td>{r.date_borrowed || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
