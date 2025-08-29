import React, { useState, useRef, useEffect } from "react";

const SortDropdown = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* Toggle button */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2  rounded px-3 py-2 cursor-pointer  "
      >
        <img
          src="https://akam.cdn.jdmagicbox.com/images/icontent/newwap/newprot_w/result_filter_icon.svg"
          alt="Sort Icon"
          className="w-6 h-6"
        />
        <span className="hidden sm:inline">Sort</span>
        <i
          className={`fa-solid fa-angle-down transition-transform ${
            open ? "rotate-180" : ""
          }`}
        ></i>
      </div>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-lg z-10">
          {["Default", "Popular", "Trending", "Rating", "Name (A-Z)"].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="block px-4 py-2 text-sm hover:bg-gray-100"
                onClick={() => setOpen(false)}
              >
                {item}
              </a>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default SortDropdown;
