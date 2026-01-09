import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/kodebloom_logo.jpg"; // adjust path if needed

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <header className="bg-blue-400 text-white px-6 py-4 flex justify-between items-center">
      
      {/* Left side: Logo + App Name */}
      <div className="flex items-center gap-3">
  <img
    src={logo}
    alt="Logo"
    className="w-20 h-20 rounded-full object-cover bg-white p-1"
  />
  <h1 className="text-xl font-bold">My Application</h1>
</div>

      {/* Right side: Logout */}
      <button
        onClick={handleLogout}
        className="bg-white text-blue-600 px-4 py-1 rounded font-medium hover:bg-gray-100"
      >
        Logout
      </button>
    </header>
  );
}

export default Header;
