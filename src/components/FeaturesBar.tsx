"use client";

import { motion } from "framer-motion";

export default function FeaturesBar() {
  const features = [
    { icon: "📦", title: "Free Shipping", desc: "On all orders" },
    { icon: "🏠", title: "Home Try-On", desc: "Try at home" },
    { icon: "🔄", title: "Easy Returns", desc: "30-day returns" },
    { icon: "✅", title: "Certified Lenses", desc: "Premium quality" },
  ];

  return (
    <section className="bg-white py-16 -mt-8 relative z-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white border border-gray-100 rounded-3xl p-8 text-center shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-4xl">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-xl text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}