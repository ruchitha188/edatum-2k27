"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { X, ZoomIn, Image as ImageIcon, Sparkles } from "lucide-react";
import { EVENT_META } from "@/data/eventData";

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Official Announcement Poster",
    caption: "EDATUM 2K27 – STRIDES National Event Announcement.",
    src: EVENT_META.posterPath,
    featured: true,
  },
  {
    id: 2,
    title: "Keynote & Technical Sessions",
    caption: "Inaugural session, faculty addresses, and industry talks at STRIDES.",
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Visual Analytics & Dashboard Demos",
    caption: "Participants evaluating high-dimensional predictive dashboards.",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    title: "AI Project Expo & Agent Systems",
    caption: "Students demonstrating live multi-agent AI architectures to jury members.",
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    title: "Interactive Coding & Modeling",
    caption: "Intensive prompt engineering, model tuning, and data storytelling.",
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    title: "Student Community & Innovation",
    caption: "Peer networking, cross-institutional teams, and technical mentorship.",
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80",
  },
];

export default function GalleryPage() {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-36 pb-24 circuit-pattern">
      <SectionHeading
        tag="Moments & Highlights"
        title="Event Gallery & Visuals"
        subtitle="Memories, collaborative milestones, official posters, and showcases from EDATUM STRIDES."
      />

      {/* Grid of gallery photos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {GALLERY_ITEMS.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            onClick={() => setActiveImage(item)}
            className="group relative h-72 rounded-2xl overflow-hidden bg-white border-2 border-sky/30 shadow-card hover:shadow-card-hover hover:border-primary-blue cursor-pointer"
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {item.featured && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-yellow text-navy text-[10px] font-extrabold uppercase tracking-wider shadow-sm z-10 border border-yellow/60">
                Official Poster
              </span>
            )}
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
              <span className="text-[11px] uppercase font-bold tracking-wider text-yellow mb-1 flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Click to view HD</span>
              </span>
              <h4 className="text-base font-bold text-white leading-snug">
                {item.title}
              </h4>
              <p className="text-xs text-sky-subtle mt-1 line-clamp-2 font-normal">
                {item.caption}
              </p>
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
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 bg-navy/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-white hover:text-yellow p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
              aria-label="Close image preview"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-sky/30"
            >
              <div className="relative max-h-[72vh] flex items-center justify-center bg-ice/40 p-2">
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="w-full h-auto max-h-[70vh] object-contain rounded-xl"
                />
              </div>
              <div className="p-6 bg-white">
                <h3 className="text-lg font-bold text-navy mb-1">
                  {activeImage.title}
                </h3>
                <p className="text-sm text-muted">
                  {activeImage.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
