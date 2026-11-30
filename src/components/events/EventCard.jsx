"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { BrainCircuit, BarChart3, Sparkles, Rocket, Cpu, ArrowUpRight } from "lucide-react";

const ICON_MAP = {
  BrainCircuit,
  BarChart3,
  Sparkles,
  Rocket,
  Cpu,
};

export default function EventCard({ event, index = 0 }) {
  const IconComponent = ICON_MAP[event.icon] || Sparkles;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel rounded-3xl p-8 relative flex flex-col justify-between hover:-translate-y-2 group"
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 group-hover:bg-accent group-hover:text-black transition-all duration-300">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-accent px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
            {event.format}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2 group-hover:text-accent transition-colors">
          {event.title}
        </h3>

        <p className="text-xs uppercase tracking-wider text-muted font-semibold mb-3">
          {event.subtitle}
        </p>

        <p className="text-sm text-muted/90 leading-relaxed font-light mb-6">
          {event.shortDescription}
        </p>
      </div>

      <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-3">
        <Button
          href={event.registrationLink}
          variant="primary"
          className="text-xs px-5 py-2.5"
          target="_blank"
        >
          Register
        </Button>
        <Link
          href={`/events/${event.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-white/70 hover:text-accent transition-colors py-2 px-3 rounded-full hover:bg-white/5"
        >
          <span>Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
