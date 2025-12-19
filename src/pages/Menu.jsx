import { useNavigate } from "react-router-dom";

export default function Menu({ activeMenu, setActiveMenu }) {
  const navigate = useNavigate();

  const menuItem = (key, label) => (
    <button
      onClick={() => setActiveMenu(key)}
      className={`w-full text-left px-4 py-2 rounded-lg ${
        activeMenu === key
          ? "bg-blue-600 text-white"
          : "hover:bg-gray-200"
      }`}
    >
      {label}
    </button>
  );

  return (
    <aside className="w-64 bg-white shadow-md min-h-[calc(100vh-60px)] p-4">
      <div className="flex flex-col gap-2">
        {menuItem("search", "Search Books")}
        {menuItem("apply", "Apply Rent")}
        {menuItem("status", "Request Status")}
        {menuItem("return", "Return Book")}

        <hr className="my-2" />

        <button
          onClick={() => navigate("/logout")}
          className="w-full text-left px-4 py-2 rounded-lg text-red-600 hover:bg-red-100"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
