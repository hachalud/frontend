import { useNavigate } from "react-router-dom";

export default function CustomerHeader({ onToggleMenu }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  return (
    <header className="bg-white shadow-md px-4 py-3 flex items-center justify-between">
      
      {/* LEFT: Hamburger + Logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMenu}
          className="text-2xl font-bold focus:outline-none"
        >
          ☰
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xl">📚</span>
          <span className="font-bold text-lg">Book Rental</span>
        </div>
      </div>

      {/* CENTER: Title */}
      <h1 className="absolute left-1/2 transform -translate-x-1/2 text-base sm:text-lg font-semibold">
        Customer Dashboard
      </h1>

      {/* RIGHT: Logout */}
      <button
        onClick={handleLogout}
        className="text-red-600 font-medium hover:underline"
      >
        Logout
      </button>
    </header>
  );
}
