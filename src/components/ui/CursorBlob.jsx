"use client";

import { useEffect, useState } from "react";

export default function CursorBlob() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 w-[350px] h-[350px] rounded-full -translate-x-1/2 -translate-y-1/2 z-0 mix-blend-screen transition-transform duration-150 ease-out hidden lg:block opacity-60"
      style={{
        transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`,
        background: "radial-gradient(circle, rgba(102, 252, 241, 0.12), transparent 70%)",
      }}
    />
  );
}
