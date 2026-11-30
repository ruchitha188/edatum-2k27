"use client";

import { motion } from "framer-motion";
import { EVENT_META } from "@/data/eventData";

export default function StatsBar() {
  const stats = [
    {
      label: "Dates",
      value: EVENT_META.datesShort,
      highlight: EVENT_META.year,
    },
    {
      label: "Platform Mode",
      value: EVENT_META.mode,
      highlight: "National Level",
    },
    {
      label: "Prize Pool",
      value: EVENT_META.prizePool,
      highlight: EVENT_META.prizeDetails,
    },
  ];

  return (
    <section className="w-full max-w-[1000px] mx-auto px-4 my-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative stats-bar-shine bg-white/[0.02] border border-white/10 backdrop-blur-2xl rounded-3xl md:rounded-full px-8 py-8 md:py-10 shadow-glass flex flex-col md:flex-row justify-around items-center gap-6"
      >
        {stats.map((stat, idx) => (
          <div
            key={stat.label}
            className={`text-center flex-1 w-full ${
              idx !== stats.length - 1
                ? "md:border-r md:border-white/10 pb-6 md:pb-0 border-b border-white/10 md:border-b-0"
                : ""
            }`}
          >
            <h3 className="text-xs font-semibold uppercase tracking-[2px] text-white/60 mb-2">
              {stat.label}
            </h3>
            <p className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {stat.value}
            </p>
            <span className="block mt-1.5 text-xs sm:text-sm font-semibold text-accent">
              {stat.highlight}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
