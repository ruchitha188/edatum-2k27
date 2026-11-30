"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPETITIONS } from "@/data/eventData";

export default function CompetitionsHighlight() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
          5 Major Competitions
        </h2>
        <p className="text-base sm:text-lg text-muted max-w-xl mx-auto font-light mb-8">
          Pushing the boundaries of Data Science, AI, and Innovation.
        </p>

        {/* Competition Pill Tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {COMPETITIONS.map((comp) => (
            <Link
              key={comp.id}
              href={`/events/${comp.slug}`}
              className="px-5 py-2.5 rounded-full bg-white/[0.03] border border-white/10 text-sm text-muted hover:text-white hover:border-accent hover:bg-accent/[0.08] hover:-translate-y-0.5 transition-all duration-200"
            >
              {comp.title.replace("Data ", "")}
            </Link>
          ))}
        </div>

        <div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-white transition-colors"
          >
            <span>View All Events & Guidelines</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
