"use client";
import { useState } from "react";

const CATEGORIES = [
  "Prescription Frames",
  "Sunglasses",
  "Blue Light",
  "Contact Lenses",
];

export default function CategoryToggle() {
  const [active, setActive] = useState("Prescription Frames");

  return (
    <div className="flex items-center gap-4 md:gap-5 px-4 md:px-10 py-5 bg-gray-50 overflow-x-auto scrollbar-hide">
      <span className="text-xs font-medium text-gray-400 mr-1 shrink-0">Shop:</span>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className="px-5 py-2 rounded-full text-sm font-semibold font-heading whitespace-nowrap border-[1.5px] transition-all duration-200 shrink-0"
          style={
            active === cat
              ? { background: "#111827", color: "#fff", borderColor: "#111827" }
              : { background: "#fff", color: "#6B7280", borderColor: "#E5E7EB" }
          }
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
