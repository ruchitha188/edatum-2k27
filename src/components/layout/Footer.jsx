import Link from "next/link";
import { Phone, MapPin, Instagram, Globe, Sparkles } from "lucide-react";
import { EVENT_META } from "@/data/eventData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24 pt-16 pb-8 bg-gradient-to-t from-black/80 to-transparent">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Organization & Contact */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-extrabold text-white tracking-tight">
                {EVENT_META.name}
              </span>
              <span className="text-accent text-xl">.</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
                {EVENT_META.edition}
              </span>
            </div>
            <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">
              Presented by {EVENT_META.presentedBy}
            </p>
            <p className="text-sm text-muted mb-4">
              {EVENT_META.department}
              <br />
              {EVENT_META.institution}
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-muted">
                <MapPin className="w-4 h-4 text-accent shrink-0" />
                <span>Mode: {EVENT_META.mode} (Live Platform)</span>
              </li>
              <li className="flex items-center gap-2 text-muted">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a
                  href={`tel:${EVENT_META.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-accent transition-colors"
                >
                  {EVENT_META.contact.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: "Events & Contests", href: "/events" },
                { name: "About STRIDES", href: "/about" },
                { name: "Highlights & Gallery", href: "/gallery" },
                { name: "Coordinators & Committee", href: "/members" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-muted hover:text-accent transition-all duration-200 hover:pl-1 inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Connect With Us
            </h3>
            <p className="text-sm text-muted mb-4">
              Stay updated with announcements, timeline reminders, and leaderboard reveals.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={EVENT_META.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-accent hover:text-accent text-sm text-muted transition-all"
              >
                <Instagram className="w-4 h-4 text-accent" />
                <span>Instagram Profile</span>
              </a>
              <div className="flex items-center gap-2 text-xs text-muted/70 px-1">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>Event Dates: {EVENT_META.dates}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 text-center text-xs text-muted/60">
          <p>
            &copy; {EVENT_META.year} {EVENT_META.title} | {EVENT_META.institution} — All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
