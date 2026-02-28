"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Hero() {
  return (
    <section className="relative flex items-end justify-center overflow-hidden" style={{ minHeight: "100vh" }}>
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(./images/hero-forest.png)" }}
      />
      {/* Overlay gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(to top, rgba(10,11,12,0.85) 0%, rgba(10,11,12,0.3) 100%)",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center pb-28 md:pb-32"
        style={{ maxWidth: 900, padding: "0 20px" }}
      >
        <motion.h1
          variants={itemVariants}
          className="font-semibold text-white leading-[1.05]"
          style={{
            fontSize: "clamp(48px, 6vw, 80px)",
            letterSpacing: "-0.03em",
          }}
        >
          Your biology deserves{" "}
          <span className="accent-serif">precision</span>
          <br />
          not <span className="accent-serif">guesswork</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 mx-auto"
          style={{
            fontSize: 18,
            lineHeight: 1.6,
            color: "#888888",
            maxWidth: 560,
          }}
        >
          A private health protocol built on deep biomarker analysis, ancestral
          wisdom, and clinical-grade interventions. Designed for the 1% who
          treat longevity as legacy.
        </motion.p>

        <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 mt-10">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center text-base font-medium text-white px-8 py-3.5 rounded-full transition-all duration-200 hover:opacity-90"
            style={{ background: "#D34E36" }}
          >
            Start Your Protocol
          </a>
          <a
            href="#protocol"
            className="inline-flex items-center justify-center text-base font-medium text-white px-8 py-3.5 rounded-full border border-white/30 hover:border-white/60 transition-all duration-200"
          >
            Explore the Science
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
