"use client";

import { motion } from "framer-motion";
import { EVENT_META } from "@/data/eventData";
import { COMMITTEE_DATA } from "@/data/membersData";
import { Calendar, Monitor, Award, Sparkles, CheckCircle2, QrCode } from "lucide-react";
import Button from "@/components/ui/Button";

export default function PosterBanner() {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-br from-ice/90 via-white to-ice/60 border-2 border-sky/30 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-card"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Official Poster Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm rounded-2xl overflow-hidden shadow-2xl border-2 border-primary-blue/30 transition-transform duration-300 hover:scale-[1.02]">
              <img
                src={EVENT_META.posterPath}
                alt="EDATUM 2K27 – STRIDES Official Poster"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-4">
                <span className="text-xs font-bold text-yellow uppercase tracking-wider bg-navy/90 px-3 py-1.5 rounded-full border border-yellow/40">
                  Official Event Poster
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Event Identity & Key Coordinators */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-yellow/20 border border-yellow/50 text-navy text-xs font-extrabold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-navy" />
              <span>Official Event Announcement</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy tracking-tight mb-2">
              {EVENT_META.title}
            </h2>

            <p className="text-sm sm:text-base font-bold text-primary-blue mb-4">
              {EVENT_META.motto}
            </p>

            <p className="text-sm sm:text-base text-muted mb-6 leading-relaxed">
              Presented by <strong className="text-navy">{EVENT_META.presentedBy}</strong> in collaboration with the{" "}
              <strong className="text-navy">{EVENT_META.partner}</strong>. Hosted by the{" "}
              <strong className="text-navy">{EVENT_META.department}</strong> at{" "}
              <strong className="text-navy">{EVENT_META.institution}</strong> ({EVENT_META.accreditation}).
            </p>

            {/* Event Coordinators Quick Card from Poster */}
            <div className="bg-white rounded-2xl p-5 border border-sky/30 shadow-xs mb-8">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-primary-blue mb-3">
                Official Organizing Leadership
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-muted block text-[11px] font-medium">Head of Department</span>
                  <strong className="text-navy font-bold text-sm">
                    {COMMITTEE_DATA.headOfDepartment.name}
                  </strong>
                  <span className="text-[10px] text-muted block">Associate Professor</span>
                </div>
                <div>
                  <span className="text-muted block text-[11px] font-medium">Faculty Coordinators</span>
                  <strong className="text-navy font-bold text-sm block">
                    {COMMITTEE_DATA.faculty[0].name}
                  </strong>
                  <strong className="text-navy font-bold text-sm block">
                    {COMMITTEE_DATA.faculty[1].name}
                  </strong>
                </div>
                <div>
                  <span className="text-muted block text-[11px] font-medium">Student Coordinators</span>
                  <strong className="text-navy font-bold text-sm block">
                    {COMMITTEE_DATA.students[0].name}
                  </strong>
                  <strong className="text-navy font-bold text-sm block">
                    {COMMITTEE_DATA.students[1].name}
                  </strong>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/events" variant="yellow" className="text-xs px-7 py-3.5 shadow-glow-yellow">
                Register for Contests
              </Button>
              <Button href="/assets/edatum-2k27-poster.jpg" variant="secondary" className="text-xs px-6 py-3.5" target="_blank">
                View Full Poster (HD)
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
