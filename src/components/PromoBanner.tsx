"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CARDS = [
  { emoji: "🕶️", name: "Summer Drop", price: "₹999" },
  { emoji: "👓", name: "Titanium Series", price: "₹2,499" },
  { emoji: "✨", name: "LuxeEdition", price: "₹3,499" },
];

export default function PromoBanner() {
  return (
    <section
      className="px-4 md:px-10 py-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-10"
      style={{ background: "#0F172A" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-lg"
      >
        <div
          className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-4 py-1.5 mb-4"
          style={{ background: "rgba(244,63,94,0.15)", color: "#FDA4AF" }}
        >
          ✦ First Access
        </div>
        <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-white leading-[1.2] mb-3">
          FIRST ACCESS to<br />
          <em className="not-italic" style={{ color: "#F43F5E" }}>What&apos;s New</em> in Eyewear
        </h2>
        <p className="text-slate-400 text-[15px] mb-7 leading-relaxed">
          Join 2L+ happy customers. Subscribe for early drops, exclusive discounts,
          and personalised frame recommendations — only for OptiLens members.
        </p>
        <Link
          href="#"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold font-heading text-white transition-all duration-200 hover:-translate-y-0.5"
          style={{ background: "#F43F5E" }}
        >
          Get Early Access <ArrowRight size={16} />
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="flex gap-4 flex-wrap justify-center"
      >
        {CARDS.map(({ emoji, name, price }) => (
          <div
            key={name}
            className="rounded-2xl p-5 text-center min-w-[120px]"
            style={{
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <span className="text-4xl block mb-2">{emoji}</span>
            <p className="font-heading font-semibold text-xs text-white">{name}</p>
            <p className="text-[11px] mt-1" style={{ color: "#94A3B8" }}>
              From <strong style={{ color: "#FDA4AF" }}>{price}</strong>
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
