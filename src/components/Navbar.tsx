"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = ["Home", "About", "Products", "Services", "Stores", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md text-black"
          : "bg-black/30 backdrop-blur-md text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">   {/* Increased py-5 */}

        {/* LOGO */}
        <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
          Opti<span className="text-yellow-400">Lens</span>
        </h1>

        {/* NAV LINKS */}
        <div className="hidden md:flex gap-9 text-base font-medium relative">
          {navItems.map((item) => (
            <div
              key={item}
              onClick={() => setActive(item)}
              className="relative group cursor-pointer"
            >
              <span
                className={`transition ${
                  active === item
                    ? "text-yellow-400"
                    : "group-hover:text-yellow-400"
                }`}
              >
                {item}
              </span>

              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-yellow-400 transition-all duration-300 ${
                  active === item ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </div>
          ))}
        </div>

        {/* NAVBAR BUTTON - Larger & Spacious */}
        <Link
          href="#"
          className={`
            px-9 py-4 rounded-3xl text-lg font-semibold
            transition-all duration-300 flex items-center gap-2
            hover:-translate-y-0.5 active:scale-[0.97]
            min-w-[190px] justify-center
            ${scrolled 
              ? "bg-[#e8c76b] hover:bg-[#d9b85a] text-black shadow-md" 
              : "bg-[#e8c76b] hover:bg-[#d9b85a] text-black shadow-lg"
            }
          `}
        >
          Book Eye Test
          <span className="text-xl"></span>
        </Link>

      </div>
    </nav>
  );
}