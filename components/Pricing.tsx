"use client";

import { motion } from "framer-motion";

const tiers = [
  {
    name: "Foundation",
    price: "$2,400",
    period: "/quarter",
    description: "Essential biomarker tracking and protocol guidance for the health-conscious individual.",
    features: [
      "Quarterly biomarker panel",
      "Personalized supplement stack",
      "Sleep architecture report",
      "Monthly check-in call",
      "Member portal access",
    ],
    featured: false,
    cta: "Get Started",
  },
  {
    name: "Protocol",
    price: "$6,800",
    period: "/quarter",
    badge: "Most Selected",
    description: "Full protocol with continuous monitoring, advanced diagnostics, and direct physician access.",
    features: [
      "Everything in Foundation",
      "Monthly advanced panels",
      "Genomic + microbiome analysis",
      "Wearable data integration",
      "Weekly physician consultations",
      "Custom intervention protocols",
      "Priority lab scheduling",
    ],
    featured: true,
    cta: "Begin Protocol",
  },
  {
    name: "Legacy",
    price: "$18,000",
    period: "/quarter",
    description: "Concierge-level health engineering with on-site assessments and 24/7 physician access.",
    features: [
      "Everything in Protocol",
      "Bi-weekly on-site assessments",
      "24/7 physician hotline",
      "Executive health retreat (annual)",
      "Family member coverage (2)",
      "Dedicated health engineer",
      "International clinic access",
    ],
    featured: false,
    cta: "Apply Now",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-40" style={{ background: "#F7F6F2" }}>
      <div className="mx-auto" style={{ maxWidth: 1440, padding: "0 max(5vw, 40px)" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p
            className="font-semibold uppercase mb-3"
            style={{ fontSize: 12, letterSpacing: "0.1em", color: "#D34E36" }}
          >
            Investment
          </p>
          <h2
            className="font-semibold"
            style={{
              fontSize: "clamp(36px, 4vw, 56px)",
              letterSpacing: "-0.025em",
              color: "#111",
            }}
          >
            Choose your <span className="accent-serif">protocol</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-3xl overflow-hidden flex flex-col"
              style={{
                background: tier.featured ? "#2A352E" : "#FFFFFF",
                border: tier.featured ? "none" : "1px solid rgba(0,0,0,0.08)",
                padding: tier.featured ? "40px 32px" : "32px",
                minHeight: 500,
              }}
            >
              {tier.badge && (
                <span
                  className="inline-flex self-start items-center px-3 py-1 rounded-full text-xs font-semibold text-white mb-4"
                  style={{ background: "#D34E36" }}
                >
                  {tier.badge}
                </span>
              )}

              <h3
                className="font-semibold mb-1"
                style={{
                  fontSize: 24,
                  letterSpacing: "-0.015em",
                  color: tier.featured ? "#FFFFFF" : "#111111",
                }}
              >
                {tier.name}
              </h3>

              <div className="flex items-baseline gap-1 mb-4">
                <span
                  className="font-semibold"
                  style={{
                    fontSize: "clamp(36px, 4vw, 56px)",
                    letterSpacing: "-0.025em",
                    color: tier.featured ? "#FFFFFF" : "#111111",
                  }}
                >
                  {tier.price}
                </span>
                <span
                  style={{
                    fontSize: 16,
                    color: tier.featured ? "rgba(255,255,255,0.5)" : "#888888",
                  }}
                >
                  {tier.period}
                </span>
              </div>

              <p
                className="mb-8"
                style={{
                  fontSize: 16,
                  lineHeight: 1.5,
                  color: tier.featured ? "rgba(255,255,255,0.7)" : "#666666",
                }}
              >
                {tier.description}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                      className="mt-0.5 shrink-0"
                    >
                      <path
                        d="M4 9L7.5 12.5L14 6"
                        stroke={tier.featured ? "#D34E36" : "#2A352E"}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span
                      style={{
                        fontSize: 16,
                        color: tier.featured ? "rgba(255,255,255,0.8)" : "#444444",
                      }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className="inline-flex items-center justify-center w-full text-base font-medium text-white py-3.5 rounded-full transition-all duration-200 hover:opacity-90"
                style={{
                  background: tier.featured ? "#D34E36" : "#0A0B0C",
                }}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
