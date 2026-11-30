"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { COMMITTEE_DATA } from "@/data/membersData";
import { EVENT_META } from "@/data/eventData";
import { Phone, GraduationCap, Users, Award, ShieldCheck, UserCheck } from "lucide-react";

export default function MembersPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-36 pb-24 circuit-pattern">
      <SectionHeading
        tag="Organizing Committee"
        title="Event Leadership & Coordinators"
        subtitle={`The dedicated academic leadership, faculty mentors, and student coordinators steering ${EVENT_META.title} at ${EVENT_META.institution}.`}
      />

      {/* Section 1: Head of the Department */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6 border-l-4 border-primary-blue pl-4">
          <UserCheck className="w-6 h-6 text-primary-blue" />
          <h3 className="text-2xl font-black text-navy tracking-tight">
            Head of the Department
          </h3>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl bg-white border-2 border-primary-blue/30 rounded-3xl p-8 shadow-card flex flex-col sm:flex-row items-center gap-6"
        >
          <div className="w-28 h-28 rounded-full p-1.5 border-4 border-yellow shadow-md shrink-0 overflow-hidden">
            <img
              src={COMMITTEE_DATA.headOfDepartment.avatar}
              alt={COMMITTEE_DATA.headOfDepartment.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="text-center sm:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-yellow/30 text-navy font-bold text-xs uppercase tracking-wider mb-2 border border-yellow/50">
              Department Leadership
            </span>
            <h4 className="text-2xl font-black text-navy mb-1">
              {COMMITTEE_DATA.headOfDepartment.name}
            </h4>
            <p className="text-sm font-semibold text-primary-blue mb-1">
              {COMMITTEE_DATA.headOfDepartment.designation}
            </p>
            <p className="text-xs text-muted">
              {COMMITTEE_DATA.headOfDepartment.department}, {COMMITTEE_DATA.headOfDepartment.institution}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Section 2: Faculty Coordinators */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6 border-l-4 border-primary-blue pl-4">
          <GraduationCap className="w-6 h-6 text-primary-blue" />
          <h3 className="text-2xl font-black text-navy tracking-tight">
            Faculty Coordinators
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8 max-w-3xl">
          {COMMITTEE_DATA.faculty.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border-2 border-sky/30 rounded-3xl p-7 text-center shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all flex flex-col items-center justify-between group"
            >
              <div className="w-full flex flex-col items-center">
                <div className="w-24 h-24 rounded-full p-1 border-3 border-sky group-hover:border-primary-blue mx-auto mb-4 transition-colors overflow-hidden shadow-xs">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-ice text-primary-blue text-[11px] font-extrabold uppercase tracking-wider mb-2 border border-sky/30">
                  {member.role}
                </span>
                <h4 className="text-xl font-black text-navy mb-1">
                  {member.name}
                </h4>
                <p className="text-xs text-muted font-medium">
                  {member.department}
                </p>
              </div>
              <p className="text-xs text-primary-blue/80 mt-4 font-semibold">
                {member.institution}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section 3: Student Coordinators */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-6 border-l-4 border-primary-blue pl-4">
          <Users className="w-6 h-6 text-primary-blue" />
          <h3 className="text-2xl font-black text-navy tracking-tight">
            Student Coordinators
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-8 max-w-3xl">
          {COMMITTEE_DATA.students.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border-2 border-sky/30 rounded-3xl p-7 text-center shadow-card hover:shadow-card-hover hover:border-primary-blue transition-all flex flex-col items-center justify-between group"
            >
              <div className="w-full flex flex-col items-center">
                <div className="w-24 h-24 rounded-full p-1 border-3 border-yellow/60 group-hover:border-yellow mx-auto mb-4 transition-colors overflow-hidden shadow-xs">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-yellow/20 text-navy text-[11px] font-extrabold uppercase tracking-wider mb-2 border border-yellow/40">
                  {student.role}
                </span>
                <h4 className="text-xl font-black text-navy mb-1">
                  {student.name}
                </h4>
                <span className="text-xs text-muted block font-medium">
                  {student.department}
                </span>
              </div>
              <span className="text-xs text-primary-blue font-bold mt-4">
                Pragati University
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section 4: Organizing Chapters & Presenters */}
      <div className="bg-gradient-to-r from-ice via-white to-ice rounded-3xl p-8 border-2 border-sky/30 shadow-card">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-primary-blue mb-4">
          Institutional & Technical Chapters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMITTEE_DATA.advisory.map((item) => (
            <div key={item.organization} className="p-4 rounded-2xl bg-white border border-sky/30 shadow-xs">
              <strong className="text-sm font-black text-navy block mb-1">
                {item.organization}
              </strong>
              <p className="text-xs text-muted font-normal leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
