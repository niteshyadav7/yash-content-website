// src/components/Auth/AuthWrapper.jsx
import React from "react";
import { Link } from "react-router-dom";
import DarkModeToggle from "../Common/DarkModeToggle";

const AuthWrapper = ({ children, title, subtitle, linkText, linkTo }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition duration-300">
      <div className="absolute top-4 right-4">
        <DarkModeToggle />
      </div>
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-1">
          {title}
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
          {subtitle}
        </p>
        {children}
        <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          {linkText}{" "}
          <Link to={linkTo} className="text-blue-500 hover:underline">
            Click here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AuthWrapper;
