"use client";

import { motion } from "framer-motion";
import { EVENT_META } from "@/data/eventData";
import { Calendar, Monitor, Award, Globe } from "lucide-react";

export default function StatsBar() {
  const stats = [
    {
      label: "Event Dates",
      value: EVENT_META.datesShort,
      highlight: "Online Platform",
      icon: Calendar,
    },
    {
      label: "Participation Mode",
      value: "100% Online",
      highlight: "National Level Convergence",
      icon: Monitor,
    },
    {
      label: "Flagship Rewards",
      value: "Cash Prizes",
      highlight: "Merit Credentials & Goodies",
      icon: Award,
    },
  ];

  return (
    <section className="w-full max-w-[1050px] mx-auto px-4 my-14">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-gradient-to-r from-ice via-white to-ice border-2 border-sky/40 rounded-3xl md:rounded-full px-8 py-8 md:py-9 shadow-card flex flex-col md:flex-row justify-around items-center gap-6"
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className={`text-center flex-1 w-full ${
                idx !== stats.length - 1
                  ? "md:border-r md:border-sky/30 pb-6 md:pb-0 border-b border-sky/30 md:border-b-0"
                  : ""
              }`}
            >
              <div className="flex items-center justify-center gap-1.5 mb-1.5 text-primary-blue">
                <Icon className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-[1.5px] text-muted">
                  {stat.label}
                </h3>
              </div>
              <p className="text-2xl sm:text-3xl font-black text-navy leading-tight">
                {stat.value}
              </p>
              <span className="inline-block mt-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-yellow/30 text-navy border border-yellow/40">
                {stat.highlight}
              </span>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}
