"use client";

import { motion } from "framer-motion";

const cards = [
  {
    overline: "Phase 01",
    title: "Deep Analysis",
    description:
      "Full-spectrum biomarker panel. Genomic profiling. Gut microbiome sequencing. We map your biology before prescribing anything.",
    image: "./images/process-lab.png",
    top: 100,
    svg: (
      <svg viewBox="0 0 200 200" className="absolute right-8 top-8 w-32 h-32 opacity-60">
        <circle cx="100" cy="100" r="80" stroke="#D34E36" strokeWidth="1" fill="none" />
        <circle cx="100" cy="100" r="55" stroke="#D34E36" strokeWidth="0.5" fill="none" />
        <circle cx="100" cy="100" r="30" stroke="#D34E36" strokeWidth="0.5" fill="none" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="#D34E36" strokeWidth="0.5" opacity="0.4" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="#D34E36" strokeWidth="0.5" opacity="0.4" />
        <circle cx="100" cy="100" r="4" fill="#D34E36" />
      </svg>
    ),
  },
  {
    overline: "Phase 02",
    title: "Precision Protocol",
    description:
      "Bespoke supplementation stacks. Cold and heat exposure schedules. Sleep architecture optimization. Every variable controlled.",
    image: "./images/process-recovery.png",
    top: 120,
    svg: (
      <svg viewBox="0 0 160 160" className="absolute right-8 top-8 w-28 h-28 opacity-60">
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 5 }).map((_, c) => (
            <circle
              key={`${r}-${c}`}
              cx={20 + c * 30}
              cy={20 + r * 30}
              r="3"
              fill="#D34E36"
            />
          ))
        )}
      </svg>
    ),
  },
  {
    overline: "Phase 03",
    title: "Continuous Adaptation",
    description:
      "Quarterly recalibration. Real-time wearable integration. Your protocol evolves as your biology evolves. No static plans.",
    image: "./images/process-earth.png",
    top: 140,
    svg: (
      <motion.svg
        viewBox="0 0 300 80"
        className="absolute right-8 top-10 w-40 h-12 opacity-60"
      >
        <motion.path
          d="M0,40 L15,40 L20,40 L25,15 L30,65 L35,30 L40,50 L45,40 L80,40 L85,40 L90,20 L95,60 L100,35 L105,45 L110,40 L150,40 L155,40 L160,10 L165,70 L170,25 L175,55 L180,40 L220,40 L225,40 L230,18 L235,62 L240,32 L245,48 L250,40 L300,40"
          stroke="#D34E36"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </motion.svg>
    ),
  },
];

export default function Protocol() {
  return (
    <section id="protocol" style={{ background: "#F7F6F2" }}>
      <div className="mx-auto" style={{ maxWidth: 1440, padding: "0 max(5vw, 40px)" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center pt-24 md:pt-40 pb-16"
        >
          <p
            className="font-semibold uppercase mb-3"
            style={{ fontSize: 12, letterSpacing: "0.1em", color: "#D34E36" }}
          >
            The Protocol
          </p>
          <h2
            className="font-semibold"
            style={{
              fontSize: "clamp(36px, 4vw, 56px)",
              letterSpacing: "-0.025em",
              color: "#111",
            }}
          >
            Three phases of <span className="accent-serif">transformation</span>
          </h2>
        </motion.div>

        {/* Sticky stacking — desktop only */}
        <div className="hidden md:block relative pb-40" style={{ height: `${cards.length * 520 + 400}px` }}>
          {cards.map((card, i) => (
            <div
              key={i}
              className="sticky rounded-3xl overflow-hidden"
              style={{
                top: card.top,
                zIndex: i + 1,
                height: 500,
                maxWidth: 1200,
                margin: "0 auto 24px",
              }}
            >
              {/* Photo bg */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${card.image})`,
                  filter: "grayscale(0.6) contrast(0.9)",
                }}
              />
              {/* Dark overlay */}
              <div className="absolute inset-0" style={{ background: "rgba(10,11,12,0.7)" }} />

              {/* SVG overlay */}
              {card.svg}

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-end h-full p-12">
                <p
                  className="font-semibold uppercase mb-3"
                  style={{ fontSize: 12, letterSpacing: "0.1em", color: "#D34E36" }}
                >
                  {card.overline}
                </p>
                <h3
                  className="font-semibold text-white mb-3"
                  style={{ fontSize: "clamp(28px, 3vw, 40px)", letterSpacing: "-0.02em" }}
                >
                  {card.title}
                </h3>
                <p style={{ fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,0.7)", maxWidth: 480 }}>
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: standard stack */}
        <div className="md:hidden space-y-6 pb-24">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden"
              style={{ minHeight: 360 }}
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${card.image})`,
                  filter: "grayscale(0.6) contrast(0.9)",
                }}
              />
              <div className="absolute inset-0" style={{ background: "rgba(10,11,12,0.7)" }} />
              <div className="relative z-10 flex flex-col justify-end h-full p-8" style={{ minHeight: 360 }}>
                <p
                  className="font-semibold uppercase mb-2"
                  style={{ fontSize: 12, letterSpacing: "0.1em", color: "#D34E36" }}
                >
                  {card.overline}
                </p>
                <h3 className="font-semibold text-white mb-2" style={{ fontSize: 28, letterSpacing: "-0.02em" }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: 16, lineHeight: 1.6, color: "rgba(255,255,255,0.7)" }}>
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
