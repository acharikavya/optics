"use client";

import { motion } from "framer-motion";

export default function PremiumButton({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const isPrimary = variant === "primary";

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.05 }}
      className={`relative px-7 py-3 rounded-full font-semibold overflow-hidden transition-all duration-300
        ${isPrimary
          ? "bg-yellow-400 text-black shadow-[0_10px_25px_rgba(234,179,8,0.6)]"
          : "border border-white/70 text-white backdrop-blur-md bg-white/10"}
      `}
    >
      {/* Shine effect */}
      <span className="absolute inset-0 overflow-hidden">
        <span className="absolute left-[-75%] top-0 h-full w-1/2 bg-white/30 skew-x-[-20deg] group-hover:animate-[shine_0.8s]"></span>
      </span>

      {/* Ripple */}
      <span className="absolute inset-0 bg-white/20 opacity-0 active:opacity-100 transition"></span>

      {/* Text */}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}