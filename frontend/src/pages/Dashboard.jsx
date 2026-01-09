import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* Header */}
      <Header />

      {/* Middle Section */}
      <div className="flex flex-grow">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-grow p-6">

          {/* Page Title */}
          <h1 className="text-2xl font-bold text-gray-700 mb-4">
            Dashboard Overview
          </h1>

          <p className="text-gray-600 mb-6">
            Welcome to your dashboard. Here you can view important
            information and quick updates.
          </p>

          {/* Simple Info Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">

            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold text-gray-700">
                Announcements
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                View latest updates and messages.
              </p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold text-gray-700">
                Notifications
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Check your recent alerts.
              </p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold text-gray-700">
                Reports
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Access summary and reports.
              </p>
            </div>

            <div className="bg-white p-4 rounded shadow">
              <h2 className="font-semibold text-gray-700">
                Profile
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Manage your personal information.
              </p>
            </div>

          </div>

          {/* Simple Message Section */}
          <div className="bg-white p-4 rounded shadow">
            <h2 className="font-semibold text-gray-700 mb-2">
              Quick Note
            </h2>
            <p className="text-gray-600 text-sm">
              Use the sidebar to navigate between different sections
              like announcements, profile, settings, and reports.
            </p>
          </div>

        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Dashboard;
