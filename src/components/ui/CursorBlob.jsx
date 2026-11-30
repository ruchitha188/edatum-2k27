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
      className="pointer-events-none fixed top-0 left-0 w-[300px] h-[300px] rounded-full -translate-x-1/2 -translate-y-1/2 z-0 transition-transform duration-150 ease-out hidden lg:block opacity-40 mix-blend-multiply"
      style={{
        transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`,
        background: "radial-gradient(circle, rgba(73, 185, 245, 0.25) 0%, rgba(8, 121, 219, 0.05) 50%, transparent 70%)",
      }}
    />
  );
}
