// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import DarkModeToggle from "./Common/DarkModeToggle";

const Navbar = () => {
  return (
    <nav className="w-full py-4 px-6 bg-white dark:bg-gray-900 shadow-md dark:shadow-gray-800 transition duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-white">
          PressReleasePower
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
            Home
          </Link>
          <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
            Login
          </Link>
          <Link to="/register" className="text-gray-700 dark:text-gray-300 hover:text-blue-500">
            Register
          </Link>
          <DarkModeToggle />
        </div>

        {/* Mobile Menu (optional for later) */}
      </div>
    </nav>
  );
};

export default Navbar;
