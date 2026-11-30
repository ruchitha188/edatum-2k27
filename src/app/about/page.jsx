"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { EVENT_META, ABOUT_SECTIONS } from "@/data/eventData";
import { TrendingUp, Users, Target, ShieldCheck, Sparkles, Building2 } from "lucide-react";

const ICON_MAP = {
  TrendingUp,
  Users,
  Target,
};

export default function AboutPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-20">
      <SectionHeading
        tag="About STRIDES"
        title="Pioneering Data Science Innovation"
        subtitle={`${EVENT_META.title} is the flagship national symposium organized by the ${EVENT_META.department} at ${EVENT_META.institution}, presented by ${EVENT_META.presentedBy}.`}
      />

      {/* 3 Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {ABOUT_SECTIONS.map((section, idx) => {
          const Icon = ICON_MAP[section.icon] || Sparkles;
          return (
            <Card key={section.title} delay={idx * 0.1}>
              <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {section.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed font-light">
                {section.body}
              </p>
            </Card>
          );
        })}
      </div>

      {/* Institutional Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase mb-4">
              <Building2 className="w-3.5 h-3.5" />
              <span>Organizer Background</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
              {EVENT_META.institution}
            </h3>
            <p className="text-sm sm:text-base text-muted leading-relaxed mb-4">
              The <strong className="text-white">{EVENT_META.department}</strong> is dedicated to preparing future leaders in artificial intelligence, data engineering, and predictive modeling.
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
              In partnership with <strong className="text-accent">{EVENT_META.presentedBy}</strong>, this symposium serves as a collaborative launchpad for students to tackle real-world analytical hurdles and explore transformative research.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/events" variant="primary">
                Explore Contests
              </Button>
              <Button href="/members" variant="secondary">
                View Coordinators
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
              <span className="text-3xl font-extrabold text-accent block mb-1">2</span>
              <span className="text-xs uppercase tracking-wider text-muted font-semibold">Event Days</span>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
              <span className="text-3xl font-extrabold text-accent block mb-1">5</span>
              <span className="text-xs uppercase tracking-wider text-muted font-semibold">Flagship Contests</span>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
              <span className="text-3xl font-extrabold text-accent block mb-1">100%</span>
              <span className="text-xs uppercase tracking-wider text-muted font-semibold">Online Platform</span>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
              <span className="text-3xl font-extrabold text-accent block mb-1">₹15K+</span>
              <span className="text-xs uppercase tracking-wider text-muted font-semibold">Prize Rewards</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
