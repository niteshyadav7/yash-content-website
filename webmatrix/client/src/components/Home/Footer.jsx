// src/components/Home/Footer.jsx
import React from "react";
import { Facebook, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-gray-900 py-10 px-4 text-gray-700 dark:text-gray-300">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
            PressReleasePower
          </h3>
          <p className="text-sm">
            Boost your brand visibility and SEO through professional press
            release distribution.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="hover:text-indigo-600">
                Home
              </a>
            </li>
            <li>
              <a href="/login" className="hover:text-indigo-600">
                Login
              </a>
            </li>
            <li>
              <a href="/register" className="hover:text-indigo-600">
                Register
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-indigo-600">
                Pricing
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-indigo-600">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
            Follow Us
          </h4>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-indigo-600">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-indigo-600">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-indigo-600">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
        &copy; {new Date().getFullYear()} PressReleasePower. All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
