import SectionHeading from "@/components/ui/SectionHeading";
import EventCard from "@/components/events/EventCard";
import Button from "@/components/ui/Button";
import { COMPETITIONS, EVENT_META } from "@/data/eventData";
import { Globe, Calendar, Monitor, Sparkles, ArrowRight } from "lucide-react";

export const metadata = {
  title: `Events & Contests | ${EVENT_META.title}`,
  description:
    "Official competitions: DATA VISTA (Data Visualisation), DATA GLIMPSE (Data Storytelling Video), and DATA NEXUS (Project Expo with Agents).",
};

export default function EventsPage() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 circuit-pattern">
      {/* Top Tag & Main Page Heading */}
      <div className="text-center mb-6">
        <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 shadow-xs">
          Flagship National Competitions
        </span>
      </div>

      <SectionHeading
        title="Events & Contests"
        subtitle="Explore our three official flagship competitions designed to test your analytical mastery, creative storytelling, and innovative project development."
      />

      {/* Online Schedule & Registration Callout Banner */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex flex-wrap items-center justify-center gap-3 px-6 py-3 rounded-full bg-ice border-2 border-sky/40 text-xs sm:text-sm text-navy shadow-sm">
          <div className="flex items-center gap-1.5 text-primary-blue font-bold">
            <Calendar className="w-4 h-4" />
            <span>{EVENT_META.dates}</span>
          </div>
          <span className="text-sky/60">•</span>
          <div className="flex items-center gap-1.5 font-bold">
            <Monitor className="w-4 h-4 text-primary-blue" />
            <span className="px-2.5 py-0.5 rounded bg-yellow text-navy uppercase tracking-wider text-xs font-black">
              100% {EVENT_META.mode}
            </span>
          </div>
          <span className="text-sky/60">•</span>
          <span className="text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-300 font-extrabold text-xs">
            Limited: 100 Slots / Event
          </span>
          <span className="text-sky/60">•</span>
          <span className="text-muted font-medium">
            Pragati University (NAAC A+) · CSE (Data Science)
          </span>
        </div>
      </div>

      {/* Exactly Three Premium Event Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {COMPETITIONS.map((event, idx) => (
          <EventCard key={event.id} event={event} index={idx} />
        ))}
      </div>

      {/* Unified Registration Banner */}
      <div className="bg-gradient-to-r from-navy via-navy-light to-navy rounded-3xl p-8 sm:p-12 text-white shadow-card flex flex-col md:flex-row items-center justify-between gap-8 border-2 border-sky/30">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-yellow block mb-2">
            Participate in EDATUM 2K27
          </span>
          <h3 className="text-2xl sm:text-3xl font-black mb-2">
            Ready to Showcase Your Talent?
          </h3>
          <p className="text-sm text-sky-subtle max-w-xl font-light leading-relaxed">
            Students can select and register for one or multiple competitions simultaneously before the 100-registration limit per event fills up.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Button href="/register" variant="yellow" className="text-xs px-8 py-4 shadow-glow-yellow">
            <span>Register for Competitions</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
