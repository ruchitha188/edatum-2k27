"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BarChart3, Video, Bot, ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import RegistrationSlotsBadge from "@/components/events/RegistrationSlotsBadge";
import { COMPETITIONS } from "@/data/eventData";

const ICON_MAP = {
  BarChart3,
  Video,
  Bot,
};

export default function EventsSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 mb-3 shadow-xs">
          Flagship Competitions
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy tracking-tight mb-3">
          Events & Contests
        </h2>
        <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto font-normal">
          Explore our three official flagship competitions designed to test your technical skills in visualization, narrative video presentation, and autonomous AI prototypes.
        </p>
      </div>

      {/* Exactly 3 Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {COMPETITIONS.slice(0, 3).map((event, idx) => {
          const Icon = ICON_MAP[event.icon] || BarChart3;
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="bg-white border-2 border-sky/30 rounded-3xl p-8 relative flex flex-col justify-between shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-navy px-3 py-1 rounded-full bg-yellow/30 border border-yellow/50">
                    {`Event ${event.number}`}
                  </span>
                </div>

                <span className="text-xs font-bold text-sky uppercase tracking-wider block mb-1">
                  {event.title}
                </span>
                <h3 className="text-2xl font-black text-navy mb-2 group-hover:text-primary-blue transition-colors">
                  {event.subtitle}
                </h3>

                <p className="text-sm text-muted leading-relaxed font-normal mb-5">
                  {event.description}
                </p>

                <RegistrationSlotsBadge eventTitle={event.title} variant="card" className="mb-5" />
              </div>

              <div className="pt-5 border-t border-sky/20 flex items-center justify-between gap-3">
                <Button
                  href={`/register?event=${event.slug}`}
                  variant="yellow"
                  className="text-xs px-5 py-2.5 shadow-sm"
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
            </motion.div>
          );
        })}
      </div>

      <div className="text-center">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-primary-blue transition-colors px-6 py-3 rounded-full bg-ice border border-sky/40 hover:bg-sky/20"
        >
          <span>Explore All 3 Contests & Guidelines</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
