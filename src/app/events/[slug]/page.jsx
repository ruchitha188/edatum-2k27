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
    title: `${event.title} (${event.subtitle}) | ${EVENT_META.title}`,
    description: event.shortDescription,
  };
}

export default function EventDetailPage({ params }) {
  const event = COMPETITIONS.find((c) => c.slug === params.slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="max-w-[1050px] mx-auto px-6 pt-36 pb-24 circuit-pattern">
      {/* Back Link */}
      <div className="mb-8">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-primary-blue transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Contests</span>
        </Link>
      </div>

      {/* Main Event Article */}
      <article className="bg-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border-2 border-sky/30 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-navy px-3.5 py-1 rounded-full bg-yellow/30 border border-yellow/50">
            {event.format}
          </span>
          <span className="text-xs font-bold text-muted flex items-center gap-1.5">
            <Monitor className="w-4 h-4 text-primary-blue" />
            <span>Mode: 100% {event.mode}</span>
          </span>
        </div>

        <span className="text-xs font-extrabold uppercase tracking-wider text-primary-blue block mb-1">
          {event.title.toUpperCase()}
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-navy tracking-tight mb-3">
          {event.subtitle}
        </h1>

        <p className="text-base sm:text-lg text-muted mb-8 leading-relaxed font-normal">
          {event.shortDescription}
        </p>

        {/* 2-Column Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 pt-8 border-t border-sky/20">
          {/* Left Column: Guidelines & Rules */}
          <div>
            <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary-blue" />
              <span>Contest Rules & Submission Format</span>
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              {event.guidelines.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-blue mt-2 shrink-0" />
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ul>

            {/* Rewards */}
            <div className="mt-8 pt-6 border-t border-sky/20">
              <h4 className="text-sm font-bold uppercase tracking-wider text-navy mb-3 flex items-center gap-2">
                <Award className="w-4 h-4 text-primary-blue" />
                <span>Rewards & Recognition</span>
              </h4>
              <div className="p-4 rounded-2xl bg-ice/70 border border-sky/30 space-y-1.5">
                <p className="text-sm text-navy font-bold">
                  Winner: <span className="text-primary-blue">{event.prizes.winner}</span>
                </p>
                <p className="text-sm text-muted font-medium">
                  Runner-up: <span className="text-navy">{event.prizes.runnerUp}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Platform & Coordinators */}
          <div>
            <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
              <Monitor className="w-5 h-5 text-primary-blue" />
              <span>Session Mode & Schedule</span>
            </h3>
            <div className="p-5 rounded-2xl bg-ice/70 border border-sky/30 mb-8">
              <span className="text-xs font-bold text-primary-blue uppercase tracking-wider block mb-1">
                Virtual Live Evaluation
              </span>
              <p className="text-sm text-navy font-bold">
                Online Video / Demo Presentation Platform
              </p>
              <p className="text-xs text-muted mt-1">
                {EVENT_META.department}, {EVENT_META.institution}
              </p>
              <span className="inline-block mt-2 text-[11px] font-semibold text-primary-blue bg-white px-2.5 py-0.5 rounded border border-sky/30">
                Event Schedule: {EVENT_META.dates}
              </span>
            </div>

            <h3 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-blue" />
              <span>Event Coordinators</span>
            </h3>
            <div className="p-5 rounded-2xl bg-ice/70 border border-sky/30 space-y-3">
              <div>
                <span className="text-xs uppercase tracking-wider text-muted font-semibold block">
                  Faculty In-Charge
                </span>
                <span className="text-sm font-bold text-navy">
                  {event.coordinators.faculty}
                </span>
              </div>
              <div className="pt-2 border-t border-sky/20">
                <span className="text-xs uppercase tracking-wider text-muted font-semibold block mb-1">
                  Student Leads
                </span>
                <p className="text-xs text-navy font-semibold">
                  G. Krishna Kowshik & P. Ramya Sri
                </p>
                <p className="text-[11px] text-muted mt-0.5">
                  CSE (Data Science) Student Committee
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 pt-8 border-t border-sky/20 flex flex-wrap items-center justify-center sm:justify-start gap-4">
          <Button
            href={event.registrationLink}
            variant="yellow"
            className="flex items-center gap-2 shadow-glow-yellow"
            target="_blank"
          >
            <span>Register for this Contest</span>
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
