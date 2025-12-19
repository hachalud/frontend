import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    sessionStorage.clear();   // clear session
    navigate("/");            // redirect to landing page
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <p className="text-lg font-medium">Logging out...</p>
    </div>
  );
}
