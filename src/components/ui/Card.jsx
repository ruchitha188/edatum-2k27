"use client";

import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  variant = "light",
  hoverEffect = true,
  delay = 0,
  ...props
}) {
  const variantStyles = {
    light:
      "bg-white/95 border border-sky/30 shadow-card hover:border-primary-blue/60 hover:shadow-card-hover",
    ice:
      "bg-ice/80 border border-sky/30 shadow-soft hover:border-primary-blue/50",
    navy:
      "bg-gradient-to-br from-navy to-navy-dark border border-sky/30 text-white shadow-card hover:shadow-glow-blue",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-3xl p-8 relative overflow-hidden flex flex-col transition-all duration-300 ${
        variantStyles[variant] || variantStyles.light
      } ${hoverEffect ? "hover:-translate-y-2" : ""} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
