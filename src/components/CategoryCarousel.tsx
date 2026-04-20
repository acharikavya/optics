"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const CATEGORIES = [
  { emoji: "👓", label: "Eyeglasses", count: "420+ styles" },
  { emoji: "🕶️", label: "Sunglasses", count: "310+ styles" },
  { emoji: "💻", label: "Computer Glasses", count: "180+ styles" },
  { emoji: "👁️", label: "Contact Lenses", count: "90+ types" },
  { emoji: "🧒", label: "Kids Eyewear", count: "120+ styles" },
  { emoji: "🏃", label: "Sports Eyewear", count: "75+ styles" },
  { emoji: "✨", label: "Premium", count: "60+ styles" },
  { emoji: "🛠️", label: "Accessories", count: "200+ items" },
];

export default function CategoryCarousel() {
  return (
    <section className="py-10 md:py-12 px-4 md:px-10" style={{ background: "#F9FAFB" }}>
      <div className="flex items-center justify-between mb-7">
        <h2 className="font-heading font-bold text-xl md:text-2xl text-gray-900">
          Shop by <span style={{ color: "#F43F5E" }}>Category</span>
        </h2>
        <Link href="#" className="text-sm font-semibold text-gray-400 hover:text-gray-900 transition flex items-center gap-1">
          View All →
        </Link>
      </div>
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-1">
        {CATEGORIES.map(({ emoji, label, count }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.4 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="shrink-0 w-[150px] md:w-[170px] bg-white rounded-2xl border border-gray-200 p-5 text-center cursor-pointer"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
          >
            <span className="text-[36px] block mb-2.5">{emoji}</span>
            <p className="font-heading font-semibold text-[13px] text-gray-900">{label}</p>
            <p className="text-[11px] text-gray-400 mt-0.5">{count}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
