import React from "react";

function Profile() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Profile
      </h1>

      <div className="bg-white p-4 rounded shadow space-y-2">
        <p><strong>Name:</strong> John Doe</p>
        <p><strong>Email:</strong> john@example.com</p>
        <p><strong>Role:</strong> User</p>
      </div>
    </div>
  );
}

export default Profile;
