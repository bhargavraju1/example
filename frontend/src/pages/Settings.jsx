import React from "react";

function Settings() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Settings
      </h1>

      <div className="bg-white p-4 rounded shadow space-y-3">
        <p>🔧 Change Password</p>
        <p>🔧 Update Profile</p>
        <p>🔧 Notification Settings</p>
      </div>
    </div>
  );
}

export default Settings;
