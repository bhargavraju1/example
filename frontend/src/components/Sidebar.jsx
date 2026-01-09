import React from "react";
import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate(); // used for redirection

  return (
    <aside className="w-64 min-h-screen bg-blue-50 border-r border-blue-200 flex flex-col">

      {/* Sidebar Header */}
      <div className="p-4 text-center border-b border-blue-200">
        <h2 className="text-xl font-bold text-blue-700">
          My Dashboard
        </h2>
        <p className="text-sm text-blue-600 mt-1">
          Navigation
        </p>
      </div>

      {/* Navigation Buttons */}
      <nav className="flex-grow p-4 space-y-2">

        <button
          onClick={() => navigate("/announcements")}
          className="w-full text-left px-4 py-2 rounded-lg
                     text-blue-700 hover:bg-blue-100"
        >
          Announcements
        </button>

        <button
          onClick={() => navigate("/notifications")}
          className="w-full text-left px-4 py-2 rounded-lg
                     text-blue-700 hover:bg-blue-100"
        >
          Notifications
        </button>

        <button
          onClick={() => navigate("/profile")}
          className="w-full text-left px-4 py-2 rounded-lg
                     text-blue-700 hover:bg-blue-100"
        >
          Profile
        </button>

        <button
          onClick={() => navigate("/reports")}
          className="w-full text-left px-4 py-2 rounded-lg
                     text-blue-700 hover:bg-blue-100"
        >
          Reports
        </button>

        <button
          onClick={() => navigate("/settings")}
          className="w-full text-left px-4 py-2 rounded-lg
                     text-blue-700 hover:bg-blue-100"
        >
          Settings
        </button>


          <button
          onClick={() => navigate("/about-us")}
          className="w-full text-left px-4 py-2 rounded-lg
                     text-blue-700 hover:bg-blue-100"
        >
          About us
        </button>
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-blue-200">
        <button
          onClick={() => navigate("/")}
          className="w-full bg-red-100 text-red-600 py-2 rounded-lg hover:bg-red-200"
        >
          Logout
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;
