import React from "react";

function Footer() {
  return (
    <footer className="bg-blue-400 text-white text-sm">
      
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-3">
        
        {/* App Info */}
        <p>
          © 2026 <span className="font-semibold">My App</span>. All rights reserved.
        </p>

        {/* Links */}
        <div className="flex gap-4">
          <a
            href="#"
            className="hover:underline hover:text-gray-100"
          >
            About
          </a>

          <a
            href="#"
            className="hover:underline hover:text-gray-100"
          >
            Contact
          </a>

          <a
            href="#"
            className="hover:underline hover:text-gray-100"
          >
            Privacy Policy
          </a>
        </div>
      </div>

      {/* Bottom Section */}
     <div className="bg-blue-500 text-center py-2 text-xs opacity-90">
  Thank you for visiting
</div>

    </footer>
  );
}

export default Footer;
