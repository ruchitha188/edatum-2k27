"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  tag,
  title,
  subtitle,
  center = true,
  className = "",
  light = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-12 ${center ? "text-center" : "text-left"} ${className}`}
    >
      {tag && (
        <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-primary-blue px-3.5 py-1 rounded-full bg-ice border border-sky/40 mb-3 shadow-xs">
          {tag}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-4 ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed ${
            light ? "text-sky-subtle" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
