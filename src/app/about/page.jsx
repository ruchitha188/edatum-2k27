"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { EVENT_META, ABOUT_SECTIONS } from "@/data/eventData";
import { COMMITTEE_DATA } from "@/data/membersData";
import { Compass, Cpu, Globe, Building2, Award, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";

const ICON_MAP = {
  Compass,
  Cpu,
  Globe,
};

export default function AboutPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-36 pb-24 circuit-pattern">
      <SectionHeading
        tag="About The Symposium"
        title="STRIDES: Exploring the Technology Frontiers"
        subtitle={`${EVENT_META.title} is the flagship national symposium organized by the ${EVENT_META.department} at ${EVENT_META.institution}, presented by ${EVENT_META.presentedBy} in association with ${EVENT_META.partner}.`}
      />

      {/* 3 Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {ABOUT_SECTIONS.map((section, idx) => {
          const Icon = ICON_MAP[section.icon] || Sparkles;
          return (
            <Card key={section.title} delay={idx * 0.1}>
              <div className="w-12 h-12 rounded-2xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue mb-5">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">
                {section.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed font-normal">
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
        className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-sky/30 shadow-card mb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ice border border-sky/40 text-primary-blue text-xs font-bold uppercase mb-4">
              <Building2 className="w-3.5 h-3.5" />
              <span>Host Institution Profile</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-navy mb-2">
              {EVENT_META.institution}
            </h3>
            <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full bg-yellow/30 text-navy border border-yellow/50 mb-4">
              {EVENT_META.accreditation}
            </span>
            <p className="text-xs text-muted mb-4 font-medium">
              📍 {EVENT_META.address}
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed mb-4">
              The <strong className="text-navy">{EVENT_META.department}</strong> fosters technical excellence, analytical mastery, and groundbreaking research in data engineering, artificial intelligence, and applied analytics.
            </p>
            <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
              In collaboration with <strong className="text-primary-blue">{EVENT_META.presentedBy}</strong> and the <strong className="text-primary-blue">{EVENT_META.partner}</strong>, EDATUM 2K27 provides an accessible national arena for ambitious learners to push technical boundaries.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/events" variant="yellow">
                Browse Contests
              </Button>
              <Button href="/members" variant="secondary">
                View Organizing Committee
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-ice/60 border border-sky/30 text-center">
              <span className="text-3xl font-black text-primary-blue block mb-1">Jan 8 & 9</span>
              <span className="text-xs uppercase tracking-wider text-muted font-bold">2027 Schedule</span>
            </div>
            <div className="p-6 rounded-2xl bg-ice/60 border border-sky/30 text-center">
              <span className="text-3xl font-black text-primary-blue block mb-1">3</span>
              <span className="text-xs uppercase tracking-wider text-muted font-bold">Flagship Contests</span>
            </div>
            <div className="p-6 rounded-2xl bg-ice/60 border border-sky/30 text-center">
              <span className="text-3xl font-black text-navy block mb-1">100%</span>
              <span className="text-xs uppercase tracking-wider text-muted font-bold">Online Platform</span>
            </div>
            <div className="p-6 rounded-2xl bg-ice/60 border border-sky/30 text-center">
              <span className="text-3xl font-black text-primary-blue block mb-1">Cash</span>
              <span className="text-xs uppercase tracking-wider text-muted font-bold">Awards & Goodies</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
