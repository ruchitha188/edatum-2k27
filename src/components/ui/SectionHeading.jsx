"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  tag,
  title,
  subtitle,
  center = true,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-12 ${center ? "text-center" : "text-left"} ${className}`}
    >
      {tag && (
        <span className="inline-block text-xs uppercase font-bold tracking-widest text-accent px-3 py-1 rounded-full bg-accent/10 border border-accent/20 mb-3">
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
