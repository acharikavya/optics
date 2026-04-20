"use client";

import { motion } from "framer-motion";

export default function StatsBar() {
  const stats = [
    { icon: "📍", number: "2", label: "Store Locations", sub: "North & South Goa" },
    { icon: "⏱️", number: "15+", label: "Years Experience", sub: "Trusted Since 2009" },
    { icon: "❤️", number: "10,000+", label: "Happy Customers", sub: "Satisfied Clients" },
    { icon: "🏷️", number: "50+", label: "Premium Brands", sub: "Global Collections" },
    { icon: "⭐", number: "4.9/5", label: "Customer Rating", sub: "500+ Reviews" },
  ];

  return (
    <section className="bg-white py-14">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center bg-amber-100 rounded-2xl text-3xl mb-4">
                {stat.icon}
              </div>

              {/* Number */}
              <div className="text-4xl font-bold text-gray-900 mb-1">
                {stat.number}
              </div>

              {/* Label */}
              <div className="font-medium text-gray-800 text-base">
                {stat.label}
              </div>

              {/* Subtext */}
              <div className="text-xs text-gray-500 mt-1">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}