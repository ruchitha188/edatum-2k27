"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Calendar,
  Monitor,
  ArrowLeft,
  Send,
  Sparkles,
  BarChart3,
  Video,
  Bot,
  Building2,
  Phone,
  Mail,
  User,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { COMPETITIONS, EVENT_META } from "@/data/eventData";

const ICON_MAP = {
  BarChart3,
  Video,
  Bot,
};

function RegistrationForm() {
  const searchParams = useSearchParams();
  const preselectedParam = searchParams.get("event");

  const [selectedEvents, setSelectedEvents] = useState([]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    department: "CSE (Data Science)",
    yearOfStudy: "3rd Year",
    teamName: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Preselect event from query param on load
  useEffect(() => {
    if (preselectedParam) {
      const match = COMPETITIONS.find((c) => c.slug === preselectedParam || c.id === preselectedParam);
      if (match && !selectedEvents.includes(match.slug)) {
        setSelectedEvents([match.slug]);
      }
    } else if (selectedEvents.length === 0) {
      // Default select the first event if none specified
      setSelectedEvents([COMPETITIONS[0].slug]);
    }
  }, [preselectedParam]);

  const toggleEventSelection = (slug) => {
    if (selectedEvents.includes(slug)) {
      if (selectedEvents.length > 1) {
        setSelectedEvents(selectedEvents.filter((s) => s !== slug));
      }
    } else {
      setSelectedEvents([...selectedEvents, slug]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedEvents.length === 0) {
      alert("Please select at least one competition.");
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <div className="max-w-[900px] mx-auto">
      {/* Back to Events Navigation */}
      <div className="mb-6">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-primary-blue transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Events & Contests</span>
        </Link>
      </div>

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white border-2 border-sky/30 rounded-3xl p-8 sm:p-12 shadow-card"
          >
            <div className="mb-8 border-b border-sky/20 pb-6">
              <span className="text-xs uppercase font-extrabold tracking-widest text-primary-blue block mb-1">
                Online Registration Form
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-navy tracking-tight mb-2">
                Register for EDATUM 2K27
              </h1>
              <p className="text-sm text-muted">
                {EVENT_META.dates} · {EVENT_META.mode} · Hosted by {EVENT_META.department}, {EVENT_META.institution}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Event Selection Section */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-black text-navy uppercase tracking-wider">
                    Select Competitions <span className="text-red-500">*</span>
                  </label>
                  <span className="text-xs font-semibold text-primary-blue bg-ice px-2.5 py-0.5 rounded-full border border-sky/30">
                    Multiple selections allowed
                  </span>
                </div>
                <p className="text-xs text-muted mb-4 font-normal">
                  You can register for one or multiple competitions in a single submission.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {COMPETITIONS.map((comp) => {
                    const isSelected = selectedEvents.includes(comp.slug);
                    const Icon = ICON_MAP[comp.icon] || BarChart3;

                    return (
                      <div
                        key={comp.id}
                        onClick={() => toggleEventSelection(comp.slug)}
                        className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                          isSelected
                            ? "bg-ice border-primary-blue shadow-sm"
                            : "bg-white border-sky/30 hover:border-sky"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                              isSelected
                                ? "bg-primary-blue text-white"
                                : "bg-ice text-primary-blue"
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                              isSelected
                                ? "bg-primary-blue border-primary-blue text-white"
                                : "border-muted/40 bg-white"
                            }`}
                          >
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-muted block mb-0.5">
                            Event {comp.number}
                          </span>
                          <strong className="text-sm font-black text-navy block mb-0.5">
                            {comp.title}
                          </strong>
                          <span className="text-xs text-primary-blue font-semibold block leading-tight">
                            {comp.category}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Participant Details */}
              <div className="pt-6 border-t border-sky/20">
                <h3 className="text-sm font-black text-navy uppercase tracking-wider mb-4">
                  Participant / Team Lead Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-muted absolute left-3.5 top-3.5 pointer-events-none" />
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky/40 bg-white text-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-muted absolute left-3.5 top-3.5 pointer-events-none" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. rahul@example.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky/40 bg-white text-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                      WhatsApp / Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-muted absolute left-3.5 top-3.5 pointer-events-none" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. 9876543210"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky/40 bg-white text-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                      College / University Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-muted absolute left-3.5 top-3.5 pointer-events-none" />
                      <input
                        type="text"
                        name="college"
                        required
                        value={formData.college}
                        onChange={handleChange}
                        placeholder="e.g. Pragati University"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky/40 bg-white text-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-blue"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                      Department / Branch
                    </label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      placeholder="e.g. CSE (Data Science) / IT / AI"
                      className="w-full px-4 py-2.5 rounded-xl border border-sky/40 bg-white text-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-blue"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5">
                      Year of Study
                    </label>
                    <select
                      name="yearOfStudy"
                      value={formData.yearOfStudy}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-sky/40 bg-white text-navy text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-blue"
                    >
                      <option value="1st Year">1st Year (B.Tech / UG)</option>
                      <option value="2nd Year">2nd Year (B.Tech / UG)</option>
                      <option value="3rd Year">3rd Year (B.Tech / UG)</option>
                      <option value="4th Year">4th Year (B.Tech / UG)</option>
                      <option value="Postgraduate">Postgraduate (M.Tech / MCA / MS)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-6 border-t border-sky/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-muted">
                  Selected Competitions:{" "}
                  <strong className="text-navy">{selectedEvents.length}</strong> contest(s)
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  variant="yellow"
                  className="w-full sm:w-auto text-xs px-9 py-4 shadow-glow-yellow"
                >
                  {isSubmitting ? (
                    <span>Submitting...</span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <span>Complete Registration</span>
                      <Send className="w-4 h-4" />
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        ) : (
          /* Confirmation Success View */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border-2 border-primary-blue/30 rounded-3xl p-8 sm:p-12 shadow-card text-center"
          >
            <div className="w-16 h-16 rounded-full bg-ice text-primary-blue border-2 border-sky flex items-center justify-center mx-auto mb-5 shadow-xs">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-xs uppercase font-extrabold tracking-widest text-primary-blue block mb-1">
              Registration Successful
            </span>
            <h2 className="text-3xl font-black text-navy mb-3">
              You are Registered for EDATUM 2K27!
            </h2>
            <p className="text-sm text-muted max-w-md mx-auto mb-6">
              Thank you, <strong className="text-navy">{formData.fullName}</strong>. A confirmation has been registered for your selected competitions.
            </p>

            <div className="max-w-md mx-auto bg-ice/60 border border-sky/30 rounded-2xl p-5 text-left text-xs mb-8 space-y-2">
              <div>
                <span className="text-muted block text-[11px] font-semibold">Registered Competitions:</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {selectedEvents.map((slug) => {
                    const c = COMPETITIONS.find((x) => x.slug === slug);
                    return (
                      <span
                        key={slug}
                        className="px-2.5 py-1 rounded-md bg-white border border-sky/30 text-navy font-bold text-xs"
                      >
                        {c?.title} ({c?.category})
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="pt-2 border-t border-sky/20 flex justify-between">
                <span className="text-muted">Event Dates:</span>
                <strong className="text-navy">{EVENT_META.dates}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Delivery:</span>
                <strong className="text-navy">{EVENT_META.mode}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Institution:</span>
                <strong className="text-navy">{EVENT_META.institution}</strong>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <Button href="/events" variant="blue" className="text-xs px-7 py-3.5">
                Explore Contests Overview
              </Button>
              <Button href="/" variant="secondary" className="text-xs px-7 py-3.5">
                Return to Homepage
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-36 pb-24 circuit-pattern">
      <Suspense
        fallback={
          <div className="text-center py-24 text-sm font-bold text-muted">
            Loading Registration Form...
          </div>
        }
      >
        <RegistrationForm />
      </Suspense>
    </div>
  );
}
