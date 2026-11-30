import Link from "next/link";
import { Phone, MapPin, Instagram, Globe, Sparkles, Award, ShieldCheck, Mail } from "lucide-react";
import { EVENT_META } from "@/data/eventData";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-navy to-navy-dark text-white border-t-4 border-primary-blue mt-24 pt-16 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Organization & University */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="text-2xl font-black text-white tracking-tight">
                {EVENT_META.name}
              </span>
              <span className="text-sky text-2xl font-black">2K27</span>
              <span className="text-yellow text-2xl font-black">.</span>
            </div>
            <div className="inline-block px-2.5 py-1 rounded-md bg-yellow/20 text-yellow text-xs font-bold border border-yellow/30 mb-4">
              {EVENT_META.theme} · {EVENT_META.motto}
            </div>
            <p className="text-xs text-sky-subtle leading-relaxed mb-4">
              <strong>{EVENT_META.institution}</strong> ({EVENT_META.accreditation})
              <br />
              {EVENT_META.address}
            </p>
            <p className="text-xs text-white/70">
              {EVENT_META.department}
            </p>
          </div>

          {/* Column 2: Flagship Contests */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-yellow mb-4">
              Flagship Contests
            </h3>
            <ul className="space-y-2.5 text-xs">
              {[
                { name: "Data Vista (Visualisation)", href: "/events/data-vista" },
                { name: "Data Glimpse (Storytelling Video)", href: "/events/data-glimpse" },
                { name: "Data Nexus (Project Expo with Agents)", href: "/events/data-nexus" },
                { name: "All Guidelines & Evaluation", href: "/events" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-sky transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-sky" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links & Partners */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-yellow mb-4">
              Partners & Chapters
            </h3>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky shrink-0" />
                <span>PATHUB (Pragati Advanced Technology Hub)</span>
              </li>
              <li className="flex items-center gap-2">
                <Award className="w-4 h-4 text-sky shrink-0" />
                <span>Society for Data Science (SDS)</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-sky shrink-0" />
                <span>Mode: 100% {EVENT_META.mode}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-yellow mb-4">
              Contact & Social
            </h3>
            <div className="space-y-3 text-xs text-white/80">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-yellow shrink-0" />
                <a href={`tel:${EVENT_META.contact.phone}`} className="hover:text-yellow transition-colors">
                  {EVENT_META.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-yellow shrink-0" />
                <a href={`mailto:${EVENT_META.contact.email}`} className="hover:text-yellow transition-colors">
                  {EVENT_META.contact.email}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={EVENT_META.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-sky/30 hover:border-yellow hover:text-yellow text-xs text-white transition-all"
                >
                  <Instagram className="w-4 h-4 text-yellow" />
                  <span>Instagram Official</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Coordinators Credit */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-sky-subtle gap-4">
          <p>
            &copy; {EVENT_META.year} {EVENT_META.title} | {EVENT_META.institution}. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-[11px] text-white/70">
            <span>HOD: Mr. M. V. Rajesh</span>
            <span>·</span>
            <span>Faculty Leads: Mr. B. Janu Naik & Mr. K. Srikanth</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
