import SectionHeading from "@/components/ui/SectionHeading";
import EventCard from "@/components/events/EventCard";
import { COMPETITIONS, EVENT_META } from "@/data/eventData";
import { Globe, Monitor, Calendar, Award } from "lucide-react";

export const metadata = {
  title: `Events & Contests | ${EVENT_META.title}`,
  description: "Official competitions: Data Vista (Visualisation), Data Glimpse (Storytelling), Data Nexus (Project Expo with Agents).",
};

export default function EventsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-36 pb-24 circuit-pattern">
      <SectionHeading
        tag="Flagship Competitions"
        title="Contests & Challenges"
        subtitle="Explore the 3 national-level competitions designed to test your data visualisation, narrative storytelling, and autonomous AI engineering."
      />

      {/* Online Mode Notification Pill */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-ice border-2 border-sky/40 text-xs sm:text-sm text-navy shadow-sm">
          <Globe className="w-4 h-4 text-primary-blue animate-pulse" />
          <span>
            All Contests are Hosted <strong>100% Online</strong> on <strong>January 8 & 9, 2027</strong>
          </span>
          <span className="hidden sm:inline text-primary-blue font-bold">•</span>
          <span className="hidden sm:inline text-xs font-extrabold uppercase px-2 py-0.5 rounded bg-yellow text-navy">
            National Level
          </span>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {COMPETITIONS.map((event, idx) => (
          <EventCard key={event.id} event={event} index={idx} />
        ))}
      </div>

      {/* Evaluation & Platform Summary Banner */}
      <div className="bg-gradient-to-r from-navy via-navy-light to-navy rounded-3xl p-8 sm:p-10 text-white shadow-card flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-yellow block mb-1">
            General Contest Information
          </span>
          <h3 className="text-2xl font-black mb-2">
            Online Proctoring & Presentation Guidelines
          </h3>
          <p className="text-sm text-sky-subtle max-w-2xl font-light">
            Live evaluation links, schedule slots, and meeting room credentials will be shared with all registered participants prior to January 8, 2027.
          </p>
        </div>
        <a
          href="https://forms.gle/9WKoM3BN1yqsCsFe9"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-xs font-black uppercase tracking-wider px-6 py-3.5 rounded-full bg-yellow text-navy hover:bg-yellow-hover shadow-glow-yellow transition-all"
        >
          General Registration
        </a>
      </div>
    </div>
  );
}
