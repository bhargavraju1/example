import React from "react";

function Announcements() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Announcements
      </h1>

      <ul className="space-y-3">
        <li className="p-3 bg-white rounded shadow">
          📢 New features will be released soon.
        </li>
        <li className="p-3 bg-white rounded shadow">
          📢 Maintenance scheduled on Sunday.
        </li>
      </ul>
    </div>
  );
}

export default Announcements;
