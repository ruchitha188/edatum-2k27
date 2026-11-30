"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, GraduationCap, UserCheck, Users, ShieldCheck } from "lucide-react";
import { COMMITTEE_DATA } from "@/data/membersData";
import { EVENT_META } from "@/data/eventData";

export default function CoordinatorsSection() {
  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 mb-3 shadow-xs">
          Organizing Leadership
        </span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy tracking-tight mb-3">
          Event Coordinators
        </h2>
        <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto font-normal">
          The academic leadership, faculty mentors, and student coordinators leading {EVENT_META.title}.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
        {/* Head of the Department Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-4 bg-white border-2 border-primary-blue/30 rounded-3xl p-7 shadow-card flex flex-col justify-between text-center sm:text-left h-full"
        >
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
              <UserCheck className="w-5 h-5 text-primary-blue" />
              <span className="text-xs uppercase font-extrabold tracking-wider text-primary-blue">
                Head of Department
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-full p-1 border-3 border-yellow shadow-sm overflow-hidden shrink-0">
                <img
                  src={COMMITTEE_DATA.headOfDepartment.avatar}
                  alt={COMMITTEE_DATA.headOfDepartment.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-black text-navy leading-snug">
                  {COMMITTEE_DATA.headOfDepartment.name}
                </h3>
                <p className="text-xs font-bold text-primary-blue mt-0.5">
                  Associate Professor
                </p>
                <span className="text-[11px] text-muted block mt-0.5">
                  Dept of CSE (Data Science)
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-sky/20 text-xs text-muted font-medium">
            Pragati University (NAAC A+)
          </div>
        </motion.div>

        {/* Faculty Coordinators (2 cards) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <GraduationCap className="w-5 h-5 text-primary-blue" />
            <h4 className="text-sm uppercase font-extrabold tracking-wider text-navy">
              Faculty Coordinators
            </h4>
          </div>

          {COMMITTEE_DATA.faculty.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border-2 border-sky/30 rounded-2xl p-5 shadow-xs hover:border-primary-blue transition-all flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-full p-0.5 border-2 border-sky shrink-0 overflow-hidden">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-base font-black text-navy">
                  {member.name}
                </h4>
                <span className="text-xs font-semibold text-primary-blue block">
                  Faculty Coordinator
                </span>
                <span className="text-[11px] text-muted block">
                  CSE (Data Science) · Pragati University
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Student Coordinators (2 cards) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-5 h-5 text-primary-blue" />
            <h4 className="text-sm uppercase font-extrabold tracking-wider text-navy">
              Student Coordinators
            </h4>
          </div>

          {COMMITTEE_DATA.students.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border-2 border-sky/30 rounded-2xl p-5 shadow-xs hover:border-primary-blue transition-all flex items-center gap-4"
            >
              <div className="w-14 h-14 rounded-full p-0.5 border-2 border-yellow shrink-0 overflow-hidden">
                <img
                  src={student.avatar}
                  alt={student.name}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-base font-black text-navy">
                  {student.name}
                </h4>
                <span className="text-xs font-semibold text-navy/90 block">
                  Student Coordinator
                </span>
                <span className="text-[11px] text-muted block">
                  EDATUM 2K27 – STRIDES Committee
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="text-center">
        <Link
          href="/members"
          className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-primary-blue transition-colors px-6 py-2.5 rounded-full bg-ice border border-sky/40 hover:bg-sky/20"
        >
          <span>View Full Committee & Chapters</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
