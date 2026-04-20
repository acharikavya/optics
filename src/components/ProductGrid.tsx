"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import Link from "next/link";

const PRODUCTS = [
  { id: 1, emoji: "👓", name: "SlimLine Classic Rectangular Frame — Black", price: 1299, original: 1799, rating: 5, reviews: 2840, tag: "BESTSELLER" },
  { id: 2, emoji: "🕶️", name: "AeroFrame Pro Polarised UV400 Sunglasses", price: 1899, original: 2499, rating: 4, reviews: 1402, tag: "NEW" },
  { id: 3, emoji: "💻", name: "BlueShield Zero Computer Glasses — Matte Grey", price: 999, original: 1499, rating: 5, reviews: 3211, tag: "BESTSELLER" },
  { id: 4, emoji: "🧒", name: "FlexiKids Flexible Safety Frame — Assorted", price: 799, original: 1199, rating: 5, reviews: 876, tag: null },
  { id: 5, emoji: "👓", name: "RoundRetro Titanium Lightweight Frame — Gold", price: 2199, original: 2999, rating: 5, reviews: 1988, tag: "BESTSELLER" },
  { id: 6, emoji: "🏃", name: "SportAir X-Grip Wraparound Sports Eyewear", price: 1599, original: 2199, rating: 4, reviews: 654, tag: "NEW" },
  { id: 7, emoji: "👁️", name: "ClearVue Daily Disposable Contact Lenses (30pk)", price: 699, original: 999, rating: 5, reviews: 2104, tag: null },
  { id: 8, emoji: "✨", name: "LuxeEdition Acetate Premium Frame — Tortoise", price: 3499, original: 4999, rating: 5, reviews: 1330, tag: "BESTSELLER" },
];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-amber-400 text-xs tracking-wide">
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function ProductGrid() {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [added, setAdded] = useState<number[]>([]);
  const [toast, setToast] = useState(false);

  const toggleWishlist = (id: number) =>
    setWishlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  const addToCart = (id: number) => {
    setAdded((prev) => [...prev, id]);
    setToast(true);
    setTimeout(() => setToast(false), 2500);
    setTimeout(() => setAdded((prev) => prev.filter((x) => x !== id)), 3000);
  };

  return (
    <section className="bg-white px-4 md:px-10 py-10 md:py-12">
      <div className="flex items-center justify-between mb-7">
        <h2 className="font-heading font-bold text-xl md:text-2xl text-gray-900">
          Bestselling <span style={{ color: "#F43F5E" }}>Frames</span>
        </h2>
        <Link href="#" className="text-sm font-semibold text-gray-400 hover:text-gray-900 transition">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {PRODUCTS.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden cursor-pointer"
            style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}
          >
            {/* Image area */}
            <div className="relative aspect-[4/3] flex items-center justify-center text-[64px] bg-gray-50 p-4">
              {p.tag && (
                <span
                  className="absolute top-2.5 left-2.5 text-[10px] font-bold font-heading px-2.5 py-1 rounded-full text-white"
                  style={{ background: p.tag === "NEW" ? "#F43F5E" : "#111827" }}
                >
                  {p.tag}
                </span>
              )}
              <button
                onClick={() => toggleWishlist(p.id)}
                className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center transition hover:border-pink-300"
              >
                <Heart
                  size={14}
                  style={
                    wishlist.includes(p.id)
                      ? { color: "#F43F5E", fill: "#F43F5E" }
                      : { color: "#9CA3AF" }
                  }
                />
              </button>
              {p.emoji}
            </div>

            {/* Info */}
            <div className="p-4">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Stars rating={p.rating} />
                <span className="text-[11px] text-gray-400">({p.reviews.toLocaleString()})</span>
              </div>
              <p className="font-heading font-semibold text-[13px] text-gray-900 leading-snug mb-2 line-clamp-2">
                {p.name}
              </p>
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className="font-heading font-bold text-[15px] text-gray-900">
                  ₹{p.price.toLocaleString()}
                </span>
                <span className="text-[12px] text-gray-400 line-through">
                  ₹{p.original.toLocaleString()}
                </span>
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  ▼ PRICE DROP
                </span>
              </div>
              <button
                onClick={() => addToCart(p.id)}
                className="w-full py-2 rounded-xl text-[13px] font-semibold font-heading transition-all duration-200"
                style={
                  added.includes(p.id)
                    ? { background: "#D1FAE5", color: "#059669" }
                    : { background: "#FBCFE8", color: "#111827" }
                }
              >
                {added.includes(p.id) ? "✓ Added!" : "+ Add to Cart"}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View More */}
      <div className="text-center mt-10">
        <button className="px-10 py-3 rounded-full border-[1.5px] border-gray-200 text-sm font-semibold font-heading text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 inline-flex items-center gap-2">
          View More Products
          <span className="text-gray-400">↓</span>
        </button>
      </div>

      {/* Toast */}
      <div
        className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-white text-sm font-medium font-heading flex items-center gap-2 transition-all duration-300"
        style={{
          background: "#111827",
          boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
          opacity: toast ? 1 : 0,
          transform: toast ? "translateY(0)" : "translateY(24px)",
        }}
      >
        ✓ Added to cart!
      </div>
    </section>
  );
}
