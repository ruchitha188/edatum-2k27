"use client";

import { useState, useEffect } from "react";
import { Flame, Users, AlertTriangle } from "lucide-react";

let cachedPromise = null;

/**
 * Fetch registration counts once per page view and cache across sibling badges.
 * Pass forceRefresh=true on interactive pages like /register.
 */
export async function fetchRegistrationCounts(forceRefresh = false) {
  if (!forceRefresh && cachedPromise) {
    return cachedPromise;
  }

  const req = fetch("/api/register", { cache: "no-store" })
    .then(async (res) => {
      if (!res.ok) return null;
      return res.json();
    })
    .catch(() => null);

  if (!forceRefresh) {
    cachedPromise = req;
  }
  return req;
}

/**
 * Custom hook returning live per-event slot counts from /api/register.
 */
export function useRegistrationCounts(forceRefresh = false) {
  const [state, setState] = useState({
    eventCounts: null,
    maxPerEvent: 100,
    countsAvailable: false,
    loading: true,
  });

  const refresh = async () => {
    setState((prev) => ({ ...prev, loading: true }));
    const data = await fetchRegistrationCounts(true);
    if (data && data.countsAvailable && data.eventCounts) {
      setState({
        eventCounts: data.eventCounts,
        maxPerEvent: data.maxPerEvent || 100,
        countsAvailable: true,
        loading: false,
      });
    } else {
      setState((prev) => ({
        ...prev,
        maxPerEvent: data?.maxPerEvent || 100,
        countsAvailable: false,
        loading: false,
      }));
    }
  };

  useEffect(() => {
    let active = true;
    fetchRegistrationCounts(forceRefresh).then((data) => {
      if (!active) return;
      if (data && data.countsAvailable && data.eventCounts) {
        setState({
          eventCounts: data.eventCounts,
          maxPerEvent: data.maxPerEvent || 100,
          countsAvailable: true,
          loading: false,
        });
      } else {
        setState((prev) => ({
          ...prev,
          maxPerEvent: data?.maxPerEvent || 100,
          countsAvailable: false,
          loading: false,
        }));
      }
    });
    return () => {
      active = false;
    };
  }, [forceRefresh]);

  return { ...state, refresh };
}

/**
 * Compute consistent status, remaining slots, and urgency level for an event.
 */
export function getSlotStatus(count, maxPerEvent = 100) {
  if (count === null || count === undefined) {
    return {
      count: null,
      maxPerEvent,
      remaining: null,
      fillPercent: 0,
      isFull: false,
      isCritical: false,
      isFillingFast: false,
    };
  }

  const remaining = Math.max(0, maxPerEvent - count);
  const fillPercent = Math.min(100, Math.round((count / maxPerEvent) * 100));
  const isFull = count >= maxPerEvent;
  const isCritical = !isFull && remaining <= 15;
  const isFillingFast = !isFull && remaining <= 40;

  return {
    count,
    maxPerEvent,
    remaining,
    fillPercent,
    isFull,
    isCritical,
    isFillingFast,
  };
}

/**
 * Reusable FOMO & live registration count badge for cards, hero, and detail pages.
 */
export default function RegistrationSlotsBadge({
  eventTitle,
  variant = "card",
  className = "",
}) {
  const { eventCounts, maxPerEvent, countsAvailable, loading } =
    useRegistrationCounts();

  const rawCount =
    countsAvailable && eventCounts && eventTitle
      ? (eventCounts[eventTitle] ?? 0)
      : null;
  const status = getSlotStatus(rawCount, maxPerEvent);

  if (variant === "hero") {
    const totalRegistered =
      countsAvailable && eventCounts
        ? Object.values(eventCounts).reduce((sum, val) => sum + (Number(val) || 0), 0)
        : null;
    const totalCapacity = maxPerEvent * 3;
    const totalLeft =
      totalRegistered !== null ? Math.max(0, totalCapacity - totalRegistered) : null;

    return (
      <div
        className={`inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-amber-950 text-xs font-bold shadow-xs ${className}`}
      >
        <Flame className="w-3.5 h-3.5 text-amber-600 animate-pulse shrink-0" />
        <span>
          Limited Registrations: Only {maxPerEvent} Slots Per Event
        </span>
        {totalLeft !== null && (
          <>
            <span className="opacity-40">•</span>
            <span className="text-red-700 font-extrabold">
              {totalLeft} Total Slots Left
            </span>
          </>
        )}
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <div
        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold border ${
          status.isFull
            ? "bg-red-50 border-red-200 text-red-700"
            : status.isCritical
            ? "bg-amber-50 border-amber-300 text-amber-900"
            : "bg-ice border-sky/40 text-navy"
        } ${className}`}
      >
        <Flame
          className={`w-3.5 h-3.5 shrink-0 ${
            status.isFull
              ? "text-red-600"
              : status.isCritical
              ? "text-amber-600 animate-pulse"
              : "text-primary-blue"
          }`}
        />
        {status.count !== null ? (
          <span>
            {status.isFull
              ? `Full (${maxPerEvent}/${maxPerEvent})`
              : `Only ${status.remaining} of ${maxPerEvent} spots left (${status.count}/${maxPerEvent})`}
          </span>
        ) : (
          <span>Limited to {maxPerEvent} Registrations</span>
        )}
      </div>
    );
  }

  // Default "card" variant with live bar & urgency indicator
  return (
    <div
      className={`p-3 rounded-xl border ${
        status.isFull
          ? "bg-red-50/80 border-red-200"
          : status.isCritical
          ? "bg-amber-50/80 border-amber-300"
          : "bg-ice/60 border-sky/30"
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
        <span className="font-extrabold text-navy flex items-center gap-1.5">
          {status.isFull ? (
            <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0" />
          ) : (
            <Flame
              className={`w-3.5 h-3.5 shrink-0 ${
                status.isCritical
                  ? "text-red-600 animate-pulse"
                  : "text-amber-500"
              }`}
            />
          )}
          <span>
            {loading
              ? `Limited: Max ${maxPerEvent} Slots`
              : status.count !== null
              ? `${status.count} / ${maxPerEvent} Registered`
              : `Limited to ${maxPerEvent} Registrations`}
          </span>
        </span>

        {status.count !== null ? (
          <span
            className={`font-black uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-full ${
              status.isFull
                ? "bg-red-100 text-red-700"
                : status.isCritical
                ? "bg-red-100 text-red-700 animate-pulse"
                : status.isFillingFast
                ? "bg-amber-100 text-amber-800"
                : "bg-white text-primary-blue border border-sky/30"
            }`}
          >
            {status.isFull
              ? "Slots Full"
              : status.isCritical
              ? `Hurry! ${status.remaining} Left`
              : `${status.remaining} Left`}
          </span>
        ) : (
          <span className="font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-yellow/40 text-navy border border-yellow/60">
            First-Come
          </span>
        )}
      </div>

      {status.count !== null && (
        <div className="w-full h-1.5 bg-white rounded-full overflow-hidden border border-sky/20">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              status.isFull
                ? "bg-red-500"
                : status.isCritical
                ? "bg-red-500"
                : status.isFillingFast
                ? "bg-amber-500"
                : "bg-primary-blue"
            }`}
            style={{ width: `${status.fillPercent}%` }}
          />
        </div>
      )}
    </div>
  );
}
