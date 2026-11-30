"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { BarChart3, Video, Bot, ArrowUpRight, CheckCircle2 } from "lucide-react";

const ICON_MAP = {
  BarChart3,
  Video,
  Bot,
};

export default function EventCard({ event, index = 0 }) {
  const IconComponent = ICON_MAP[event.icon] || BarChart3;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white border-2 border-sky/30 rounded-3xl p-8 relative flex flex-col justify-between shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all duration-300 group"
    >
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="w-12 h-12 rounded-2xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-navy px-3 py-1 rounded-full bg-yellow/30 border border-yellow/50">
            {event.format}
          </span>
        </div>

        <span className="text-xs font-bold text-sky uppercase tracking-wider block mb-1">
          {event.title.toUpperCase()}
        </span>
        <h3 className="text-2xl font-black text-navy mb-2 group-hover:text-primary-blue transition-colors">
          {event.subtitle}
        </h3>

        <p className="text-sm text-muted leading-relaxed font-normal mb-6">
          {event.shortDescription}
        </p>
      </div>

      <div className="pt-5 border-t border-sky/20 flex items-center justify-between gap-3">
        <Button
          href={event.registrationLink}
          variant="yellow"
          className="text-xs px-5 py-2.5 shadow-sm"
          target="_blank"
        >
          Register Now
        </Button>
        <Link
          href={`/events/${event.slug}`}
          className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-primary-blue hover:text-navy transition-colors py-2 px-3 rounded-full hover:bg-ice"
        >
          <span>Guidelines</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}
