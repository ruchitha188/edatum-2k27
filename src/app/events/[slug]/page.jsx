import { notFound } from "next/navigation";
import Link from "next/link";
import { COMPETITIONS, EVENT_META } from "@/data/eventData";
import Button from "@/components/ui/Button";
import RegistrationSlotsBadge from "@/components/events/RegistrationSlotsBadge";
import {
  ArrowLeft,
  Calendar,
  Monitor,
  BarChart3,
  Video,
  Bot,
  CheckCircle2,
  Users,
  Sparkles,
  ArrowRight,
  Layers,
  Cpu,
  Phone,
  GraduationCap,
  MessageCircle,
  ExternalLink,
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
    title: `${event.title} (${event.category}) | ${EVENT_META.title}`,
    description: event.description,
  };
}

export default function EventDetailPage({ params }) {
  const event = COMPETITIONS.find((c) => c.slug === params.slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="max-w-[1050px] mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 circuit-pattern">
      {/* Back to Events Navigation */}
      <div className="mb-8">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-primary-blue transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Contests</span>
        </Link>
      </div>

      {/* Main Expanded Event Card */}
      <article className="bg-white rounded-3xl p-8 sm:p-12 relative overflow-hidden border-2 border-sky/30 shadow-card">
        {/* Header Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-black uppercase tracking-widest px-3.5 py-1 rounded-full bg-navy text-yellow border border-yellow/40">
              {`Event ${event.number}`}
            </span>
            <span className="text-xs font-extrabold uppercase tracking-wider text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/30">
              {event.category}
            </span>
          </div>

          <span className="text-xs font-bold text-muted flex items-center gap-1.5">
            <Monitor className="w-4 h-4 text-primary-blue" />
            <span>Mode: 100% {EVENT_META.mode}</span>
          </span>
        </div>

        {/* Event Name */}
        <h1 className="text-3xl sm:text-5xl font-black text-navy tracking-tight mb-2">
          {event.title}
        </h1>

        {/* Category Subtitle */}
        <span className="text-sm font-bold uppercase tracking-wider text-primary-blue block mb-6">
          Category: {event.category}
        </span>

        {/* Official Description */}
        <div className="p-6 rounded-2xl bg-ice/60 border border-sky/30 mb-6">
          <span className="text-xs font-extrabold uppercase tracking-wider text-primary-blue block mb-2">
            Official Competition Brief
          </span>
          <p className="text-base sm:text-lg text-navy leading-relaxed font-normal">
            {event.description}
          </p>
        </div>

        {/* Live Slot Availability & Limited Registration Banner */}
        <RegistrationSlotsBadge eventTitle={event.title} variant="card" className="mb-8" />

        {/* Dedicated Competition Poster Showcase (if available) */}
        {event.posterPath && (
          <div className="my-8 p-6 rounded-3xl bg-gradient-to-r from-ice via-white to-ice border-2 border-sky/30 shadow-card flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-64 shrink-0 rounded-2xl overflow-hidden shadow-lg border-2 border-primary-blue/30 group">
              <img
                src={event.posterPath}
                alt={`${event.title} Official Poster`}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
            <div>
              <span className="text-[11px] font-black uppercase tracking-wider text-primary-blue bg-white px-3 py-1 rounded-full border border-sky/30 inline-block mb-2 shadow-xs">
                Official Competition Poster
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-navy mb-2">
                {event.title} — Official Announcement
              </h3>
              <p className="text-sm text-muted leading-relaxed mb-4">
                Presented by PATHUB & SDS at Pragati University. Review official competition details, faculty co-ordinator mentorship, and student coordinators below.
              </p>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-navy bg-yellow/20 px-3 py-1.5 rounded-xl border border-yellow/40">
                <Sparkles className="w-4 h-4 text-navy" />
                <span>Registrations Open Online</span>
              </div>
            </div>
          </div>
        )}

        {/* Dedicated Event Coordinators (if available) */}
        {event.facultyCoordinator && (
          <div className="my-8 p-6 sm:p-8 rounded-3xl bg-white border-2 border-sky/30 shadow-card">
            <h3 className="text-base font-black text-navy uppercase tracking-wider mb-6 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-blue" />
              <span>Competition Organizing Team</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Faculty Coordinator */}
              <div className="p-5 rounded-2xl bg-ice/50 border border-sky/30">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-primary-blue bg-white px-2.5 py-0.5 rounded-full border border-sky/30 inline-block mb-2">
                  {event.facultyCoordinator.role}
                </span>
                <h4 className="text-lg font-black text-navy">
                  {event.facultyCoordinator.name}
                </h4>
                <p className="text-xs font-bold text-primary-blue">
                  {event.facultyCoordinator.designation}
                </p>
                <p className="text-xs text-muted mt-1">
                  {event.facultyCoordinator.department}, {event.facultyCoordinator.institution}
                </p>
              </div>

              {/* Student Coordinators */}
              <div className="p-5 rounded-2xl bg-ice/50 border border-sky/30">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-navy bg-yellow/30 px-2.5 py-0.5 rounded-full border border-yellow/50 inline-block mb-2">
                  Student Co-ordinators
                </span>
                <div className="space-y-2.5 mt-1">
                  {event.studentCoordinators.map((sc) => (
                    <div
                      key={sc.name}
                      className="flex items-center justify-between text-xs pb-1.5 border-b border-sky/20 last:border-b-0 last:pb-0"
                    >
                      <span className="font-bold text-navy">{sc.name}</span>
                      {sc.phone && (
                        <a
                          href={`tel:${sc.phone}`}
                          className="font-mono text-primary-blue font-bold hover:underline flex items-center gap-1"
                        >
                          <Phone className="w-3 h-3 text-primary-blue" />
                          <span>{sc.phone}</span>
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tools and Domain Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 pt-8 border-t border-sky/20">
          <div>
            <h3 className="text-base font-black text-navy uppercase tracking-wider mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary-blue" />
              <span>Key Focus & Outcomes</span>
            </h3>
            <ul className="space-y-3 text-sm text-navy/85">
              {event.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-blue mt-2 shrink-0" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-base font-black text-navy uppercase tracking-wider mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary-blue" />
              <span>Suggested Tools & Technologies</span>
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {event.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 rounded-xl bg-white border border-sky/40 text-xs font-bold text-navy shadow-xs"
                >
                  {tool}
                </span>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-ice/70 border border-sky/30 text-xs text-muted">
              <strong className="text-navy font-bold block mb-1">
                Event Schedule & Platform
              </strong>
              <span>
                {EVENT_META.dates} · Live Virtual Delivery by {EVENT_META.department}, {EVENT_META.institution}.
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons: Register Now (Preselected) & Return */}
        <div className="mt-10 pt-8 border-t border-sky/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <Button
              href={`/register?event=${event.slug}`}
              variant="yellow"
              className="text-xs px-8 py-4 shadow-glow-yellow"
            >
              <span>Register for {event.title}</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button href="/events" variant="secondary" className="text-xs px-7 py-4">
              View All Contests
            </Button>
            {event.whatsappGroup && (
              <Button
                href={event.whatsappGroup}
                variant="outline"
                className="text-xs px-6 py-4 bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-950"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                <span>Join WhatsApp Group</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            )}
          </div>

          <span className="text-xs text-muted font-medium">
            Multiple competition selection available on registration form
          </span>
        </div>
      </article>
    </div>
  );
}
