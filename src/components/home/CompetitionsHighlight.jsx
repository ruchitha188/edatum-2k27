"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BarChart3, Video, Bot, Sparkles } from "lucide-react";
import { COMPETITIONS, EVENT_META } from "@/data/eventData";

const ICON_MAP = {
  BarChart3,
  Video,
  Bot,
};

export default function CompetitionsHighlight() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 mb-3 shadow-xs">
          Flagship Contests
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy tracking-tight mb-3">
          3 Major National Competitions
        </h2>
        <p className="text-base sm:text-lg text-muted max-w-xl mx-auto font-normal mb-10">
          Tailored challenges testing your analytics, creative storytelling, and autonomous AI engineering.
        </p>

        {/* 3 Prominent Competition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {COMPETITIONS.map((comp, idx) => {
            const Icon = ICON_MAP[comp.icon] || Sparkles;
            return (
              <motion.div
                key={comp.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white border-2 border-sky/30 rounded-3xl p-7 text-left shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-ice border border-sky/30 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-yellow/20 text-navy border border-yellow/40">
                      {comp.format}
                    </span>
                  </div>

                  <span className="text-xs font-bold text-sky uppercase tracking-wider block mb-1">
                    {comp.title.toUpperCase()}
                  </span>
                  <h3 className="text-2xl font-black text-navy mb-2 group-hover:text-primary-blue transition-colors">
                    {comp.subtitle}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed font-normal mb-6">
                    {comp.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-sky/20 flex items-center justify-between">
                  <Link
                    href={`/events/${comp.slug}`}
                    className="text-xs font-extrabold uppercase tracking-wider text-primary-blue group-hover:text-navy flex items-center gap-1"
                  >
                    <span>View Guidelines</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <a
                    href={comp.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold px-4 py-2 rounded-full bg-yellow text-navy hover:bg-yellow-hover border border-yellow/50 shadow-xs"
                  >
                    Register
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-primary-blue transition-colors px-6 py-2.5 rounded-full bg-ice border border-sky/40 hover:bg-sky/20"
          >
            <span>Explore All Rules, Rounds & Prizes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
