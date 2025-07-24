// src/components/Home/FAQSection.jsx
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What is PressReleasePower?",
    answer:
      "PressReleasePower is a platform for distributing press releases across various media and PR networks to boost visibility and SEO.",
  },
  {
    question: "How fast will my press release be distributed?",
    answer:
      "Most press releases are reviewed and distributed within 24 hours of submission.",
  },
  {
    question: "Can I track how well my release performs?",
    answer:
      "Yes, every release comes with an analytics dashboard showing views, impressions, and referral traffic.",
  },
  {
    question: "Is customer support available?",
    answer:
      "Absolutely! We offer email and priority support depending on your plan.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-12">
          Got questions? We've got answers.
        </p>
        <div className="space-y-4 text-left">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4"
            >
              <button
                onClick={() => toggleIndex(index)}
                className="w-full flex items-center justify-between text-lg font-medium text-left"
              >
                {faq.question}
                <ChevronDown
                  className={`w-5 h-5 transform transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.p
                    className="mt-3 text-gray-700 dark:text-gray-300"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {faq.answer}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
