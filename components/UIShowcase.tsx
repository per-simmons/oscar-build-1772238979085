"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/* ── Typewriter ── */
function Typewriter({ text, speed = 50 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, ++i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [inView, text, speed]);

  return (
    <span ref={ref}>
      {displayed}
      <span className="animate-pulse opacity-80">|</span>
    </span>
  );
}

/* ── Pulsing Dot Calendar ── */
function CalendarCard() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const activeDays = [3, 7, 8, 14, 15, 21, 22];

  return (
    <div className="grid grid-cols-7 gap-1.5">
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
        <div key={i} className="text-center text-[10px] font-medium text-white/40 pb-1">
          {d}
        </div>
      ))}
      {days.map((day) => {
        const isActive = activeDays.includes(day);
        return (
          <div
            key={day}
            className="relative flex items-center justify-center h-7 rounded text-xs"
            style={{
              background: isActive ? "rgba(211,78,54,0.2)" : "rgba(255,255,255,0.04)",
              color: isActive ? "#D34E36" : "rgba(255,255,255,0.4)",
              fontWeight: isActive ? 600 : 400,
            }}
          >
            {day}
            {day === 15 && (
              <span
                className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full animate-pulse"
                style={{ background: "#D34E36" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Data Feed ── */
function DataFeed() {
  const entries = [
    { time: "06:12", label: "Cortisol spike detected", value: "23.4 μg/dL" },
    { time: "07:45", label: "HRV recovery nominal", value: "68 ms" },
    { time: "09:30", label: "Glucose excursion", value: "142 mg/dL" },
    { time: "11:15", label: "VO₂ baseline stable", value: "44.2 mL/kg" },
    { time: "14:00", label: "Inflammation markers", value: "CRP 0.4" },
  ];
  const [visible, setVisible] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let i = 0;
          const interval = setInterval(() => {
            setVisible(++i);
            if (i >= entries.length) clearInterval(interval);
          }, 200);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [entries.length]);

  return (
    <div ref={ref} className="space-y-1.5">
      {entries.map((entry, i) => (
        <div
          key={i}
          className="flex items-center justify-between py-2 px-3 rounded-lg text-xs transition-all duration-300"
          style={{
            opacity: i < visible ? 1 : 0,
            transform: i < visible ? "translateY(0)" : "translateY(8px)",
            background: "rgba(255,255,255,0.04)",
          }}
        >
          <div className="flex items-center gap-3">
            <span className="text-white/30 font-mono text-[11px]">{entry.time}</span>
            <span className="text-white/70">{entry.label}</span>
          </div>
          <span className="font-mono text-[11px]" style={{ color: "#D34E36" }}>
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ── Card wrapper ── */
function ShowcaseCard({
  title,
  subtitle,
  children,
  delay,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-3xl overflow-hidden"
      style={{
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 12px 32px rgba(0,0,0,0.04)",
      }}
    >
      <div className="p-8">
        <p
          className="font-semibold uppercase mb-1"
          style={{ fontSize: 12, letterSpacing: "0.1em", color: "#D34E36" }}
        >
          {subtitle}
        </p>
        <h3
          className="font-semibold mb-6"
          style={{ fontSize: 24, letterSpacing: "-0.015em", color: "#111" }}
        >
          {title}
        </h3>

        {/* Simulated UI */}
        <div
          className="rounded-2xl p-5"
          style={{ background: "#0A0B0C", minHeight: 260 }}
        >
          {children}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main ── */
export default function UIShowcase() {
  return (
    <section className="py-24 md:py-40" style={{ background: "#F7F6F2" }}>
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
            The Interface
          </p>
          <h2
            className="font-semibold"
            style={{
              fontSize: "clamp(36px, 4vw, 56px)",
              letterSpacing: "-0.025em",
              color: "#111",
            }}
          >
            Intelligence you can <span className="accent-serif">feel</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ShowcaseCard title="Real-Time Status" subtitle="Metabolic Engine" delay={0}>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
                <span className="text-xs font-medium text-white/60">SYSTEM ACTIVE</span>
              </div>
              <p className="font-mono text-sm" style={{ color: "#D34E36" }}>
                <Typewriter text="Metabolic Switch Active — Ketone Flux 1.4 mmol/L" speed={45} />
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { label: "HRV", value: "68ms" },
                  { label: "RHR", value: "52bpm" },
                  { label: "SpO₂", value: "98%" },
                  { label: "Temp", value: "36.7°C" },
                ].map((m) => (
                  <div key={m.label} className="rounded-lg p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
                    <div className="text-[10px] text-white/40 uppercase font-medium">{m.label}</div>
                    <div className="text-sm font-mono text-white/90 mt-1">{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </ShowcaseCard>

          <ShowcaseCard title="Protocol Calendar" subtitle="Periodization" delay={0.15}>
            <CalendarCard />
          </ShowcaseCard>

          <ShowcaseCard title="Biomarker Feed" subtitle="Live Telemetry" delay={0.3}>
            <DataFeed />
          </ShowcaseCard>
        </div>
      </div>
    </section>
  );
}
