"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        height: 72,
        background: scrolled ? "rgba(10,11,12,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <div className="mx-auto flex items-center justify-between h-full" style={{ maxWidth: 1440, padding: "0 max(5vw, 40px)" }}>
        <a href="#" className="text-white font-semibold text-lg tracking-tight">
          Robin<span className="text-biological-rust">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {["Protocol", "Science", "Pricing", "Journal"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
              style={{ letterSpacing: "0.02em" }}
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#pricing"
          className="hidden md:inline-flex items-center justify-center text-sm font-medium text-white px-5 py-2.5 rounded-full transition-all duration-200 hover:opacity-90"
          style={{ background: "#D34E36" }}
        >
          Begin Protocol
        </a>
      </div>
    </motion.nav>
  );
}
