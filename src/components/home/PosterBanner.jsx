"use client";

import { motion } from "framer-motion";
import { EVENT_META } from "@/data/eventData";
import { Calendar, Monitor, Award, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PosterBanner() {
  return (
    <section className="max-w-[1100px] mx-auto px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-panel rounded-3xl p-8 sm:p-12 relative overflow-hidden text-center border border-white/10 shadow-2xl"
      >
        {/* Decorative Ambient Accents */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Official Event Announcement</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            {EVENT_META.title}
          </h2>

          <p className="text-base sm:text-lg text-muted mb-8 leading-relaxed">
            Organized by the{" "}
            <strong className="text-white font-semibold">{EVENT_META.department}</strong> at{" "}
            <strong className="text-white font-semibold">{EVENT_META.institution}</strong>.
            Presented by{" "}
            <span className="text-accent font-semibold">{EVENT_META.presentedBy}</span>.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center">
              <Calendar className="w-6 h-6 text-accent mb-2" />
              <span className="text-xs uppercase tracking-wider text-muted font-semibold">Event Dates</span>
              <span className="text-sm font-bold text-white mt-1">{EVENT_META.dates}</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center">
              <Monitor className="w-6 h-6 text-accent mb-2" />
              <span className="text-xs uppercase tracking-wider text-muted font-semibold">Event Mode</span>
              <span className="text-sm font-bold text-white mt-1">100% {EVENT_META.mode}</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center">
              <Award className="w-6 h-6 text-accent mb-2" />
              <span className="text-xs uppercase tracking-wider text-muted font-semibold">Prize Pool</span>
              <span className="text-sm font-bold text-white mt-1">{EVENT_META.prizePool} Prizes</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/events" variant="primary">
              Register for Contests
            </Button>
            <Button href="/about" variant="secondary">
              Event Overview
            </Button>
          </div>

          <p className="text-xs text-muted/60 mt-6 font-medium">
            {EVENT_META.title} — Official National Convergence
          </p>
        </div>
      </motion.div>
    </section>
  );
}
