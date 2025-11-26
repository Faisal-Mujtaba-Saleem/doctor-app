import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Left side: Home / Dashboard links */}
          <div className="flex gap-4">
            <Link to="/" className="text-blue-600 font-semibold hover:underline">
              Home
            </Link>
            <Link to="/admin" className="text-blue-600 font-semibold hover:underline">
              Dashboard
            </Link>
          </div>

          {/* Right side: Signup / Login buttons */}
          <div className="flex gap-4">
            <Link
              to="/signup"
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Signup
            </Link>
            <Link
              to="/login"
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
