"use client";

import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  hoverEffect = true,
  delay = 0,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-panel rounded-3xl p-8 relative overflow-hidden flex flex-col ${
        hoverEffect ? "hover:-translate-y-2" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
