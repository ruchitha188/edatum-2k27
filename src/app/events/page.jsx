import SectionHeading from "@/components/ui/SectionHeading";
import EventCard from "@/components/events/EventCard";
import { COMPETITIONS, EVENT_META } from "@/data/eventData";
import { Globe, Sparkles } from "lucide-react";

export const metadata = {
  title: `Events & Contests | ${EVENT_META.title}`,
  description: "Browse flagship competitions in AI, prompt engineering, no-code ML, quizzes, and project expos.",
};

export default function EventsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-24">
      <SectionHeading
        tag="Competitions"
        title="Flagship Events & Contests"
        subtitle="Explore our 5 flagship competitions designed to test your skills in AI, Data Science, and Innovation."
      />

      {/* Online Mode Notification Pill */}
      <div className="mb-12 flex justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-xs sm:text-sm text-accent">
          <Globe className="w-4 h-4 text-accent animate-pulse" />
          <span>All Competitions are Hosted <strong>100% Online</strong> on January 8 & 9, 2027</span>
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COMPETITIONS.map((event, idx) => (
          <EventCard key={event.id} event={event} index={idx} />
        ))}
      </div>
    </div>
  );
}
