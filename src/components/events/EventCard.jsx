"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import RegistrationSlotsBadge from "@/components/events/RegistrationSlotsBadge";
import {
  BarChart3,
  Video,
  Bot,
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  Play,
  Cpu,
  Layers,
  Sparkles,
  PieChart,
} from "lucide-react";

/**
 * Custom tailored visual illustration for each competition:
 * - DATA VISTA: Dashboard & analytics graphics
 * - DATA GLIMPSE: Video play & storytelling graphics
 * - DATA NEXUS: AI Agents & connected systems graphics
 */
function EventGraphic({ slug }) {
  if (slug === "data-vista") {
    return (
      <div className="relative w-full h-36 rounded-2xl bg-gradient-to-br from-ice via-white to-sky/20 border border-sky/30 overflow-hidden p-4 flex flex-col justify-between mb-6 group-hover:border-primary-blue transition-colors">
        <div className="flex items-center justify-between text-xs font-bold text-primary-blue">
          <div className="flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 text-primary-blue" />
            <span className="uppercase tracking-wider text-[11px]">Analytics Dashboard</span>
          </div>
          <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-sky/40 text-navy font-extrabold">
            Tableau · Power BI · Python
          </span>
        </div>

        {/* Dashboard graphic mockup */}
        <div className="grid grid-cols-5 gap-2 items-end h-16 pt-2">
          <div className="h-[40%] bg-sky/40 rounded-t group-hover:h-[60%] transition-all duration-300" />
          <div className="h-[75%] bg-primary-blue rounded-t group-hover:h-[90%] transition-all duration-300" />
          <div className="h-[55%] bg-sky rounded-t group-hover:h-[70%] transition-all duration-300" />
          <div className="h-[90%] bg-navy rounded-t group-hover:h-[100%] transition-all duration-300" />
          <div className="h-[65%] bg-yellow rounded-t group-hover:h-[80%] transition-all duration-300" />
        </div>

        <div className="flex items-center justify-between text-[10px] text-muted font-semibold pt-1 border-t border-sky/20">
          <span>Metrics & Exploratory Insights</span>
          <span className="text-primary-blue font-bold">Interactive Charts</span>
        </div>
      </div>
    );
  }

  if (slug === "data-glimpse") {
    return (
      <div className="relative w-full h-36 rounded-2xl bg-gradient-to-br from-ice via-white to-sky/20 border border-sky/30 overflow-hidden p-4 flex flex-col justify-between mb-6 group-hover:border-primary-blue transition-colors">
        <div className="flex items-center justify-between text-xs font-bold text-primary-blue">
          <div className="flex items-center gap-1.5">
            <Video className="w-4 h-4 text-primary-blue" />
            <span className="uppercase tracking-wider text-[11px]">Storytelling & Video</span>
          </div>
          <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-sky/40 text-navy font-extrabold">
            AI Video · Motion Graphics
          </span>
        </div>

        {/* Video Player & Story Timeline Mockup */}
        <div className="flex items-center justify-center relative py-2">
          <div className="w-12 h-12 rounded-full bg-primary-blue text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:bg-navy transition-all duration-300">
            <Play className="w-5 h-5 ml-0.5 fill-current" />
          </div>
          <div className="absolute right-4 top-2 text-[10px] text-muted font-bold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>AI Narrative</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-muted font-semibold pt-1 border-t border-sky/20">
          <span>Timeline Pacing & Visual Narrative</span>
          <span className="text-primary-blue font-bold">Storytelling Engine</span>
        </div>
      </div>
    );
  }

  // DATA NEXUS
  return (
    <div className="relative w-full h-36 rounded-2xl bg-gradient-to-br from-ice via-white to-sky/20 border border-sky/30 overflow-hidden p-4 flex flex-col justify-between mb-6 group-hover:border-primary-blue transition-colors">
      <div className="flex items-center justify-between text-xs font-bold text-primary-blue">
        <div className="flex items-center gap-1.5">
          <Bot className="w-4 h-4 text-primary-blue" />
          <span className="uppercase tracking-wider text-[11px]">AI Agents & Systems</span>
        </div>
        <span className="text-[10px] bg-white px-2 py-0.5 rounded border border-sky/40 text-navy font-extrabold">
          Autonomous Agents · Expo
        </span>
      </div>

      {/* Connected Nodes Mockup */}
      <div className="flex items-center justify-around py-2">
        <div className="p-2 rounded-xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue">
          <Cpu className="w-5 h-5" />
        </div>
        <div className="h-0.5 flex-1 bg-gradient-to-r from-sky to-primary-blue mx-2" />
        <div className="w-10 h-10 rounded-full bg-navy text-yellow flex items-center justify-center font-black text-xs shadow-sm">
          <Bot className="w-5 h-5" />
        </div>
        <div className="h-0.5 flex-1 bg-gradient-to-r from-primary-blue to-sky mx-2" />
        <div className="p-2 rounded-xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue">
          <Layers className="w-5 h-5" />
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-muted font-semibold pt-1 border-t border-sky/20">
        <span>Autonomous Agent Pipelines</span>
        <span className="text-primary-blue font-bold">Real-World Expo</span>
      </div>
    </div>
  );
}

export default function EventCard({ event, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white border-2 border-sky/30 rounded-3xl p-8 relative flex flex-col justify-between shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all duration-300 group"
    >
      <div>
        {/* Top Header: Event Number & Category Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-navy text-yellow border border-yellow/40">
            {`Event ${event.number}`}
          </span>
          <span className="text-xs font-extrabold uppercase tracking-wider text-primary-blue px-3 py-1 rounded-full bg-ice border border-sky/30">
            {event.category}
          </span>
        </div>

        {/* Dedicated Visual Illustration */}
        <EventGraphic slug={event.slug} />

        {/* Event Name */}
        <h3 className="text-2xl sm:text-3xl font-black text-navy mb-2 group-hover:text-primary-blue transition-colors tracking-tight">
          {event.title}
        </h3>

        {/* Category Subtitle */}
        <span className="inline-block text-xs uppercase font-extrabold tracking-wider text-muted mb-4">
          Category: {event.category}
        </span>

        {/* Full Official Description (Exact Word-For-Word) */}
        <p className="text-sm text-navy/85 leading-relaxed font-normal mb-5">
          {event.description}
        </p>

        {/* Live Slot Availability & Limited Capacity FOMO */}
        <RegistrationSlotsBadge eventTitle={event.title} variant="card" className="mb-5" />
      </div>

      {/* Action Buttons: View Details & Register Now */}
      <div className="pt-6 border-t border-sky/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <Link
          href={`/events/${event.slug}`}
          className="inline-flex items-center justify-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary-blue hover:text-navy transition-colors py-3 px-4 rounded-full bg-ice border border-sky/30 hover:bg-sky/20"
        >
          <span>View Details</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>

        <Button
          href={`/register?event=${event.slug}`}
          variant="yellow"
          className="text-xs px-6 py-3 shadow-glow-yellow"
        >
          Register Now
        </Button>
      </div>
    </motion.article>
  );
}
