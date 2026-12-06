"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import RegistrationSlotsBadge from "@/components/events/RegistrationSlotsBadge";
import { EVENT_META } from "@/data/eventData";
import {
  Sparkles,
  Calendar,
  Monitor,
  Award,
  ArrowRight,
  Compass,
  Code2,
  Cpu,
  BarChart2,
} from "lucide-react";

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

      {/* Floating Decorative Element 1: Left */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.4 },
          x: { duration: 0.6, delay: 0.4 },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden lg:flex absolute left-8 xl:left-16 top-1/3 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-md border border-sky/40 shadow-soft text-xs text-navy z-10"
      >
        <div className="w-8 h-8 rounded-xl bg-ice text-primary-blue flex items-center justify-center border border-sky/30">
          <BarChart2 className="w-4 h-4" />
        </div>
        <div className="text-left">
          <span className="font-extrabold text-navy text-[11px] block">
            Visual Analytics
          </span>
          <span className="text-[10px] text-muted font-medium">
            Tableau · Power BI · Python
          </span>
        </div>
      </motion.div>

      {/* Floating Decorative Element 2: Right */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0, y: [0, 10, 0] }}
        transition={{
          opacity: { duration: 0.6, delay: 0.5 },
          x: { duration: 0.6, delay: 0.5 },
          y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="hidden lg:flex absolute right-8 xl:right-16 top-1/3 items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-md border border-sky/40 shadow-soft text-xs text-navy z-10"
      >
        <div className="w-8 h-8 rounded-xl bg-navy text-yellow flex items-center justify-center border border-navy">
          <Cpu className="w-4 h-4" />
        </div>
        <div className="text-left">
          <span className="font-extrabold text-navy text-[11px] block">
            AI Agent Systems
          </span>
          <span className="text-[10px] text-muted font-medium">
            Autonomous Project Expo
          </span>
        </div>
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Presenting Partners & University Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/90 border border-sky/40 text-[11px] sm:text-xs text-navy mb-4 shadow-sm"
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
          <span className="text-base sm:text-lg font-black uppercase tracking-[4px] sm:tracking-[5px] text-primary-blue block">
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
          className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight leading-[1] text-navy mb-4"
        >
          <span>{EVENT_META.name}</span>{" "}
          <span className="text-primary-blue">2K27</span>
        </motion.h1>

        {/* Tagline / Motto: EXPLORE · ANALYZE · INNOVATE */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="inline-block px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-navy text-yellow text-[11px] sm:text-xs md:text-sm font-black tracking-[2px] sm:tracking-[3px] uppercase shadow-md mb-6 border border-yellow/40"
        >
          {EVENT_META.motto}
        </motion.div>

        {/* Attractive Event Date & Mode Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-2.5 rounded-2xl bg-white border-2 border-primary-blue/30 shadow-card text-xs sm:text-sm font-extrabold text-navy mb-4"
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

        {/* Limited Registrations FOMO Callout */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.31 }}
          className="mb-7"
        >
          <RegistrationSlotsBadge variant="hero" />
        </motion.div>

        {/* Action Buttons: Register Now (to /register) & Explore Events (to /events) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <Button
            href="/register"
            variant="yellow"
            className="w-full sm:w-auto text-sm px-9 py-4 shadow-glow-yellow"
          >
            <span>Register Now</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            href="/events"
            variant="secondary"
            className="w-full sm:w-auto text-sm px-8 py-4"
          >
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
