"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="relative h-[640px] flex items-center overflow-hidden">

      {/* BACKGROUND */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1920')",
        }}
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/65" />

      {/* BOTTOM FADE */}
      <div className="absolute bottom-0 left-0 w-full h-44 bg-gradient-to-t from-gray-50 to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-white">
        
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm tracking-[2px] text-gray-300 mb-4"
        >
          ✦ PREMIUM OPTICAL CARE SINCE 2009
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold leading-[1.05] tracking-tighter"
        >
          Expert Eye Care <br />
          &{" "}
          <span className="text-yellow-400 italic">
            Trendy Eyewear
          </span>{" "}
          in India
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-7 text-lg text-gray-200 max-w-md"
        >
          Discover premium optical experience with advanced testing and stylish frames.
        </motion.p>

        {/* BUTTONS - More Spacious & Balanced */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-wrap gap-6"   // Increased gap
        >
          {/* Primary Button - Book Eye Test */}
          <Link
            href="#"
            className="
              px-12 py-5 rounded-3xl
              bg-[#e8c76b] hover:bg-[#d9b85a]
              text-black font-semibold text-lg
              shadow-xl hover:shadow-2xl
              flex items-center gap-3
              transition-all duration-300
              hover:-translate-y-1 active:scale-[0.97]
              min-w-[210px] justify-center
            "
          >
            Book Eye Test 
            <span className="text-2xl transition-transform">→</span>
          </Link>

          {/* Secondary Button - View Collection */}
          <Link
            href="#"
            className="
              px-12 py-5 rounded-3xl
              border-2 border-white/80 hover:border-white
              text-white hover:bg-white hover:text-black
              font-semibold text-lg
              backdrop-blur-sm
              transition-all duration-300
              active:scale-[0.97]
              min-w-[210px] text-center
            "
          >
            View Collection
          </Link>
        </motion.div>
      </div>
    </section>
  );
}