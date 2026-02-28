"use client";

import { motion } from "framer-motion";

export default function Manifesto() {
  return (
    <section
      className="flex items-center justify-center"
      style={{ background: "#0A0B0C", padding: "160px 20px" }}
    >
      <div className="text-center" style={{ maxWidth: 800 }}>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-semibold text-white"
          style={{
            fontSize: "clamp(36px, 4vw, 56px)",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
          }}
        >
          We don&rsquo;t optimize for <span className="accent-serif">performance</span>
        </motion.h2>

        {/* Vertical divider */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
          className="mx-auto my-8"
          style={{
            width: 2,
            height: 64,
            background: "#D34E36",
            transformOrigin: "top",
          }}
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-semibold text-white"
          style={{
            fontSize: "clamp(36px, 4vw, 56px)",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
          }}
        >
          We engineer for <span className="accent-serif">longevity</span>
        </motion.h2>
      </div>
    </section>
  );
}
