import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const CategoryDropdown = ({ options = [], label = "Category", onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(label);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    minWidth: 0,
  });
  const buttonRef = useRef(null);
  const dropdownRef = useRef(null);

  const handleSelect = (option) => {
    setSelected(option);
    setIsOpen(false);
    setHighlightedIndex(-1);
    if (onSelect) onSelect(option);
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Calculate dropdown position
  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      let maxOptionWidth = rect.width;
      const tempDiv = document.createElement("div");
      tempDiv.style.position = "absolute";
      tempDiv.style.visibility = "hidden";
      tempDiv.style.height = "auto";
      tempDiv.style.width = "auto";
      tempDiv.style.whiteSpace = "nowrap";
      document.body.appendChild(tempDiv);

      options.forEach((opt) => {
        tempDiv.innerText = opt;
        maxOptionWidth = Math.max(maxOptionWidth, tempDiv.offsetWidth + 24);
      });

      document.body.removeChild(tempDiv);

      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        minWidth: maxOptionWidth,
      });
    }
  }, [isOpen, options]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex(
        (prev) => (prev - 1 + options.length) % options.length
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIndex >= 0) handleSelect(options[highlightedIndex]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      setHighlightedIndex(-1);
    }
  };

  const dropdownPortal = isOpen
    ? createPortal(
        <ul
          ref={dropdownRef}
          className="absolute bg-white border border-gray-300 rounded shadow-lg z-[9999] max-h-60 overflow-y-auto overflow-x-hidden"
          style={{
            top: dropdownPosition.top,
            left: dropdownPosition.left,
            minWidth: dropdownPosition.minWidth,
          }}
        >
          {options.map((option, idx) => (
            <li
              key={idx}
              onClick={() => handleSelect(option)}
              className={`px-3 py-2 cursor-pointer whitespace-normal break-words ${
                highlightedIndex === idx ? "bg-gray-200" : "hover:bg-gray-100"
              }`}
            >
              {option}
            </li>
          ))}
        </ul>,
        document.body
      )
    : null;

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className="text-sm px-3 py-2 border border-gray-400 rounded bg-white cursor-pointer flex items-center justify-between w-full sm:w-auto"
      >
        {selected}
        <i className={`fa-solid fa-chevron-${isOpen ? "up" : "down"} ml-2`}></i>
      </button>
      {dropdownPortal}
    </>
  );
};

export default CategoryDropdown;
