"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { COMMITTEE_DATA } from "@/data/membersData";
import { EVENT_META } from "@/data/eventData";
import { Phone, GraduationCap, Users } from "lucide-react";

export default function MembersPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-24">
      <SectionHeading
        tag="Organizing Team"
        title="Event Coordinators & Committee"
        subtitle={`The dedicated faculty and student coordinators steering ${EVENT_META.title} at ${EVENT_META.institution}.`}
      />

      {/* Section 1: Faculty Coordinators */}
      <div className="mb-20">
        <div className="flex items-center gap-3 mb-8 border-l-4 border-accent pl-4">
          <GraduationCap className="w-6 h-6 text-accent" />
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Faculty Coordinators
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {COMMITTEE_DATA.faculty.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel rounded-3xl p-6 text-center hover:-translate-y-2 transition-all flex flex-col items-center justify-between group"
            >
              <div>
                <div className="w-24 h-24 rounded-full p-1 border-2 border-accent/30 group-hover:border-accent mx-auto mb-4 transition-colors overflow-hidden">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <h4 className="text-base font-bold text-white mb-1">
                  {member.name}
                </h4>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-accent/10 text-accent text-[11px] font-semibold uppercase tracking-wider mb-2">
                  {member.role}
                </span>
              </div>
              <p className="text-xs text-muted/80 mt-2 font-light">
                {member.department}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section 2: Student Coordinators */}
      <div>
        <div className="flex items-center gap-3 mb-8 border-l-4 border-accent pl-4">
          <Users className="w-6 h-6 text-accent" />
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Student Coordinators
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {COMMITTEE_DATA.students.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="glass-panel rounded-3xl p-6 text-center hover:-translate-y-2 transition-all flex flex-col items-center justify-between group"
            >
              <div className="w-full flex flex-col items-center">
                <div className="w-20 h-20 rounded-full p-1 border-2 border-accent/20 group-hover:border-accent mx-auto mb-4 transition-colors overflow-hidden">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <h4 className="text-base font-bold text-white mb-1">
                  {student.name}
                </h4>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 text-accent text-[11px] font-semibold uppercase tracking-wider mb-2">
                  {student.role}
                </span>
                <span className="text-xs text-muted block mb-3 font-medium">
                  {student.event}
                </span>
              </div>

              {student.phone ? (
                <a
                  href={`tel:${student.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 text-xs text-accent hover:text-white px-3 py-1.5 rounded-full bg-accent/5 border border-accent/20 hover:bg-accent/15 transition-all mt-2"
                >
                  <Phone className="w-3 h-3" />
                  <span>{student.phone}</span>
                </a>
              ) : (
                <span className="text-[11px] text-muted/60 italic mt-2">
                  Pragati University
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
