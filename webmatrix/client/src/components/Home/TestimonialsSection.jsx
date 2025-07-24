// src/components/Home/TestimonialsSection.jsx
import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Anjali Verma",
    role: "Marketing Manager, TechZen",
    message:
      "PressReleasePower helped us increase brand awareness significantly. Their analytics tools are spot on!",
  },
  {
    name: "Rohan Mehta",
    role: "Founder, EcoDrive",
    message:
      "We saw immediate engagement after publishing through PRP. It’s easy to use and very effective.",
  },
  {
    name: "Priya Shah",
    role: "PR Consultant",
    message:
      "The interface is clean, and the support team is responsive. Highly recommended for all PR professionals.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-16 px-4 bg-white dark:bg-gray-900 text-center">
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-6"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        What Our Clients Say
      </motion.h2>
      <motion.p
        className="text-gray-600 dark:text-gray-400 mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        viewport={{ once: true }}
      >
        Trusted by marketers, founders, and creators across industries.
      </motion.p>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((t, index) => (
          <motion.div
            key={index}
            className="bg-gray-100 dark:bg-gray-800 rounded-lg p-6 shadow hover:shadow-lg transition"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-700 dark:text-gray-300 italic mb-4">“{t.message}”</p>
            <h4 className="font-semibold text-lg text-indigo-600 dark:text-indigo-400">{t.name}</h4>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
