// src/components/Home/FeaturesSection.jsx
import React from "react";
import { Lightbulb, Globe, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: <Lightbulb className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
    title: "Creative Strategy",
    description: "Get expert guidance on crafting the perfect press release strategy tailored to your brand.",
  },
  {
    icon: <Globe className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
    title: "Wider Distribution",
    description: "We distribute your content to high-traffic websites, journalists, and influencers globally.",
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
    title: "Live Analytics",
    description: "Track performance in real-time with transparent analytics and engagement metrics.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-16 px-4 bg-gray-100 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-6"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Why Choose Us?
        </motion.h2>
        <motion.p
          className="text-gray-600 dark:text-gray-400 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          viewport={{ once: true }}
        >
          Everything you need to maximize the visibility of your press releases
        </motion.p>
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow hover:shadow-lg transition"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
