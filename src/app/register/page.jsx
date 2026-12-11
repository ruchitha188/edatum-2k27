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
  Users,
  AlertCircle,
  Check,
  Plus,
  Trash2,
  Printer,
  ChevronDown,
  Info,
  ShieldCheck,
  RefreshCw,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { getSlotStatus } from "@/components/events/RegistrationSlotsBadge";
import { COMPETITIONS, EVENT_META } from "@/data/eventData";

const ICON_MAP = {
  BarChart3,
  Video,
  Bot,
};

// Indian States and Union Territories
const INDIAN_STATES = [
  "Andhra Pradesh",
  "Telangana",
  "Karnataka",
  "Tamil Nadu",
  "Kerala",
  "Maharashtra",
  "Odisha",
  "West Bengal",
  "Madhya Pradesh",
  "Gujarat",
  "Rajasthan",
  "Uttar Pradesh",
  "Bihar",
  "Delhi (NCT)",
  "Punjab",
  "Haryana",
  "Assam",
  "Chhattisgarh",
  "Jharkhand",
  "Uttarakhand",
  "Himachal Pradesh",
  "Goa",
  "Puducherry",
  "Jammu & Kashmir",
  "Chandigarh",
  "Other / Union Territory",
];

const YEARS_OF_STUDY = [
  "1st Year (UG)",
  "2nd Year (UG)",
  "3rd Year (UG)",
  "4th Year (UG)",
  "Post Graduate (PG / M.Tech / MCA)",
  "Research Scholar / PhD",
];

const SECTIONS = ["A", "B", "C", "D", "E", "F"];

const DEPARTMENTS = [
  "CSE (Data Science)",
  "Computer Science & Engineering (CSE)",
  "Artificial Intelligence & Data Science (AI&DS)",
  "Information Technology (IT)",
  "Artificial Intelligence & Machine Learning (AI&ML)",
  "Electronics & Communication Engineering (ECE)",
  "Electrical & Electronics Engineering (EEE)",
  "Mechanical Engineering",
  "Civil Engineering",
  "MCA / BCA / Data Analytics",
  "Other Department",
];

// Configurable Team Constraints (can be adjusted as official rules expand)
const CONFIG = {
  MIN_TEAM_MEMBERS: 1, // Number of additional members (total team = leader + 1 = 2)
  MAX_TEAM_MEMBERS: 4, // Max additional members (total team = leader + 4 = 5)
};

function RegistrationFormContent() {
  const searchParams = useSearchParams();
  const preselectedParam = searchParams.get("event");

  // Registration Type: "Individual" | "Team"
  const [registrationType, setRegistrationType] = useState("Individual");

  // Selected Competitions (multi-select)
  const [selectedEvents, setSelectedEvents] = useState([]);

  // Primary Participant / Team Leader details
  const [formData, setFormData] = useState({
    fullName: "",
    rollNumber: "",
    email: "",
    phone: "",
    college: "",
    department: "CSE (Data Science)",
    customDepartment: "",
    yearOfStudy: "3rd Year (UG)",
    section: "A",
    state: "Andhra Pradesh",
    teamName: "",
  });

  // Additional Team Members (when registrationType === "Team")
  const [teamMembers, setTeamMembers] = useState([
    {
      name: "",
      rollNumber: "",
      email: "",
      phone: "",
      college: "",
      department: "CSE (Data Science)",
      section: "A",
    },
  ]);

  // Form State
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  // Live Registration Counts per Competition (cap: 100 per event)
  const [eventCounts, setEventCounts] = useState(null);
  const [maxPerEvent, setMaxPerEvent] = useState(100);
  const [countsLoading, setCountsLoading] = useState(true);
  const [countsAvailable, setCountsAvailable] = useState(false);

  const fetchEventCounts = async () => {
    setCountsLoading(true);
    try {
      const res = await fetch("/api/register", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.maxPerEvent) setMaxPerEvent(data.maxPerEvent);
        if (data.countsAvailable && data.eventCounts) {
          setEventCounts(data.eventCounts);
          setCountsAvailable(true);
          // Automatically remove any competition that just reached capacity
          setSelectedEvents((prev) => {
            const limit = data.maxPerEvent || 100;
            return prev.filter((title) => (data.eventCounts[title] || 0) < limit);
          });
        } else {
          setCountsAvailable(false);
        }
      }
    } catch {
      setCountsAvailable(false);
    } finally {
      setCountsLoading(false);
    }
  };

  useEffect(() => {
    fetchEventCounts();
  }, []);

  // Preselect event only when explicitly passed via ?event= query param
  useEffect(() => {
    if (preselectedParam) {
      const match = COMPETITIONS.find(
        (c) => c.slug === preselectedParam || c.id === preselectedParam
      );
      if (match && !selectedEvents.includes(match.title)) {
        const count = eventCounts ? (eventCounts[match.title] || 0) : 0;
        if (count < maxPerEvent) {
          setSelectedEvents([match.title]);
        }
      }
    }
  }, [preselectedParam]);

  // Event Selection Toggle (allow checking and unchecking any open competition)
  const toggleEventSelection = (title) => {
    const count = countsAvailable && eventCounts ? (eventCounts[title] || 0) : 0;
    if (count >= maxPerEvent) {
      return;
    }

    if (selectedEvents.includes(title)) {
      setSelectedEvents(selectedEvents.filter((t) => t !== title));
    } else {
      setSelectedEvents([...selectedEvents, title]);
    }
    if (fieldErrors.selectedEvents) {
      setFieldErrors((prev) => ({ ...prev, selectedEvents: null }));
    }
  };

  // Primary Form Change Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Team Member Change Handler
  const handleMemberChange = (index, field, value) => {
    const updated = [...teamMembers];
    updated[index][field] = value;
    setTeamMembers(updated);

    const errorKey = `member_${index}_${field}`;
    if (fieldErrors[errorKey]) {
      setFieldErrors((prev) => ({ ...prev, [errorKey]: null }));
    }
  };

  // Add Team Member
  const addTeamMember = () => {
    if (teamMembers.length < CONFIG.MAX_TEAM_MEMBERS) {
      setTeamMembers([
        ...teamMembers,
        {
          name: "",
          rollNumber: "",
          email: "",
          phone: "",
          college: formData.college || "",
          department: formData.department || "CSE (Data Science)",
          section: "A",
        },
      ]);
    }
  };

  // Remove Team Member
  const removeTeamMember = (index) => {
    if (teamMembers.length > CONFIG.MIN_TEAM_MEMBERS) {
      const updated = teamMembers.filter((_, i) => i !== index);
      setTeamMembers(updated);
    }
  };

  // Auto-fill member college & department from leader
  const copyLeaderDetailsToMember = (index) => {
    const updated = [...teamMembers];
    updated[index].college = formData.college;
    updated[index].department =
      formData.department === "Other Department"
        ? formData.customDepartment || "Other Department"
        : formData.department;
    setTeamMembers(updated);
  };

  // Client-Side Form Validation
  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Competitions check
    if (!selectedEvents || selectedEvents.length === 0) {
      errors.selectedEvents = "Please select at least one competition.";
    }

    // Full Name
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required.";
    }

    // Roll Number
    if (!formData.rollNumber.trim()) {
      errors.rollNumber = "Roll number is required.";
    }

    // Email
    if (!formData.email.trim()) {
      errors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    // Phone
    const cleanPhone = formData.phone.replace(/[^0-9]/g, "");
    if (!formData.phone.trim()) {
      errors.phone = "Mobile number is required.";
    } else if (cleanPhone.length < 10) {
      errors.phone = "Enter a valid 10-digit mobile number.";
    }

    // College
    if (!formData.college.trim()) {
      errors.college = "College / University name is required.";
    }

    // Custom Department if chosen
    if (
      formData.department === "Other Department" &&
      !formData.customDepartment.trim()
    ) {
      errors.customDepartment = "Please specify your department.";
    }

    // Team Registration Validations
    if (registrationType === "Team") {
      if (!formData.teamName.trim()) {
        errors.teamName = "Team name is required for team registration.";
      }

      teamMembers.forEach((member, idx) => {
        if (!member.name.trim()) {
          errors[`member_${idx}_name`] = `Member ${idx + 1} name is required.`;
        }
        if (!member.rollNumber.trim()) {
          errors[`member_${idx}_rollNumber`] = `Member ${idx + 1} roll number is required.`;
        }
        if (!member.email.trim()) {
          errors[`member_${idx}_email`] = `Member ${idx + 1} email is required.`;
        } else if (!emailRegex.test(member.email.trim())) {
          errors[`member_${idx}_email`] = `Enter a valid email for Member ${idx + 1}.`;
        }
        const mPhone = member.phone.replace(/[^0-9]/g, "");
        if (!member.phone.trim()) {
          errors[`member_${idx}_phone`] = `Member ${idx + 1} mobile number is required.`;
        } else if (mPhone.length < 10) {
          errors[`member_${idx}_phone`] = `Enter a valid 10-digit mobile for Member ${idx + 1}.`;
        }
        if (!member.college.trim()) {
          errors[`member_${idx}_college`] = `Member ${idx + 1} college is required.`;
        }
      });
    }

    setFieldErrors(errors);
    return errors;
  };

  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);

      const errors = validateForm();
      const errorKeys = Object.keys(errors);
      if (errorKeys.length > 0) {
        // Scroll to the first error
        const firstErrorKey = Object.keys(fieldErrors)[0];
        const errorElement = document.getElementById(firstErrorKey);
        const errorElement = document.getElementById(errorKeys[0]);
        if (errorElement) {
          errorElement.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      setIsSubmitting(true);

      const finalDepartment =
        formData.department === "Other Department"
          ? formData.customDepartment.trim()
          : formData.department;

      const payload = {
        fullName: formData.fullName.trim(),
        rollNumber: formData.rollNumber.trim().toUpperCase(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        college: formData.college.trim(),
        department: finalDepartment,
        yearOfStudy: formData.yearOfStudy,
        section: formData.section,
        state: formData.state,
        registrationType,
        teamName: registrationType === "Team" ? formData.teamName.trim() : "N/A",
        teamMembers:
          registrationType === "Team"
            ? teamMembers.map((m) => ({
              name: m.name.trim(),
              rollNumber: m.rollNumber.trim().toUpperCase(),
              email: m.email.trim().toLowerCase(),
              phone: m.phone.trim(),
              college: m.college.trim() || formData.college.trim(),
              department: m.department.trim() || finalDepartment,
              section: m.section || "A",
            }))
            : [],
        selectedEvents,
      };

      try {
        const response = await fetch("/api/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
          if (data.eventCounts) {
            setEventCounts(data.eventCounts);
            setCountsAvailable(true);
            setSelectedEvents((prev) =>
              prev.filter((title) => (data.eventCounts[title] || 0) < (data.maxPerEvent || maxPerEvent))
            );
          }
          // Strict adherence to critical rule:
          // Do not show successful registration unless data has actually been saved to Google Sheets
          setSubmitError({
            message:
              data.error ||
              "Unable to record registration. Please check your submission details.",
            code: data.code || "REGISTRATION_FAILED",
          });
          setIsSubmitting(false);
          return;
        }

        // Success verified from Google Sheets backend
        if (data.eventCounts) {
          setEventCounts(data.eventCounts);
          setCountsAvailable(true);
        }
        setSubmissionResult(data);
        setIsSubmitted(true);
        setIsSubmitting(false);
      } catch (err) {
        setSubmitError({
          message:
            "Network connection failed while contacting the server. Please check your internet connection and try again.",
          code: "NETWORK_ERROR",
        });
        setIsSubmitting(false);
      }
    };

    // Reset form to register another
    const handleReset = () => {
      setIsSubmitted(false);
      setSubmissionResult(null);
      setSubmitError(null);
      setSelectedEvents([]);
      fetchEventCounts();
      setFormData({
        fullName: "",
        rollNumber: "",
        email: "",
        phone: "",
        college: "",
        department: "CSE (Data Science)",
        customDepartment: "",
        yearOfStudy: "3rd Year (UG)",
        section: "A",
        state: "Andhra Pradesh",
        teamName: "",
      });
      setTeamMembers([
        {
          name: "",
          rollNumber: "",
          email: "",
          phone: "",
          college: "",
          department: "CSE (Data Science)",
          section: "A",
        },
      ]);
    };

    const allEventsFull =
      countsAvailable &&
      eventCounts &&
      COMPETITIONS.every((c) => (eventCounts[c.title] ?? 0) >= maxPerEvent);

    return (
      <div className="max-w-[960px] mx-auto">
        {/* Back to Events Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted hover:text-primary-blue transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Events & Contests</span>
          </Link>
          <span className="text-xs font-bold text-navy-light flex items-center gap-1.5 bg-ice px-3 py-1 rounded-full border border-sky/30">
            <Calendar className="w-3.5 h-3.5 text-primary-blue" />
            {EVENT_META.dates}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white border-2 border-sky/30 rounded-3xl p-6 sm:p-12 shadow-card"
            >
              {/* Header */}
              <div className="mb-8 border-b border-sky/20 pb-6">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-primary-blue bg-ice px-3 py-1 rounded-full border border-sky/30">
                    Official Registration Portal
                  </span>
                  <span className="text-xs font-bold text-navy bg-yellow/20 text-yellow-900 px-3 py-1 rounded-full border border-yellow/40 flex items-center gap-1">
                    <Monitor className="w-3 h-3 text-yellow-700" />
                    Online Mode
                  </span>
                  <span className="text-xs font-extrabold text-amber-900 bg-amber-50 px-3 py-1 rounded-full border border-amber-300">
                    Limited: Only {maxPerEvent} Slots Per Event · First-Come, First-Served
                  </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-black text-navy tracking-tight mb-2">
                  Register for EDATUM 2K27 – STRIDES
                </h1>
                <p className="text-sm text-muted">
                  Hosted by {EVENT_META.department}, {EVENT_META.institution} (NAAC A+ Accredited) in association with SDS. Complete the verified form below to confirm your registration.
                </p>
              </div>

              {/* Error Banner (if submission failed or backend error) */}
              {submitError && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 p-5 rounded-2xl bg-red-50 border-2 border-red-200 text-red-900"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-bold text-red-900 mb-1">
                        Registration Not Saved to Google Sheets
                      </p>
                      <p className="text-red-700 leading-relaxed">
                        {submitError.message}
                      </p>
                      {submitError.code === "GOOGLE_SHEETS_NOT_CONFIGURED" && (
                        <div className="mt-3 p-3 bg-white/80 rounded-xl border border-red-200 text-xs text-red-800 space-y-1">
                          <p className="font-semibold text-navy">
                            Administrator Action Required:
                          </p>
                          <p>
                            1. Deploy Google Apps Script from{" "}
                            <code className="bg-red-100 px-1.5 py-0.5 rounded font-mono text-red-900">
                              google-apps-script/Code.gs
                            </code>
                          </p>
                          <p>
                            2. Set{" "}
                            <code className="bg-red-100 px-1.5 py-0.5 rounded font-mono text-red-900">
                              GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/.../exec
                            </code>{" "}
                            in your <code className="font-mono">.env.local</code> file.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-10" noValidate>
                {/* STEP 1: REGISTRATION TYPE */}
                <div>
                  <label className="block text-sm font-black text-navy uppercase tracking-wider mb-2">
                    1. Choose Registration Type <span className="text-red-500">*</span>
                  </label>
                  <p className="text-xs text-muted mb-4 font-normal">
                    Select whether you are participating individually or representing a team.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div
                      onClick={() => setRegistrationType("Individual")}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-4 ${registrationType === "Individual"
                        ? "bg-ice border-primary-blue shadow-sm"
                        : "bg-white border-sky/20 hover:border-sky/40"
                        }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${registrationType === "Individual"
                          ? "bg-primary-blue text-white"
                          : "bg-ice text-primary-blue"
                          }`}
                      >
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-navy text-base">
                            Individual Registration
                          </span>
                          {registrationType === "Individual" && (
                            <CheckCircle2 className="w-4 h-4 text-primary-blue" />
                          )}
                        </div>
                        <p className="text-xs text-muted leading-relaxed">
                          Register as a solo participant across any of the 3 competitions.
                        </p>
                      </div>
                    </div>

                    <div
                      onClick={() => setRegistrationType("Team")}
                      className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex items-start gap-4 ${registrationType === "Team"
                        ? "bg-ice border-primary-blue shadow-sm"
                        : "bg-white border-sky/20 hover:border-sky/40"
                        }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${registrationType === "Team"
                          ? "bg-primary-blue text-white"
                          : "bg-ice text-primary-blue"
                          }`}
                      >
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-navy text-base">
                            Team Registration
                          </span>
                          {registrationType === "Team" && (
                            <CheckCircle2 className="w-4 h-4 text-primary-blue" />
                          )}
                        </div>
                        <p className="text-xs text-muted leading-relaxed">
                          Register a team with a designated Team Leader and team members.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* STEP 2: COMPETITION SELECTION (MULTI-SELECT) */}
                <div>
                  <div id="selectedEvents">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <label className="block text-sm font-black text-navy uppercase tracking-wider">
                        2. Select Competitions <span className="text-red-500">*</span>
                      </label>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-navy bg-yellow/25 px-2.5 py-0.5 rounded-full border border-yellow/50">
                          Max {maxPerEvent} per event
                        </span>
                        <span className="text-xs font-semibold text-primary-blue bg-ice px-2.5 py-0.5 rounded-full border border-sky/30">
                          Multi-select allowed
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted mb-4 font-normal">
                      Select one, two, or all three official EDATUM 2K27 competitions in this single registration. Each event is capped at {maxPerEvent} registrations.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {COMPETITIONS.map((comp) => {
                        const rawCount =
                          countsAvailable && eventCounts
                            ? (eventCounts[comp.title] ?? 0)
                            : null;
                        const {
                          count,
                          remaining,
                          fillPercent,
                          isFull,
                          isCritical,
                          isFillingFast,
                        } = getSlotStatus(rawCount, maxPerEvent);
                        const isSelected = !isFull && selectedEvents.includes(comp.title);
                        const Icon = ICON_MAP[comp.icon] || BarChart3;

                        return (
                          <div
                            key={comp.id}
                            onClick={() => !isFull && toggleEventSelection(comp.title)}
                            aria-disabled={isFull}
                            className={`p-5 rounded-2xl border-2 transition-all duration-200 flex flex-col justify-between ${isFull
                              ? "bg-slate-50 border-red-200 opacity-75 cursor-not-allowed"
                              : isSelected
                                ? "bg-ice border-primary-blue shadow-sm ring-2 ring-primary-blue/20 cursor-pointer"
                                : "bg-white border-sky/20 hover:border-sky/40 cursor-pointer"
                              }`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-3">
                                <div
                                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${isFull
                                    ? "bg-red-100 text-red-600"
                                    : isSelected
                                      ? "bg-primary-blue text-white"
                                      : "bg-ice text-primary-blue"
                                    }`}
                                >
                                  <Icon className="w-5 h-5" />
                                </div>
                                {isFull ? (
                                  <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-black uppercase border border-red-200">
                                    Full
                                  </span>
                                ) : (
                                  <div
                                    className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${isSelected
                                      ? "bg-primary-blue border-primary-blue text-white"
                                      : "border-sky/40 bg-white"
                                      }`}
                                  >
                                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                                  </div>
                                )}
                              </div>
                              <span className="text-[11px] font-black uppercase tracking-wider text-primary-blue block mb-1">
                                {comp.category}
                              </span>
                              <h4 className="font-extrabold text-navy text-lg leading-tight mb-3">
                                {comp.title}
                              </h4>

                              {/* Per-Event Registration Count & Capacity Bar */}
                              <div className="p-2.5 rounded-xl bg-white/90 border border-sky/25 mb-2">
                                {countsLoading ? (
                                  <div className="flex items-center justify-between text-[11px] text-muted">
                                    <span>Checking registrations...</span>
                                    <span className="font-bold text-navy">/ {maxPerEvent}</span>
                                  </div>
                                ) : count !== null ? (
                                  <>
                                    <div className="flex items-center justify-between text-[11px] mb-1.5">
                                      <span className="font-extrabold text-navy">
                                        {count} / {maxPerEvent} Registered
                                      </span>
                                      <span
                                        className={`font-bold ${isFull
                                          ? "text-red-600"
                                          : isCritical
                                            ? "text-red-600"
                                            : isFillingFast
                                              ? "text-amber-600"
                                              : "text-primary-blue"
                                          }`}
                                      >
                                        {isFull
                                          ? "Slots Full"
                                          : isCritical
                                            ? `Hurry! ${remaining} left`
                                            : `${remaining} left`}
                                      </span>
                                    </div>
                                    <div className="w-full h-1.5 bg-ice rounded-full overflow-hidden">
                                      <div
                                        className={`h-full rounded-full transition-all duration-500 ${isFull
                                          ? "bg-red-500"
                                          : isCritical
                                            ? "bg-red-500"
                                            : isFillingFast
                                              ? "bg-amber-500"
                                              : "bg-primary-blue"
                                          }`}
                                        style={{ width: `${fillPercent}%` }}
                                      />
                                    </div>
                                  </>
                                ) : (
                                  <div className="flex items-center justify-between text-[11px] text-muted">
                                    <span>Capacity Limit</span>
                                    <span className="font-bold text-navy">
                                      Max {maxPerEvent}
                                    </span>
                                  </div>
                                )}
                              </div>
                            </div>

                            <span
                              className={`text-[11px] font-semibold mt-2 ${isFull
                                ? "text-red-600 font-bold"
                                : isSelected
                                  ? "text-primary-blue font-bold"
                                  : "text-muted"
                                }`}
                            >
                              {isFull
                                ? "Registration Closed (100/100)"
                                : isSelected
                                  ? "Selected ✓"
                                  : "Click to select"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    {fieldErrors.selectedEvents && (
                      <p className="text-xs text-red-600 mt-2 font-medium">
                        {fieldErrors.selectedEvents}
                      </p>
                    )}
                  </div>

                  {/* STEP 3: PRIMARY REGISTRANT / TEAM LEADER DETAILS */}
                  <div className="pt-4 border-t border-sky/20">
                    <div className="mb-4">
                      <span className="text-xs font-black uppercase tracking-wider text-primary-blue block mb-1">
                        {registrationType === "Team"
                          ? "3. Team Leader Details"
                          : "3. Participant Details"}
                      </span>
                      <h3 className="text-xl font-black text-navy">
                        {registrationType === "Team"
                          ? "Team Leader & Contact Information"
                          : "Primary Contact Details"}
                      </h3>
                      <p className="text-xs text-muted">
                        {registrationType === "Team"
                          ? "The Team Leader serves as the primary liaison for contest links, scheduling, and notifications."
                          : "All contest credentials and event updates will be sent to these details."}
                      </p>
                    </div>

                    {/* Team Name Input (Conditional for Team) */}
                    {registrationType === "Team" && (
                      <div className="mb-6 p-5 rounded-2xl bg-ice/60 border border-sky/30">
                        <label
                          htmlFor="teamName"
                          className="block text-xs font-black text-navy uppercase tracking-wider mb-1.5"
                        >
                          Team Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="teamName"
                          name="teamName"
                          value={formData.teamName}
                          onChange={handleChange}
                          placeholder="e.g. Neural Pioneers / Data Wizards"
                          className={`w-full px-4 py-3 rounded-xl border bg-white text-navy font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all ${fieldErrors.teamName ? "border-red-500" : "border-sky/30"
                            }`}
                        />
                        {fieldErrors.teamName && (
                          <p className="text-xs text-red-600 mt-1 font-medium">
                            {fieldErrors.teamName}
                          </p>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          {registrationType === "Team"
                            ? "Team Leader Full Name"
                            : "Full Name"}{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 absolute left-3.5 top-3.5 text-muted/60" />
                          <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="e.g. Rahul Sharma"
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all ${fieldErrors.fullName ? "border-red-500" : "border-sky/30"
                              }`}
                          />
                        </div>
                        {fieldErrors.fullName && (
                          <p className="text-xs text-red-600 mt-1 font-medium">
                            {fieldErrors.fullName}
                          </p>
                        )}
                      </div>

                      {/* Roll Number */}
                      <div>
                        <label
                          htmlFor="rollNumber"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          Roll Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="rollNumber"
                          name="rollNumber"
                          value={formData.rollNumber}
                          onChange={handleChange}
                          placeholder="e.g. 23A31A4401"
                          className={`w-full px-4 py-2.5 rounded-xl border bg-white text-navy text-sm uppercase focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all ${fieldErrors.rollNumber ? "border-red-500" : "border-sky/30"
                            }`}
                        />
                        {fieldErrors.rollNumber && (
                          <p className="text-xs text-red-600 mt-1 font-medium">
                            {fieldErrors.rollNumber}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-muted/60" />
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="e.g. rahul@example.com"
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all ${fieldErrors.email ? "border-red-500" : "border-sky/30"
                              }`}
                          />
                        </div>
                        {fieldErrors.email && (
                          <p className="text-xs text-red-600 mt-1 font-medium">
                            {fieldErrors.email}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-muted/60" />
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="e.g. 9876543210 (10 digits)"
                            maxLength={15}
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all ${fieldErrors.phone ? "border-red-500" : "border-sky/30"
                              }`}
                          />
                        </div>
                        {fieldErrors.phone && (
                          <p className="text-xs text-red-600 mt-1 font-medium">
                            {fieldErrors.phone}
                          </p>
                        )}
                      </div>

                      {/* College / University */}
                      <div>
                        <label
                          htmlFor="college"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          College / University Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Building2 className="w-4 h-4 absolute left-3.5 top-3.5 text-muted/60" />
                          <input
                            type="text"
                            id="college"
                            name="college"
                            value={formData.college}
                            onChange={handleChange}
                            placeholder="e.g. Pragati University"
                            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all ${fieldErrors.college ? "border-red-500" : "border-sky/30"
                              }`}
                          />
                        </div>
                        {fieldErrors.college && (
                          <p className="text-xs text-red-600 mt-1 font-medium">
                            {fieldErrors.college}
                          </p>
                        )}
                      </div>

                      {/* Department */}
                      <div>
                        <label
                          htmlFor="department"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          Department <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="department"
                          name="department"
                          value={formData.department}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-sky/30 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                        >
                          {DEPARTMENTS.map((dept) => (
                            <option key={dept} value={dept}>
                              {dept}
                            </option>
                          ))}
                        </select>

                        {formData.department === "Other Department" && (
                          <div className="mt-2">
                            <input
                              type="text"
                              name="customDepartment"
                              value={formData.customDepartment}
                              onChange={handleChange}
                              placeholder="Type your department name..."
                              className={`w-full px-4 py-2 rounded-xl border bg-white text-navy text-xs focus:outline-none focus:ring-2 focus:ring-primary-blue ${fieldErrors.customDepartment
                                ? "border-red-500"
                                : "border-sky/30"
                                }`}
                            />
                            {fieldErrors.customDepartment && (
                              <p className="text-xs text-red-600 mt-1 font-medium">
                                {fieldErrors.customDepartment}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Year of Study */}
                      <div>
                        <label
                          htmlFor="yearOfStudy"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          Year of Study <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="yearOfStudy"
                          name="yearOfStudy"
                          value={formData.yearOfStudy}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-sky/30 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                        >
                          {YEARS_OF_STUDY.map((year) => (
                            <option key={year} value={year}>
                              {year}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Section (A to F) */}
                      <div>
                        <label
                          htmlFor="section"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          Section <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="section"
                          name="section"
                          value={formData.section}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-sky/30 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                        >
                          {SECTIONS.map((sec) => (
                            <option key={sec} value={sec}>
                              Section {sec}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* State */}
                      <div>
                        <label
                          htmlFor="state"
                          className="block text-xs font-bold text-navy uppercase tracking-wider mb-1.5"
                        >
                          State / Union Territory <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="state"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-sky/30 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary-blue transition-all"
                        >
                          {INDIAN_STATES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* STEP 4: TEAM MEMBERS SECTION (CONDITIONAL) */}
                  {registrationType === "Team" && (
                    <div className="pt-6 border-t border-sky/20">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div>
                          <span className="text-xs font-black uppercase tracking-wider text-primary-blue block mb-1">
                            4. Additional Team Members
                          </span>
                          <h3 className="text-xl font-black text-navy">
                            Team Member Information
                          </h3>
                          <p className="text-xs text-muted">
                            Total team size: 1 Leader + {teamMembers.length} Member
                            {teamMembers.length > 1 ? "s" : ""} = {1 + teamMembers.length} Members.
                          </p>
                        </div>

                        {teamMembers.length < CONFIG.MAX_TEAM_MEMBERS && (
                          <button
                            type="button"
                            onClick={addTeamMember}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-ice hover:bg-sky/20 text-primary-blue font-bold text-xs border border-sky/30 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Member</span>
                          </button>
                        )}
                      </div>

                      <div className="space-y-6">
                        {teamMembers.map((member, idx) => (
                          <div
                            key={idx}
                            className="p-5 sm:p-6 rounded-2xl border-2 border-sky/20 bg-ice/30 relative"
                          >
                            <div className="flex items-center justify-between mb-4 pb-3 border-b border-sky/20">
                              <div className="flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-primary-blue text-white font-extrabold text-xs flex items-center justify-center">
                                  {idx + 1}
                                </span>
                                <h4 className="font-bold text-navy text-sm">
                                  Team Member #{idx + 1}
                                </h4>
                              </div>

                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => copyLeaderDetailsToMember(idx)}
                                  className="text-[11px] font-semibold text-primary-blue hover:text-navy px-2 py-1 rounded bg-white border border-sky/30 transition-colors"
                                >
                                  Same College & Dept as Leader
                                </button>

                                {teamMembers.length > CONFIG.MIN_TEAM_MEMBERS && (
                                  <button
                                    type="button"
                                    onClick={() => removeTeamMember(idx)}
                                    className="text-muted/70 hover:text-red-500 p-1 transition-colors"
                                    title="Remove Member"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {/* Member Name */}
                              <div>
                                <label className="block text-[11px] font-bold text-navy uppercase tracking-wider mb-1">
                                  Member Full Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="text"
                                  value={member.name}
                                  onChange={(e) =>
                                    handleMemberChange(idx, "name", e.target.value)
                                  }
                                  placeholder="e.g. Priya Varma"
                                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-navy text-xs focus:outline-none focus:ring-2 focus:ring-primary-blue ${fieldErrors[`member_${idx}_name`]
                                    ? "border-red-500"
                                    : "border-sky/30"
                                    }`}
                                />
                                {fieldErrors[`member_${idx}_name`] && (
                                  <p className="text-[11px] text-red-600 mt-1">
                                    {fieldErrors[`member_${idx}_name`]}
                                  </p>
                                )}
                              </div>

                              {/* Member Roll Number */}
                              <div>
                                <label className="block text-[11px] font-bold text-navy uppercase tracking-wider mb-1">
                                  Member Roll Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="text"
                                  value={member.rollNumber}
                                  onChange={(e) =>
                                    handleMemberChange(idx, "rollNumber", e.target.value)
                                  }
                                  placeholder="e.g. 23A31A4402"
                                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-navy text-xs uppercase focus:outline-none focus:ring-2 focus:ring-primary-blue ${fieldErrors[`member_${idx}_rollNumber`]
                                    ? "border-red-500"
                                    : "border-sky/30"
                                    }`}
                                />
                                {fieldErrors[`member_${idx}_rollNumber`] && (
                                  <p className="text-[11px] text-red-600 mt-1">
                                    {fieldErrors[`member_${idx}_rollNumber`]}
                                  </p>
                                )}
                              </div>

                              {/* Member Email */}
                              <div>
                                <label className="block text-[11px] font-bold text-navy uppercase tracking-wider mb-1">
                                  Member Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="email"
                                  value={member.email}
                                  onChange={(e) =>
                                    handleMemberChange(idx, "email", e.target.value)
                                  }
                                  placeholder="e.g. priya@example.com"
                                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-navy text-xs focus:outline-none focus:ring-2 focus:ring-primary-blue ${fieldErrors[`member_${idx}_email`]
                                    ? "border-red-500"
                                    : "border-sky/30"
                                    }`}
                                />
                                {fieldErrors[`member_${idx}_email`] && (
                                  <p className="text-[11px] text-red-600 mt-1">
                                    {fieldErrors[`member_${idx}_email`]}
                                  </p>
                                )}
                              </div>

                              {/* Member Phone */}
                              <div>
                                <label className="block text-[11px] font-bold text-navy uppercase tracking-wider mb-1">
                                  Member Mobile Number <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="tel"
                                  value={member.phone}
                                  onChange={(e) =>
                                    handleMemberChange(idx, "phone", e.target.value)
                                  }
                                  placeholder="e.g. 9876543210 (10 digits)"
                                  maxLength={15}
                                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-navy text-xs focus:outline-none focus:ring-2 focus:ring-primary-blue ${fieldErrors[`member_${idx}_phone`]
                                    ? "border-red-500"
                                    : "border-sky/30"
                                    }`}
                                />
                                {fieldErrors[`member_${idx}_phone`] && (
                                  <p className="text-[11px] text-red-600 mt-1">
                                    {fieldErrors[`member_${idx}_phone`]}
                                  </p>
                                )}
                              </div>

                              {/* Member College */}
                              <div>
                                <label className="block text-[11px] font-bold text-navy uppercase tracking-wider mb-1">
                                  Member College / University <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="text"
                                  value={member.college}
                                  onChange={(e) =>
                                    handleMemberChange(idx, "college", e.target.value)
                                  }
                                  placeholder="e.g. Pragati University"
                                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-navy text-xs focus:outline-none focus:ring-2 focus:ring-primary-blue ${fieldErrors[`member_${idx}_college`]
                                    ? "border-red-500"
                                    : "border-sky/30"
                                    }`}
                                />
                                {fieldErrors[`member_${idx}_college`] && (
                                  <p className="text-[11px] text-red-600 mt-1">
                                    {fieldErrors[`member_${idx}_college`]}
                                  </p>
                                )}
                              </div>

                              {/* Member Department */}
                              <div>
                                <label className="block text-[11px] font-bold text-navy uppercase tracking-wider mb-1">
                                  Member Department
                                </label>
                                <input
                                  type="text"
                                  value={member.department}
                                  onChange={(e) =>
                                    handleMemberChange(idx, "department", e.target.value)
                                  }
                                  placeholder="e.g. CSE (Data Science)"
                                  className="w-full px-3.5 py-2 rounded-xl border border-sky/30 bg-white text-navy text-xs focus:outline-none focus:ring-2 focus:ring-primary-blue"
                                />
                              </div>

                              {/* Member Section */}
                              <div>
                                <label className="block text-[11px] font-bold text-navy uppercase tracking-wider mb-1">
                                  Member Section <span className="text-red-500">*</span>
                                </label>
                                <select
                                  value={member.section}
                                  onChange={(e) =>
                                    handleMemberChange(idx, "section", e.target.value)
                                  }
                                  className="w-full px-3.5 py-2 rounded-xl border border-sky/30 bg-white text-navy text-xs focus:outline-none focus:ring-2 focus:ring-primary-blue"
                                >
                                  {SECTIONS.map((sec) => (
                                    <option key={sec} value={sec}>
                                      Section {sec}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Information Note */}
                  <div className="p-4 rounded-2xl bg-ice border border-sky/30 text-xs text-navy leading-relaxed flex items-start gap-3">
                    <Info className="w-4 h-4 text-primary-blue flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">Google Sheets Verification: </span>
                      Registrations are recorded in real-time in the official EDATUM 2K27 Google Sheets database upon submission.
                    </div>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="yellow"
                      size="lg"
                      disabled={isSubmitting || allEventsFull}
                      className="w-full py-4 text-base font-black shadow-glow-yellow flex items-center justify-center gap-2"
                    >
                      {allEventsFull ? (
                        <span>All Competitions Full ({maxPerEvent}/{maxPerEvent})</span>
                      ) : isSubmitting ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin text-navy" />
                          <span>Recording Registration to Google Sheets...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 text-navy" />
                          <span>
                            Complete Registration · {selectedEvents.length} Competition
                            {selectedEvents.length > 1 ? "s" : ""} Selected
                            {selectedEvents.length === 0
                              ? "Complete Registration"
                              : `Complete Registration · ${selectedEvents.length} Competition${selectedEvents.length > 1 ? "s" : ""} Selected`}
                          </span>
                        </>
                      )}
                    </Button>
                    <p className="text-[11px] text-center text-muted mt-3">
                      By registering, you confirm participation in EDATUM 2K27 online events on Jan 8 & 9, 2027.
                    </p>
                  </div>
              </form>
            </motion.div>
          ) : (
            /* SUCCESS SCREEN */
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white border-2 border-emerald-300 rounded-3xl p-8 sm:p-12 shadow-card"
            >
              {/* Success Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-300 shadow-sm">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200 inline-block mb-2">
                  Registration Confirmed & Saved to Google Sheets
                </span>
                <h2 className="text-3xl sm:text-4xl font-black text-navy tracking-tight mb-2">
                  Welcome to EDATUM 2K27 – STRIDES!
                </h2>
                <p className="text-sm text-muted max-w-lg mx-auto">
                  Your entry has been officially recorded in the Department of CSE (Data Science) database. Review your confirmed details below.
                </p>
              </div>

              {/* Registration Summary Card */}
              <div className="mb-8 border border-sky/20 rounded-2xl p-6 bg-ice/30">
                <h4 className="text-xs font-black uppercase tracking-wider text-primary-blue mb-4 pb-2 border-b border-sky/20 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary-blue" />
                  Verified Registration Details
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-muted block mb-0.5">Registration Type</span>
                    <span className="font-bold text-navy text-sm">
                      {submissionResult?.registrationType || registrationType}
                    </span>
                  </div>

                  {registrationType === "Team" && (
                    <div>
                      <span className="text-muted block mb-0.5">Team Name</span>
                      <span className="font-bold text-navy text-sm">
                        {submissionResult?.teamName || formData.teamName}
                      </span>
                    </div>
                  )}

                  <div>
                    <span className="text-muted block mb-0.5">
                      {registrationType === "Team" ? "Team Leader" : "Participant Name"}
                    </span>
                    <span className="font-bold text-navy text-sm">
                      {submissionResult?.participantName || formData.fullName}
                    </span>
                  </div>

                  <div>
                    <span className="text-muted block mb-0.5">Roll Number & Section</span>
                    <span className="font-bold text-navy text-sm">
                      {(submissionResult?.rollNumber || formData.rollNumber).toUpperCase()} · Section{" "}
                      {submissionResult?.section || formData.section}
                    </span>
                  </div>

                  <div>
                    <span className="text-muted block mb-0.5">Registered Email</span>
                    <span className="font-bold text-navy text-sm">{formData.email}</span>
                  </div>

                  <div>
                    <span className="text-muted block mb-0.5">Mobile Contact</span>
                    <span className="font-bold text-navy text-sm">{formData.phone}</span>
                  </div>

                  <div>
                    <span className="text-muted block mb-0.5">College / Institution</span>
                    <span className="font-bold text-navy text-sm">{formData.college}</span>
                  </div>

                  <div>
                    <span className="text-muted block mb-0.5">Recorded On</span>
                    <span className="font-bold text-navy text-sm">
                      {submissionResult?.timestamp || new Date().toLocaleString()}
                    </span>
                  </div>

                  <div className="sm:col-span-2 pt-2 border-t border-sky/15">
                    <span className="text-muted block mb-2 font-semibold">
                      Enrolled Competitions ({selectedEvents.length}):
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {selectedEvents.map((eventName) => (
                        <span
                          key={eventName}
                          className="px-3 py-1.5 rounded-xl bg-white text-navy font-bold text-xs border border-sky/30 shadow-sm flex items-center gap-1.5"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-primary-blue" />
                          {eventName}
                        </span>
                      ))}
                    </div>
                  </div>

                  {registrationType === "Team" && teamMembers.length > 0 && (
                    <div className="sm:col-span-2 pt-2 border-t border-sky/15">
                      <span className="text-muted block mb-2 font-semibold">
                        Team Members ({teamMembers.length}):
                      </span>
                      <div className="space-y-1.5">
                        {teamMembers.map((m, idx) => (
                          <div
                            key={idx}
                            className="p-2.5 rounded-xl bg-white border border-sky/20 flex flex-wrap items-center justify-between gap-2"
                          >
                            <span className="font-bold text-navy">
                              {idx + 1}. {m.name} ({m.rollNumber.toUpperCase()} · Sec {m.section})
                            </span>
                            <span className="text-muted text-[11px]">
                              {m.email} · {m.phone}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Official WhatsApp Group Links for Registered Competitions */}
              {(() => {
                const registeredNames = submissionResult?.selectedEvents || selectedEvents;
                const groupEvents = COMPETITIONS.filter(
                  (comp) => registeredNames.includes(comp.title) && comp.whatsappGroup
                );
                if (groupEvents.length === 0) return null;

                return (
                  <div className="mb-8 p-6 rounded-2xl bg-emerald-50/80 border-2 border-emerald-200">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <MessageCircle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black uppercase tracking-wider text-emerald-950">
                          Join Official Competition WhatsApp Group{groupEvents.length > 1 ? "s" : ""}
                        </h4>
                        <p className="text-xs text-emerald-800 mt-0.5">
                          Join the WhatsApp group{groupEvents.length > 1 ? "s" : ""} below for datasets, schedules, virtual meeting links, and coordinator updates.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {groupEvents.map((comp) => (
                        <a
                          key={comp.id}
                          href={comp.whatsappGroup}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white border-2 border-emerald-300 hover:border-emerald-500 hover:bg-emerald-50 text-emerald-950 transition-all shadow-xs group"
                        >
                          <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 block">
                              {comp.category}
                            </span>
                            <span className="text-sm font-black text-navy">
                              Join {comp.title} Group
                            </span>
                          </div>
                          <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                            <ExternalLink className="w-4 h-4" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {/* Event Instructions */}
              <div className="mb-8 p-4 rounded-xl bg-ice border border-sky/30 text-xs text-navy space-y-1.5">
                <p className="font-bold text-primary-blue">Important Instructions for Participants:</p>
                <ul className="list-disc list-inside space-y-1 text-muted">
                  <li>Detailed submission links, timetable, and virtual meeting rooms will be emailed to you prior to January 8, 2027.</li>
                  <li>For any modifications or inquiries, please contact the coordinator team at <span className="font-bold text-navy">{EVENT_META.contact.email}</span>.</li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white border-2 border-navy/20 text-navy font-bold text-sm hover:border-primary-blue transition-colors shadow-sm"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save Registration Slip</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ice hover:bg-sky/20 text-primary-blue font-bold text-sm border border-sky/30 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Register Another Participant</span>
                </button>

                <Link
                  href="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy text-white font-bold text-sm hover:bg-navy-light transition-colors"
                >
                  <span>Return to Homepage</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  export default function RegisterPage() {
    return (
      <div className="min-h-screen pt-36 pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-ice/60 via-white to-ice/40 relative circuit-pattern">
        <Suspense
          fallback={
            <div className="max-w-[960px] mx-auto p-12 text-center text-muted font-bold">
              Loading registration portal...
            </div>
          }
        >
          <RegistrationFormContent />
        </Suspense>
      </div>
    );
  }
