"use client";

import { motion } from "framer-motion";
import { Calendar, Monitor, Building2, Cpu, Award } from "lucide-react";
import { EVENT_META } from "@/data/eventData";

export default function EventHighlights() {
  const highlights = [
    {
      label: "Event Dates",
      value: EVENT_META.dates,
      detail: "Two Days of Competitions",
      icon: Calendar,
      color: "text-primary-blue",
      badge: "JAN 2027",
    },
    {
      label: "Session Mode",
      value: EVENT_META.mode,
      detail: "Live National Virtual Platform",
      icon: Monitor,
      color: "text-navy",
      badge: "100% ONLINE",
    },
    {
      label: "Host Institution",
      value: EVENT_META.institution,
      detail: EVENT_META.accreditation,
      icon: Building2,
      color: "text-primary-blue",
      badge: "SURAMPALEM, A.P.",
    },
    {
      label: "Academic Department",
      value: "CSE (Data Science)",
      detail: `Presented by ${EVENT_META.presentedBy}`,
      icon: Cpu,
      color: "text-navy",
      badge: "STRIDES 2K27",
    },
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center mb-8">
        <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 mb-2 shadow-xs">
          Key Information
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-navy tracking-tight">
          Event Highlights
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border-2 border-sky/30 rounded-3xl p-6 shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-ice flex items-center justify-center text-primary-blue border border-sky/30">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-yellow text-navy border border-yellow/50">
                    {item.badge}
                  </span>
                </div>
                <span className="text-xs uppercase tracking-wider text-muted font-bold block mb-1">
                  {item.label}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-navy leading-snug mb-1">
                  {item.value}
                </h3>
              </div>
              <p className="text-xs text-muted/80 font-medium pt-3 border-t border-sky/20 mt-3">
                {item.detail}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
