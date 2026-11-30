"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  X,
  ZoomIn,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Info,
  Calendar,
  Layers,
  Image as ImageIcon,
} from "lucide-react";
import { EVENT_META } from "@/data/eventData";
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from "@/data/galleryData";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  // Filter items based on selected category
  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeImage =
    activeImageIndex !== null ? filteredItems[activeImageIndex] : null;

  // Next / Previous Lightbox Handlers
  const handleNext = useCallback(() => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev + 1) % filteredItems.length);
    }
  }, [activeImageIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (activeImageIndex !== null) {
      setActiveImageIndex(
        (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
      );
    }
  }, [activeImageIndex, filteredItems.length]);

  const handleClose = useCallback(() => {
    setActiveImageIndex(null);
  }, []);

  // Keyboard Navigation (Esc, Left, Right)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeImageIndex === null) return;
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIndex, handleClose, handleNext, handlePrev]);

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24 circuit-pattern">
      <SectionHeading
        tag="Visual Highlights & Archive"
        title="Event Gallery & Highlights"
        subtitle={`Official posters, analytical milestones, and event highlights from ${EVENT_META.title} hosted by ${EVENT_META.department}, ${EVENT_META.institution}.`}
      />

      {/* Info Notice Banner */}
      <div className="mb-10 p-5 rounded-2xl bg-ice border-2 border-sky/30 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-primary-blue flex-shrink-0 mt-0.5" />
          <div className="text-xs text-navy leading-relaxed">
            <span className="font-bold">Gallery Status Notice: </span>
            Displaying the official announcement poster and curated demonstration placeholders. Full event session photography from the online sessions on January 8 & 9, 2027 will be published following the conclusion of each competition.
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-[11px] font-bold text-navy bg-yellow px-2.5 py-1 rounded-full border border-yellow/60">
            ★ Official Poster
          </span>
          <span className="text-[11px] font-bold text-primary-blue bg-white px-2.5 py-1 rounded-full border border-sky/30">
            Event Placeholder
          </span>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
        {GALLERY_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveImageIndex(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? "bg-navy text-white shadow-md border-2 border-navy"
                  : "bg-white text-muted hover:text-navy hover:bg-ice border-2 border-sky/20"
              }`}
            >
              {cat}
              <span
                className={`ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-ice text-primary-blue"
                }`}
              >
                {cat === "All"
                  ? GALLERY_ITEMS.length
                  : GALLERY_ITEMS.filter((i) => i.category === cat).length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Responsive Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            onClick={() => setActiveImageIndex(idx)}
            className="group relative h-80 rounded-2xl overflow-hidden bg-white border-2 border-sky/30 shadow-card hover:shadow-card-hover hover:border-primary-blue cursor-pointer transition-all duration-300 flex flex-col"
          >
            {/* Image Container with Consistent Sizing & Lazy Loading */}
            <div className="relative w-full h-full overflow-hidden bg-ice/40">
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                loading="lazy"
              />

              {/* Status Badge */}
              <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
                {item.isGenuine ? (
                  <span className="px-3 py-1 rounded-full bg-yellow text-navy text-[10px] font-black uppercase tracking-wider shadow-sm border border-yellow/60 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-navy" />
                    Official Asset
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-white/95 text-navy-light text-[10px] font-bold uppercase tracking-wider shadow-xs border border-sky/40 backdrop-blur-xs">
                    Event Placeholder
                  </span>
                )}
              </div>

              {/* Category Tag */}
              <div className="absolute top-3 right-3 z-10">
                <span className="px-2.5 py-0.5 rounded-full bg-navy/80 text-white text-[10px] font-semibold tracking-wider backdrop-blur-xs">
                  {item.category}
                </span>
              </div>
            </div>

            {/* Hover Caption Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
              <span className="text-[10px] uppercase font-bold tracking-wider text-yellow mb-1 flex items-center gap-1">
                <ZoomIn className="w-3.5 h-3.5 text-yellow" />
                <span>Click for Fullscreen Preview</span>
              </span>
              <h4 className="text-base font-extrabold text-white leading-tight mb-1">
                {item.title}
              </h4>
              <p className="text-xs text-sky-subtle line-clamp-2 leading-relaxed">
                {item.caption}
              </p>
              {!item.isGenuine && item.placeholderNote && (
                <p className="text-[10px] text-yellow-300/90 mt-2 italic">
                  * {item.placeholderNote}
                </p>
              )}
            </div>

            {/* Bottom Card Title Bar for Normal View */}
            <div className="p-3 bg-white border-t border-sky/20 flex items-center justify-between">
              <span className="text-xs font-bold text-navy truncate">
                {item.title}
              </span>
              <span className="text-[10px] font-medium text-muted shrink-0 ml-2">
                {item.date}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-navy-dark/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            {/* Top Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-5 right-5 text-white hover:text-yellow p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
              aria-label="Close image preview"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Buttons */}
            {filteredItems.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white transition-all z-50 hover:scale-110"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/15 hover:bg-white/30 text-white transition-all z-50 hover:scale-110"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Modal Dialog Content */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full max-h-[92vh] bg-white rounded-3xl overflow-hidden shadow-2xl border border-sky/30 flex flex-col"
            >
              {/* Header Bar */}
              <div className="px-6 py-3.5 bg-ice/60 border-b border-sky/20 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {activeImage.isGenuine ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-yellow text-navy text-[10px] font-black uppercase">
                      Official Asset
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-primary-blue text-[10px] font-bold uppercase border border-sky/30">
                      Event Placeholder
                    </span>
                  )}
                  <span className="text-xs text-muted font-semibold">
                    {activeImage.category}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-navy-light">
                  {activeImageIndex + 1} of {filteredItems.length}
                </span>
              </div>

              {/* Main Image View */}
              <div className="relative flex-1 min-h-[300px] max-h-[60vh] flex items-center justify-center bg-navy/5 p-3 overflow-hidden">
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="max-w-full max-h-[58vh] object-contain rounded-xl shadow-md"
                />
              </div>

              {/* Footer Details */}
              <div className="p-6 bg-white border-t border-sky/20">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black text-navy mb-1">
                      {activeImage.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {activeImage.caption}
                    </p>
                    {!activeImage.isGenuine && activeImage.placeholderNote && (
                      <p className="text-xs text-primary-blue font-medium mt-2">
                        Note: {activeImage.placeholderNote}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-bold text-muted bg-ice px-3 py-1 rounded-full border border-sky/30 shrink-0">
                    {activeImage.date}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
