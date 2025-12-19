import { useState } from "react";
import CustomerHeader from "./CustomerHeader";
import Menu from "./Menu";
import SearchBooks from "./SearchBooks";
import ApplyRent from "./ApplyRent";
import RequestStatus from "./RequestStatus";
import ReturnBook from "./ReturnBook";

export default function CustomerDashboard() {
  const [activeMenu, setActiveMenu] = useState("search");
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const renderComponent = () => {
    switch (activeMenu) {
      case "search":
        return <SearchBooks />;
      case "apply":
        return <ApplyRent />;
      case "status":
        return <RequestStatus />;
      case "return":
        return <ReturnBook />;
      default:
        return <SearchBooks />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <CustomerHeader onToggleMenu={toggleMenu} />

      <div className="flex">
        {/* Left Sidebar Menu */}
        {isMenuOpen && (
          <Menu activeMenu={activeMenu} setActiveMenu={setActiveMenu} />
        )}

        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderComponent()}
        </main>
      </div>
    </div>
  );
}
