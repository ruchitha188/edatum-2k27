"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EVENT_META } from "@/data/eventData";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Events", href: "/events" },
  { name: "Gallery", href: "/gallery" },
  { name: "Members", href: "/members" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-5 left-0 right-0 z-50 px-4 flex justify-center">
      <div className="w-full max-w-[1200px] bg-[#0b0c10]/75 backdrop-blur-xl border border-white/10 rounded-full px-6 md:px-8 py-3.5 flex items-center justify-between shadow-glass transition-all duration-300">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-1 text-xl md:text-2xl font-extrabold tracking-tight text-white hover:opacity-90 transition-opacity"
        >
          <span>{EVENT_META.name}</span>
          <span className="text-accent">.</span>
          <span className="ml-2 text-[10px] md:text-xs font-semibold px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
            {EVENT_META.edition}
          </span>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  active ? "text-white" : "text-muted hover:text-white"
                }`}
              >
                {link.name}
                {active && (
                  <motion.span
                    layoutId="navbar-active-dot"
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_#66fcf1]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="/events"
            className="text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full bg-white text-black hover:bg-white hover:shadow-[0_0_20px_#66fcf1] transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Register
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="w-6 h-6 text-accent" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-[110%] left-4 right-4 bg-[#0f1014]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-4 text-center z-50"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`py-2 text-base font-medium rounded-lg transition-colors ${
                    active
                      ? "text-accent bg-accent/10 font-semibold"
                      : "text-muted hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/events"
              onClick={() => setIsOpen(false)}
              className="mt-2 text-center text-sm font-bold uppercase tracking-wider py-3 rounded-full bg-accent text-black hover:bg-accent-hover transition-colors"
            >
              Register Now
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
