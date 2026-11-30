"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { X, ZoomIn, Image as ImageIcon } from "lucide-react";
import { EVENT_META } from "@/data/eventData";

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Flagship Keynote & Opening",
    caption: "Inaugural session and leadership addresses at STRIDES.",
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    title: "Data Hackathon & Live Pitch",
    caption: "Teams collaborating on intensive machine learning problem statements.",
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    title: "Project Expo & Evaluations",
    caption: "Students presenting real-world prototypes to industry jury members.",
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    title: "Interactive Workshop Session",
    caption: "Hands-on tutorials on generative AI, prompt crafting, and cloud pipelines.",
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    title: "Award Ceremony & Recognition",
    caption: "Celebrating winning innovators and outstanding contributions.",
    src: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    title: "Student Community & Networking",
    caption: "Peer interactions and collaborative mentorship discussions.",
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80",
  },
];

export default function GalleryPage() {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-24">
      <SectionHeading
        tag="Moments"
        title="Event Gallery & Highlights"
        subtitle="Memories, collaborative milestones, and showcases from previous symposium editions."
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
            className="group relative h-64 rounded-2xl overflow-hidden glass-panel border border-white/10 cursor-pointer"
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
              <span className="text-xs uppercase font-bold tracking-wider text-accent mb-1 flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Click to expand</span>
              </span>
              <h4 className="text-sm font-bold text-white leading-snug">
                {item.title}
              </h4>
              <p className="text-xs text-muted/80 mt-1 line-clamp-2 font-light">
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
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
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
              className="max-w-4xl w-full bg-[#0f1014] border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="relative max-h-[70vh] flex items-center justify-center bg-black/50">
                <img
                  src={activeImage.src}
                  alt={activeImage.title}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-1">
                  {activeImage.title}
                </h3>
                <p className="text-sm text-muted font-light">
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
