
Audit the Events & Contests page against the official EDATUM 2K27 event descriptions supplied in the development requirements.

  Verify:

1. DATA VISTA – Data Visualisation.
2. DATA GLIMPSE – Data Storytelling(Video).
3. DATA NEXUS – Project Expo(with Agents).

Check every word of all three descriptions.

  Ensure:
- No missing sentences.
- No altered meaning.
- No previous competition names.
- No duplicate event cards.
- Correct spelling everywhere.
- All event cards display the correct categories.

Correct any mismatches without changing the established design.

Report the verification results.
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Calendar,
  Monitor,
  Building2,
  Cpu,
  Compass,
  Sparkles,
  BarChart3,
  Video,
  Bot,
  Lightbulb,
  Workflow,
  ArrowRight,
  Award,
  CheckCircle2,
  ShieldCheck,
  Target,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import { EVENT_META } from "@/data/eventData";

export default function AboutPage() {
  const objectives = [
    {
      title: "Data Analysis",
      subtitle: "Quantitative Precision",
      description:
        "Developing analytical rigor to clean, model, and extract actionable empirical insights from structured and unstructured datasets.",
      icon: Target,
      color: "text-primary-blue",
    },
    {
      title: "Data Visualization",
      subtitle: "Intuitive Dashboard Design",
      description:
        "Transforming complex multidimensional data into intuitive, aesthetically compelling visual dashboards using modern charting suites.",
      icon: BarChart3,
      color: "text-navy",
    },
    {
      title: "Data Storytelling",
      subtitle: "Communicating Insights",
      description:
        "Bridging technical analytics with executive communication, enabling students to craft persuasive narrative presentations and videos.",
      icon: Video,
      color: "text-primary-blue",
    },
    {
      title: "Innovative Project Development",
      subtitle: "Next-Gen Software & Agents",
      description:
        "Architecting robust AI-driven prototypes, intelligent autonomous agent workflows, and scalable data pipelines to solve practical problems.",
      icon: Bot,
      color: "text-navy",
    },
    {
      title: "Practical Applications of Technology",
      subtitle: "Real-World Impact",
      description:
        "Applying modern computation to societal challenges across healthcare, smart governance, sustainable agriculture, and financial technology.",
      icon: Lightbulb,
      color: "text-primary-blue",
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-36 pb-24 circuit-pattern">
      {/* Top Breadcrumb / Tag */}
      <div className="text-center mb-6">
        <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 shadow-xs">
          National Level Data Science Convergence
        </span>
      </div>

      {/* Main Page Title */}
      <SectionHeading
        title="About EDATUM 2K27 – STRIDES"
        subtitle={`Organised by the ${EVENT_META.department} at ${EVENT_META.institution}, presented by ${EVENT_META.presentedBy} in association with the ${EVENT_META.partner}.`}
      />

      {/* ========================================================
          1. ABOUT EDATUM & 2. ABOUT STRIDES
          ======================================================== */}
      <section className="mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-sky/30 shadow-card"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary-blue block mb-2">
                1. About EDATUM
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight mb-4">
                National Convergence of Data Minds
              </h2>
              <p className="text-base text-navy/90 font-medium leading-relaxed mb-4">
                <strong className="text-primary-blue font-bold">EDATUM 2K27</strong> is a premier national Data Science event organized by the{" "}
                <strong className="text-navy">{EVENT_META.department}</strong> at{" "}
                <strong className="text-navy">{EVENT_META.institution}</strong> ({EVENT_META.accreditation}).
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed font-normal mb-6">
                The symposium brings together undergraduate, postgraduate, and early-stage researchers from across the country to demonstrate computational innovation, foster academic synergy, and compete across specialized data disciplines.
              </p>

              {/* STRIDES Motto Display */}
              <div className="pt-6 border-t border-sky/20">
                <span className="text-xs uppercase font-extrabold tracking-widest text-primary-blue block mb-2">
                  2. About STRIDES
                </span>
                <div className="inline-block px-5 py-2 rounded-full bg-navy text-yellow text-xs sm:text-sm font-black tracking-[3px] uppercase shadow-sm mb-4 border border-yellow/40">
                  {EVENT_META.motto}
                </div>
                <h3 className="text-xl font-black text-navy mb-2">
                  {EVENT_META.theme} — {EVENT_META.subtitle}
                </h3>
                <p className="text-sm text-muted leading-relaxed font-normal">
                  STRIDES embodies a technology-focused identity rooted in active discovery, mathematical rigor, and software innovation. It challenges participants to question assumptions through data analysis, express insights through clear visuals, and engineer functional solutions that define technological frontiers.
                </p>
              </div>
            </div>

            {/* Quick Fast Facts Pillar */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="p-6 rounded-2xl bg-ice/70 border border-sky/30 text-center">
                <span className="text-xs uppercase tracking-wider text-muted font-bold block mb-1">
                  Event Schedule
                </span>
                <strong className="text-2xl font-black text-navy block mb-1">
                  {EVENT_META.dates}
                </strong>
                <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded bg-yellow text-navy">
                  100% {EVENT_META.mode}
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-ice/70 border border-sky/30 text-center">
                <span className="text-xs uppercase tracking-wider text-muted font-bold block mb-1">
                  Flagship Contests
                </span>
                <strong className="text-2xl font-black text-primary-blue block mb-1">
                  3 Competitions
                </strong>
                <span className="text-xs text-muted block">
                  Data Vista · Data Glimpse · Data Nexus
                </span>
              </div>

              <div className="p-6 rounded-2xl bg-ice/70 border border-sky/30 text-center">
                <span className="text-xs uppercase tracking-wider text-muted font-bold block mb-1">
                  Accreditation
                </span>
                <strong className="text-2xl font-black text-navy block mb-1">
                  NAAC A+ Grade
                </strong>
                <span className="text-xs text-muted block">
                  Pragati University Campus
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ========================================================
          3. ABOUT PATHUB, 4. ABOUT PRAGATI UNIVERSITY, 5. DEPARTMENT
          ======================================================== */}
      <section className="mb-20">
        <div className="text-center mb-10">
          <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 mb-2 shadow-xs">
            Ecosystem & Institutional Pillars
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight">
            Academic & Technology Foundation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 3. About PATHUB */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white border-2 border-sky/30 rounded-3xl p-8 shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue mb-5">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary-blue block mb-1">
                3. Presenting Partner
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-navy mb-3">
                PATHUB
              </h3>
              <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">
                Pragati Advanced Technology Hub
              </p>
              <p className="text-sm text-muted leading-relaxed font-normal">
                PATHUB serves as the technology acceleration and computing hub at Pragati University. It drives industry-aligned training, research-led coding challenges, AI sandbox initiatives, and technical hackathons that empower students to bridge academia with modern industry demands.
              </p>
            </div>
            <div className="pt-4 border-t border-sky/20 mt-6 text-xs text-primary-blue font-bold">
              Presenting Partner of EDATUM 2K27
            </div>
          </motion.div>

          {/* 4. About Pragati University */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white border-2 border-sky/30 rounded-3xl p-8 shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue mb-5">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary-blue block mb-1">
                4. Host Institution
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-navy mb-3">
                Pragati University
              </h3>
              <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">
                {EVENT_META.accreditation}
              </p>
              <p className="text-sm text-muted leading-relaxed font-normal mb-3">
                Located at {EVENT_META.address}, Pragati University is committed to fostering academic excellence, high-impact technical training, and state-of-the-art laboratory infrastructure for emerging computing domains.
              </p>
              <p className="text-xs text-muted/90 leading-relaxed font-medium">
                Accredited with an 'A+' grade by NAAC, the university emphasizes multidisciplinary engineering and scientific innovation.
              </p>
            </div>
            <div className="pt-4 border-t border-sky/20 mt-6 text-xs text-primary-blue font-bold">
              Surampalem, Kakinada District, A.P.
            </div>
          </motion.div>

          {/* 5. Department Information */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white border-2 border-sky/30 rounded-3xl p-8 shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue mb-5">
                <Cpu className="w-6 h-6" />
              </div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary-blue block mb-1">
                5. Organizing Department
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-navy mb-3">
                CSE (Data Science)
              </h3>
              <p className="text-xs font-bold text-muted uppercase tracking-wider mb-3">
                Department of CSE (Data Science)
              </p>
              <p className="text-sm text-muted leading-relaxed font-normal">
                The Department of CSE (Data Science) prepares future engineers and researchers in predictive modeling, deep learning, big data systems, and ethical AI. Through continuous technical symposiums, research labs, and coding contests, the department nurtures hands-on problem solvers.
              </p>
            </div>
            <div className="pt-4 border-t border-sky/20 mt-6 text-xs text-primary-blue font-bold">
              Organizing Host of STRIDES 2K27
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========================================================
          6. EVENT OBJECTIVES
          ======================================================== */}
      <section className="mb-20">
        <div className="text-center mb-12">
          <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 mb-2 shadow-xs">
            6. Core Learning Pillars
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight mb-3">
            Event Objectives & Focus Areas
          </h2>
          <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto font-normal">
            EDATUM 2K27 – STRIDES is structured around five essential pillars of contemporary Data Science and Artificial Intelligence education.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {objectives.map((obj, idx) => {
            const Icon = obj.icon;
            return (
              <motion.div
                key={obj.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`bg-white border-2 border-sky/30 rounded-3xl p-7 shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all duration-300 flex flex-col justify-between ${idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-ice border border-sky/40 flex items-center justify-center text-primary-blue mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-sky uppercase tracking-wider block mb-1">
                    {obj.subtitle}
                  </span>
                  <h3 className="text-xl font-black text-navy mb-2">
                    {obj.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed font-normal">
                    {obj.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-sky/20 mt-4 text-[11px] font-bold text-primary-blue uppercase tracking-wider">
                  Objective #{idx + 1}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          7. EVENT DETAILS & SUMMARY BANNER
          ======================================================== */}
      <section>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-r from-navy via-navy-light to-navy text-white rounded-3xl p-8 sm:p-12 shadow-card"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-xs uppercase font-extrabold tracking-widest text-yellow block mb-2">
                7. Official Schedule & Delivery
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3">
                Event Schedule & Platform Details
              </h2>
              <p className="text-sm sm:text-base text-sky-subtle leading-relaxed mb-6 font-light">
                Join participants from across colleges and universities nationwide. All contest submissions, dashboard demonstrations, video presentations, and project expo evaluations will be hosted live online.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-yellow shrink-0" />
                  <div>
                    <span className="text-[11px] text-sky-subtle uppercase tracking-wider font-semibold block">
                      Dates
                    </span>
                    <strong className="text-sm font-bold text-white">
                      January 8 and 9, 2027
                    </strong>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/10 border border-white/15 flex items-center gap-3">
                  <Monitor className="w-6 h-6 text-yellow shrink-0" />
                  <div>
                    <span className="text-[11px] text-sky-subtle uppercase tracking-wider font-semibold block">
                      Mode of Delivery
                    </span>
                    <strong className="text-sm font-bold text-white">
                      100% Online Mode
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center gap-4">
              <Button href="/events" variant="yellow" className="w-full sm:w-auto text-xs px-8 py-4 shadow-glow-yellow">
                Register for Contests
              </Button>
              <Button href="/members" variant="secondary" className="w-full sm:w-auto text-xs px-8 py-4 bg-white/10 text-white border-white/20 hover:bg-white/20">
                View Coordinators
              </Button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
