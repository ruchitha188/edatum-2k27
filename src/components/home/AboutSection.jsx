"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Building2, Sparkles, Target, Compass } from "lucide-react";
import Button from "@/components/ui/Button";
import { EVENT_META } from "@/data/eventData";

export default function AboutSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-sky/30 shadow-card"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 mb-3 shadow-xs">
              About The Event
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight mb-4">
              Pioneering Data Science & AI Convergence
            </h2>
            <p className="text-base text-navy/90 font-medium leading-relaxed mb-4">
              <strong className="text-primary-blue font-bold">{EVENT_META.title}</strong> is a national-level Data Science symposium organised by the{" "}
              <strong className="text-navy">{EVENT_META.department}</strong> at{" "}
              <strong className="text-navy">{EVENT_META.institution}</strong> ({EVENT_META.accreditation}).
            </p>
            <p className="text-sm text-muted leading-relaxed mb-6 font-normal">
              Presented by <strong className="text-primary-blue">{EVENT_META.presentedBy}</strong> in partnership with the{" "}
              <strong className="text-navy">{EVENT_META.partner}</strong>, EDATUM 2K27 empowers student innovators across India to tackle complex data challenges, build functional agent systems, and translate insights into tangible impact.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Button href="/about" variant="blue" className="text-xs px-7 py-3.5">
                <span>Read More</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button href="/events" variant="secondary" className="text-xs px-7 py-3.5">
                Explore Contests
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-ice/70 border border-sky/30">
              <Compass className="w-6 h-6 text-primary-blue mb-2" />
              <strong className="text-sm font-black text-navy block mb-1">
                {EVENT_META.theme}
              </strong>
              <p className="text-xs text-muted leading-relaxed">
                Exploring technology frontiers through hands-on data experimentation.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-ice/70 border border-sky/30">
              <Target className="w-6 h-6 text-primary-blue mb-2" />
              <strong className="text-sm font-black text-navy block mb-1">
                CSE (Data Science)
              </strong>
              <p className="text-xs text-muted leading-relaxed">
                Fostering academic rigor, analytical thinking, and ethical AI development.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-ice/70 border border-sky/30">
              <Building2 className="w-6 h-6 text-primary-blue mb-2" />
              <strong className="text-sm font-black text-navy block mb-1">
                Pragati University
              </strong>
              <p className="text-xs text-muted leading-relaxed">
                NAAC A+ Accredited institution driving regional innovation and research.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-ice/70 border border-sky/30">
              <Sparkles className="w-6 h-6 text-primary-blue mb-2" />
              <strong className="text-sm font-black text-navy block mb-1">
                PATHUB & SDS
              </strong>
              <p className="text-xs text-muted leading-relaxed">
                Advanced industry-aligned computing and mentorship platform.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
