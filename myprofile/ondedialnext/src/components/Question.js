import React from "react";
import Link from "next/link";

const Question = () => {
  const handleClick = (e) => {
    e.preventDefault();
    document.body.style.overflow = "hidden";
  };

  const categories = [
    "Dentists",
    "Family Law",
    "Insurance",
    "Auto Repair",
    "Home Improvement",
    "Dogs",
    "Plumbing",
    "Restaurant",
  ];

  return (
    <section className="py-12  px-4 sm:px-6 lg:px-12 xl:px-24">
      <div className="max-w-[1440px] mx-auto relative">
        {/* Blue Background Box */}
        <div className="bg-[#0088cc] text-white rounded-xl p-6 sm:p-8 mb-12 relative overflow-visible">
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start relative z-10 gap-6">
            {/* Text Content */}
            <div className="flex-1 space-y-4 text-center lg:text-left order-2 lg:order-1">
              <h2 className="text-[22px] sm:text-[26px] lg:text-[28px] font-bold leading-snug">
                Questions & Answers – Find What{" "}
                <br className="hidden sm:block" /> You Need, Instantly!
              </h2>
              {[
                "How can I update my business listing?",
                "Is it free to manage my business listing?",
                "How long does it take for my updates to reflect?",
                "Why is it important to keep my listing updated?",
              ].map((q, i) => (
                <p
                  key={i}
                  className="text-[15px] sm:text-[16px] font-medium mb-[4px]"
                >
                  {q}
                </p>
              ))}
            </div>

            {/* Image */}
            <div className="relative order-1 lg:order-2">
              <div className="w-40 h-40 sm:w-56 sm:h-56 lg:w-[300px] lg:h-[300px] rounded-xl overflow-hidden border-4 border-gray-100 shadow-xl lg:absolute lg:-top-12 lg:right-0">
                <img
                  src="https://storage.googleapis.com/website-production/uploads/2023/04/how-to-work-with-difficult-clients.webp"
                  alt="Client"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Checklist and Ask Button */}
        <div className="mt-10 text-center lg:text-left">
          <div className="space-y-2 text-gray-700 mb-6">
            <p>✓ Ask questions to the One Dial community</p>
            <p>✓ Share your knowledge to help out others</p>
            <p>✓ Find answers or offer solutions</p>
          </div>
          <a
            href="#/"
            onClick={handleClick}
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
          >
            Ask a Question
          </a>
        </div>

        {/* Categories */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center lg:text-left">
            Browse Popular Questions & Answers
          </h2>
          <ul className="flex flex-wrap gap-4 justify-center lg:justify-start">
            {categories.map((category) => (
              <li key={category}>
                <Link href="/#">
                  <span className="hover:underline cursor-pointer text-gray-700">
                    {category}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Question;
