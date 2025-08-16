

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function NoListingFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      {/* Animated Icon */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 12 }}
        className="mb-6"
      >
        <svg
          className="w-32 h-32 text-gray-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.172 16.172a4 4 0 015.656-5.656M15 19h5l-1.405-1.405A2.032 2.032 0 0118 16.158V14a6.002 6.002 0 00-4-5.659V7a2 2 0 10-4 0v1.341C8.67 9.165 8 10.388 8 12v4a2 2 0 01-.595 1.405L6 19h5"
          />
        </svg>
      </motion.div>

      {/* Animated Text */}
      <motion.h1
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-3xl font-bold text-gray-800 mb-3"
      >
        No Listings Found
      </motion.h1>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-gray-600 text-center max-w-md mb-6"
      >
        We couldn’t find any listings matching your search.  
        Try adjusting your filters or explore our categories.
      </motion.p>

      {/* Animated Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        <Link href="/">
          <a className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors">
            Back to Home
          </a>
        </Link>
      </motion.div>
    </div>
  );
}

