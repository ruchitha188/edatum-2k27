"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { EVENT_META } from "@/data/eventData";
import { Sparkles, Calendar, Monitor, Award, ArrowRight, Compass } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center text-center px-4 pt-36 pb-16 overflow-hidden circuit-pattern">
      {/* Futuristic Blue Technology Background & Network Patterns */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-sky/25 via-primary-blue/15 to-transparent rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-12 right-12 w-[350px] h-[350px] bg-ice rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-sky/10 rounded-full blur-2xl pointer-events-none z-0" />

      {/* Massive Digital Watermark Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] font-black text-primary-blue/[0.035] select-none pointer-events-none whitespace-nowrap z-0">
        {EVENT_META.name}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Presenting Partners & University Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-sky/40 text-xs text-navy mb-4 shadow-sm"
        >
          <span className="font-extrabold text-navy">
            {EVENT_META.institution}
          </span>
          <span className="text-muted/40">•</span>
          <span className="font-semibold text-primary-blue">
            Presented by {EVENT_META.presentedBy}
          </span>
        </motion.div>

        {/* Department Name */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="text-xs sm:text-sm font-bold uppercase tracking-widest text-muted mb-3"
        >
          {EVENT_META.department}
        </motion.div>

        {/* STRIDES Theme Callout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-1"
        >
          <span className="text-base sm:text-lg font-black uppercase tracking-[5px] text-primary-blue block">
            {EVENT_META.theme}
          </span>
          <span className="text-xs sm:text-sm italic font-medium text-muted block -mt-0.5">
            {EVENT_META.subtitle}
          </span>
        </motion.div>

        {/* Large Prominent Main Heading: EDATUM 2K27 */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[1] text-navy mb-4"
        >
          <span>{EVENT_META.name}</span>{" "}
          <span className="text-primary-blue">2K27</span>
        </motion.h1>

        {/* Tagline / Motto: EXPLORE · ANALYZE · INNOVATE */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="inline-block px-6 py-2 rounded-full bg-navy text-yellow text-xs sm:text-sm font-black tracking-[3px] uppercase shadow-md mb-6 border border-yellow/40"
        >
          {EVENT_META.motto}
        </motion.div>

        {/* Attractive Event Date & Mode Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="inline-flex flex-wrap items-center justify-center gap-3 px-6 py-2.5 rounded-2xl bg-white border-2 border-primary-blue/30 shadow-card text-xs sm:text-sm font-extrabold text-navy mb-8"
        >
          <div className="flex items-center gap-1.5 text-primary-blue">
            <Calendar className="w-4 h-4" />
            <span>{EVENT_META.dates}</span>
          </div>
          <span className="text-sky/60">•</span>
          <div className="flex items-center gap-1.5 text-navy">
            <Monitor className="w-4 h-4 text-primary-blue" />
            <span className="px-2.5 py-0.5 rounded-md bg-yellow text-navy font-black text-xs uppercase tracking-wider">
              {EVENT_META.mode}
            </span>
          </div>
        </motion.div>

        {/* Action Buttons: Register Now (to /register) & Explore Events (to /events) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/register" variant="yellow" className="text-sm px-9 py-4 shadow-glow-yellow">
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button href="/events" variant="secondary" className="text-sm px-8 py-4">
            Explore Events
          </Button>
        </motion.div>
      </div>

      {/* Animated Scroll Mouse Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none"
      >
        <div className="w-[22px] h-[34px] border-2 border-navy/40 rounded-full relative">
          <div className="w-1 h-2 bg-primary-blue rounded-full absolute top-1.5 left-1/2 -translate-x-1/2 animate-scrollWheel" />
        </div>
        <span className="text-[9px] tracking-[2px] uppercase text-muted font-bold">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
