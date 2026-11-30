"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { COMMITTEE_DATA } from "@/data/membersData";
import { EVENT_META } from "@/data/eventData";
import {
  GraduationCap,
  Users,
  Award,
  ShieldCheck,
  UserCheck,
  Building2,
  Cpu,
  Globe,
  Sparkles,
} from "lucide-react";

export default function MembersPage() {
  const { headOfDepartment, facultyCoordinators, studentCoordinators, organizers } =
    COMMITTEE_DATA;

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 circuit-pattern">
      <SectionHeading
        tag="Organizing Committee"
        title="Event Leadership & Coordinators"
        subtitle={`The dedicated academic leadership, faculty mentors, and student coordinators steering ${EVENT_META.title} at ${EVENT_META.institution}.`}
      />

      {/* SECTION 1: HEAD OF THE DEPARTMENT */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6 border-l-4 border-navy pl-4">
          <UserCheck className="w-6 h-6 text-primary-blue" />
          <h2 className="text-xl sm:text-2xl font-black text-navy tracking-tight uppercase">
            HEAD OF THE DEPARTMENT
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl bg-white border-2 border-primary-blue/30 rounded-3xl p-8 sm:p-10 shadow-card hover:shadow-card-hover transition-all duration-300 relative overflow-hidden"
        >
          {/* Subtle Decorative Background Gradient */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-ice via-ice/30 to-transparent rounded-bl-full -z-0 pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-8">
            {/* Photograph / Avatar */}
            <div className="relative shrink-0">
              <div className="w-32 h-32 rounded-3xl p-1.5 bg-gradient-to-tr from-navy via-primary-blue to-yellow shadow-md overflow-hidden">
                <img
                  src={headOfDepartment.avatar}
                  alt={headOfDepartment.name}
                  className="w-full h-full rounded-2xl object-cover bg-white"
                />
              </div>
              <span className="absolute -bottom-2 -right-2 p-1.5 bg-yellow rounded-xl shadow-xs border border-yellow/60">
                <Sparkles className="w-4 h-4 text-navy" />
              </span>
            </div>

            {/* Profile Information */}
            <div className="text-center sm:text-left flex-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy text-white text-[11px] font-extrabold uppercase tracking-widest mb-3 shadow-xs">
                <Award className="w-3.5 h-3.5 text-yellow" />
                <span>Head of the Department</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-navy mb-1 tracking-tight">
                {headOfDepartment.name}
              </h3>

              <p className="text-base font-bold text-primary-blue mb-2">
                {headOfDepartment.designation}
              </p>

              <div className="space-y-1 text-xs text-muted pt-3 border-t border-sky/20">
                <p className="font-semibold text-navy/90">
                  {headOfDepartment.department}
                </p>
                <p className="text-muted">
                  {headOfDepartment.institution} (NAAC A+ Accredited)
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* SECTION 2: FACULTY COORDINATORS */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6 border-l-4 border-primary-blue pl-4">
          <GraduationCap className="w-6 h-6 text-primary-blue" />
          <h2 className="text-xl sm:text-2xl font-black text-navy tracking-tight uppercase">
            FACULTY COORDINATORS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {facultyCoordinators.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border-2 border-sky/30 rounded-3xl p-7 shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-6 group"
            >
              {/* Photograph / Avatar */}
              <div className="w-24 h-24 rounded-2xl p-1 bg-gradient-to-tr from-primary-blue to-sky group-hover:from-navy group-hover:to-primary-blue shrink-0 overflow-hidden shadow-sm transition-all">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full rounded-xl object-cover bg-white"
                />
              </div>

              {/* Details */}
              <div className="text-center sm:text-left flex-1">
                <span className="inline-block px-3 py-0.5 rounded-full bg-ice text-primary-blue text-[11px] font-extrabold uppercase tracking-wider mb-2 border border-sky/30">
                  {member.designation}
                </span>

                <h3 className="text-xl font-black text-navy mb-1 group-hover:text-primary-blue transition-colors">
                  {member.name}
                </h3>

                <p className="text-xs font-semibold text-primary-blue mb-1">
                  {member.designation}
                </p>

                <p className="text-xs text-muted">
                  {member.department}
                </p>
                <p className="text-[11px] text-muted/80 mt-0.5">
                  {member.institution}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SECTION 3: STUDENT COORDINATORS */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6 border-l-4 border-yellow pl-4">
          <Users className="w-6 h-6 text-primary-blue" />
          <h2 className="text-xl sm:text-2xl font-black text-navy tracking-tight uppercase">
            STUDENT COORDINATORS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl">
          {studentCoordinators.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border-2 border-sky/30 rounded-3xl p-7 shadow-card hover:shadow-card-hover hover:border-yellow transition-all duration-300 flex flex-col sm:flex-row items-center sm:items-start gap-6 group"
            >
              {/* Photograph / Avatar */}
              <div className="w-24 h-24 rounded-2xl p-1 bg-gradient-to-tr from-sky to-ice border-2 border-yellow/60 group-hover:border-yellow shrink-0 overflow-hidden shadow-sm transition-all">
                <img
                  src={student.avatar}
                  alt={student.name}
                  className="w-full h-full rounded-xl object-cover bg-white"
                />
              </div>

              {/* Details */}
              <div className="text-center sm:text-left flex-1">
                <span className="inline-block px-3 py-0.5 rounded-full bg-yellow/20 text-navy text-[11px] font-extrabold uppercase tracking-wider mb-2 border border-yellow/40">
                  {student.designation}
                </span>

                <h3 className="text-xl font-black text-navy mb-1 group-hover:text-primary-blue transition-colors">
                  {student.name}
                </h3>

                <p className="text-xs font-semibold text-primary-blue mb-1">
                  {student.designation}
                </p>

                <p className="text-xs text-muted">
                  {student.department}
                </p>
                <p className="text-[11px] text-muted/80 mt-0.5">
                  {student.institution}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SECTION 4: ORGANIZING ENTITIES & HOST INSTITUTION */}
      <div className="bg-gradient-to-r from-ice via-white to-ice rounded-3xl p-8 border-2 border-sky/30 shadow-card">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="w-5 h-5 text-primary-blue" />
          <h3 className="text-xs font-black uppercase tracking-wider text-navy">
            Host University & Presenting Partners
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {organizers.map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-2xl bg-white border border-sky/30 shadow-xs hover:border-primary-blue transition-all"
            >
              <h4 className="text-base font-black text-navy mb-1">
                {item.title}
              </h4>
              <p className="text-xs font-bold text-primary-blue mb-1">
                {item.subtitle}
              </p>
              <p className="text-xs text-muted leading-relaxed">
                {item.detail || item.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
