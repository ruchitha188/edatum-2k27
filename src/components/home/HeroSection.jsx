"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { EVENT_META } from "@/data/eventData";
import { Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-4 pt-32 pb-16 overflow-hidden">
      {/* Massive Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] font-black text-white/[0.015] select-none pointer-events-none whitespace-nowrap z-0">
        {EVENT_META.name}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Organization / Presentation Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-accent mb-6 shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span className="font-semibold text-white/90">
            {EVENT_META.institution}
          </span>
          <span className="text-white/40">|</span>
          <span className="text-muted">{EVENT_META.department}</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 gradient-text"
        >
          The Future of
          <br />
          Data Science.
        </motion.h1>

        {/* Lead Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-muted max-w-2xl mx-auto font-light leading-relaxed mb-8"
        >
          <strong className="font-semibold text-white">STRIDES</strong> — A national-level Data Science convergence.
          Presented by{" "}
          <span className="text-accent font-medium">{EVENT_META.presentedBy}</span>. Join students, innovators, and mentors for flagship contests.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/events" variant="primary">
            Register Now
          </Button>
          <Button href="/about" variant="secondary">
            Learn More
          </Button>
        </motion.div>
      </div>

      {/* Animated Scroll Mouse Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <div className="w-[24px] h-[38px] border-2 border-white/60 rounded-full relative">
          <div className="w-1 h-2 bg-accent rounded-full absolute top-2 left-1/2 -translate-x-1/2 animate-scrollWheel" />
        </div>
        <span className="text-[10px] tracking-[2px] uppercase text-white/50 font-semibold">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
