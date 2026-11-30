"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Award } from "lucide-react";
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
    <>
      {/* Top University & Accreditation Micro-Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-navy via-navy-light to-navy text-white text-[11px] py-1.5 px-4 shadow-sm border-b border-primary-blue/20">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium tracking-wide">
            <span className="font-extrabold text-yellow tracking-wider">{EVENT_META.institution}</span>
            <span className="opacity-40">|</span>
            <span className="hidden sm:inline text-sky-subtle font-semibold">{EVENT_META.department}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[10px] bg-yellow/20 text-yellow px-2 py-0.5 rounded-full font-bold border border-yellow/30">
              <Award className="w-3 h-3" />
              <span>{EVENT_META.accreditation}</span>
            </span>
            <span className="hidden md:inline text-white/80 text-[11px]">
              Presented by <strong className="text-white">PATHUB</strong> & <strong className="text-white">SDS</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Floating Glass Capsule Navbar */}
      <header className="fixed top-8 left-0 right-0 z-40 px-4 flex justify-center">
        <div className="w-full max-w-[1200px] bg-white/95 backdrop-blur-xl border border-sky/30 rounded-full px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 flex items-center justify-between shadow-soft transition-all duration-300">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xl md:text-2xl font-black tracking-tight text-navy hover:opacity-90 transition-opacity"
          >
            <span>{EVENT_META.name}</span>
            <span className="text-primary-blue">2K27</span>
            <span className="text-yellow text-2xl leading-none">.</span>
            <span className="hidden lg:inline-block ml-2 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-full bg-ice text-primary-blue border border-sky/30">
              {EVENT_META.theme}
            </span>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-semibold transition-colors duration-200 ${
                    active ? "text-primary-blue" : "text-muted hover:text-navy"
                  }`}
                >
                  {link.name}
                  {active && (
                    <motion.span
                      layoutId="navbar-active-dot"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary-blue shadow-[0_0_8px_#0879DB]"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Register Now Button linking to /register */}
          <div className="hidden md:flex items-center">
            <Link
              href="/register"
              className="text-xs font-extrabold uppercase tracking-wider px-6 py-2.5 rounded-full bg-yellow text-navy hover:bg-yellow-hover hover:shadow-glow-yellow transition-all duration-300 transform hover:-translate-y-0.5 border border-yellow/50 shadow-sm"
            >
              Register Now
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-navy p-1.5 rounded-lg hover:bg-ice transition-colors focus:outline-none"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6 text-primary-blue" /> : <Menu className="w-6 h-6" />}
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
              className="md:hidden absolute top-[110%] left-4 right-4 bg-white/95 backdrop-blur-2xl border border-sky/30 rounded-3xl p-6 shadow-2xl flex flex-col gap-3 text-center z-50"
            >
              <div className="pb-3 border-b border-ice-border">
                <span className="text-xs font-bold text-primary-blue uppercase tracking-wider block">
                  {EVENT_META.institution}
                </span>
                <span className="text-[11px] text-muted block">
                  {EVENT_META.department}
                </span>
              </div>

              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-2.5 text-sm font-bold rounded-xl transition-colors ${
                      active
                        ? "text-primary-blue bg-ice font-extrabold"
                        : "text-navy hover:bg-ice/50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <Link
                href="/register"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center text-xs font-extrabold uppercase tracking-wider py-3.5 rounded-full bg-yellow text-navy hover:bg-yellow-hover shadow-glow-yellow transition-all"
              >
                Register Now
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
