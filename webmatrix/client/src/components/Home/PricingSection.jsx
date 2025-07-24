// src/components/Home/PricingSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const plans = [
  {
    title: "Starter",
    price: "₹999",
    features: ["1 Press Release", "Standard Distribution", "Basic Analytics"],
    highlighted: false,
  },
  {
    title: "Professional",
    price: "₹2999",
    features: [
      "5 Press Releases",
      "Premium Distribution",
      "Advanced Analytics",
      "Email Support",
    ],
    highlighted: true,
  },
  {
    title: "Enterprise",
    price: "₹7999",
    features: [
      "Unlimited Press Releases",
      "Global Distribution",
      "Dedicated Manager",
      "Priority Support",
    ],
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section className="py-20 px-4 bg-gray-100 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Simple Pricing for Everyone
        </motion.h2>
        <motion.p
          className="text-gray-600 dark:text-gray-400 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
        >
          Choose a plan that fits your goals. No hidden fees.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-10">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              className={`p-8 rounded-lg shadow-md transition-all duration-300 ${
                plan.highlighted
                  ? "bg-indigo-600 text-white scale-105"
                  : "bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-semibold mb-4">{plan.title}</h3>
              <p className="text-3xl font-bold mb-6">{plan.price}</p>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-center gap-2"
                  >
                    <CheckCircle2
                      className={`w-5 h-5 ${
                        plan.highlighted
                          ? "text-white"
                          : "text-indigo-600 dark:text-indigo-400"
                      }`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-2 px-4 rounded-lg font-medium transition ${
                  plan.highlighted
                    ? "bg-white text-indigo-600 hover:bg-gray-200"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
