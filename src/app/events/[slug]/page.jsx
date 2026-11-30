import { notFound } from "next/navigation";
import Link from "next/link";
import { COMPETITIONS, EVENT_META } from "@/data/eventData";
import Button from "@/components/ui/Button";
import {
  ArrowLeft,
  Calendar,
  Monitor,
  Award,
  CheckCircle2,
  Users,
  ExternalLink,
  Sparkles,
} from "lucide-react";

export function generateStaticParams() {
  return COMPETITIONS.map((c) => ({
    slug: c.slug,
  }));
}

export function generateMetadata({ params }) {
  const event = COMPETITIONS.find((c) => c.slug === params.slug);
  if (!event) return {};
  return {
    title: `${event.title} | ${EVENT_META.title}`,
    description: event.shortDescription,
  };
}

export default function EventDetailPage({ params }) {
  const event = COMPETITIONS.find((c) => c.slug === params.slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="max-w-[1000px] mx-auto px-6 pt-32 pb-24">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Events</span>
        </Link>
      </div>

      {/* Main Glass Article */}
      <article className="glass-panel rounded-3xl p-8 sm:p-12 relative overflow-hidden border border-white/10 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-accent px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
            {event.format}
          </span>
          <span className="text-xs font-semibold text-muted flex items-center gap-1.5">
            <Monitor className="w-4 h-4 text-accent" />
            <span>Mode: {event.mode}</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3">
          {event.title}
        </h1>

        <p className="text-base sm:text-lg text-muted mb-8 leading-relaxed font-light">
          {event.shortDescription}
        </p>

        {/* 2-Column Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 pt-8 border-t border-white/10">
          {/* Left Column: Guidelines & Rules */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>Guidelines & Structure</span>
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              {event.guidelines.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            {/* Rewards */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-accent" />
                <span>Rewards & Prizes</span>
              </h4>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-1">
                <p className="text-sm text-white font-semibold">
                  Winner: <span className="text-accent">{event.prizes.winner}</span>
                </p>
                <p className="text-sm text-muted">
                  Runner-up: <span className="text-white">{event.prizes.runnerUp}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Platform & Coordinators */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Monitor className="w-5 h-5 text-accent" />
              <span>Venue & Mode</span>
            </h3>
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 mb-8">
              <span className="text-xs font-bold text-accent uppercase tracking-wider block mb-1">
                Online Session
              </span>
              <p className="text-sm text-white font-medium">
                Live Proctoring & Presentation Platform
              </p>
              <p className="text-xs text-muted mt-1">
                {EVENT_META.department}, {EVENT_META.institution}
              </p>
            </div>

            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" />
              <span>Coordinators</span>
            </h3>
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
              <div>
                <span className="text-xs uppercase tracking-wider text-muted font-semibold block">
                  Faculty Lead
                </span>
                <span className="text-sm font-medium text-white">
                  {event.coordinators.faculty}
                </span>
              </div>
              <div className="pt-2 border-t border-white/5">
                <span className="text-xs uppercase tracking-wider text-muted font-semibold block mb-1">
                  Student Team
                </span>
                <p className="text-xs text-muted">
                  Dedicated student leads are assigned to assist all registered participants.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center sm:justify-start gap-4">
          <Button
            href={event.registrationLink}
            variant="primary"
            className="flex items-center gap-2"
            target="_blank"
          >
            <span>Register Now</span>
            <ExternalLink className="w-4 h-4" />
          </Button>
          <Button href="/events" variant="secondary">
            View All Contests
          </Button>
        </div>
      </article>
    </div>
  );
}
