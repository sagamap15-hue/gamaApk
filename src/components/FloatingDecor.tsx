import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CuteFlower, CuteStar, CuteStrawberry } from "./BrandIcons";

interface FloatingItem {
  id: number;
  type: "heart" | "flower" | "star" | "strawberry";
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  opacity: number;
}

const FLOATING_ITEMS: FloatingItem[] = [
  { id: 1, type: "strawberry", left: "4%", size: 28, duration: 16, delay: 0, driftX: 20, opacity: 0.72 },
  { id: 2, type: "flower", left: "14%", size: 22, duration: 19, delay: 2.5, driftX: -18, opacity: 0.3 },
  { id: 3, type: "strawberry", left: "26%", size: 24, duration: 14, delay: 4.5, driftX: 16, opacity: 0.65 },
  { id: 4, type: "heart", left: "39%", size: 17, duration: 18, delay: 1.5, driftX: -16, opacity: 0.28 },
  { id: 5, type: "strawberry", left: "53%", size: 26, duration: 17, delay: 3, driftX: 22, opacity: 0.7 },
  { id: 6, type: "flower", left: "66%", size: 21, duration: 20, delay: 0.8, driftX: -14, opacity: 0.28 },
  { id: 7, type: "strawberry", left: "79%", size: 27, duration: 15, delay: 2, driftX: 18, opacity: 0.72 },
  { id: 8, type: "star", left: "89%", size: 18, duration: 17, delay: 5.2, driftX: -14, opacity: 0.34 },
  { id: 9, type: "strawberry", left: "94%", size: 23, duration: 18, delay: 6.5, driftX: -20, opacity: 0.64 },
];

/**
 * Dekorasi strawberry, love, bunga, dan bintang yang melayang & bergoyang lembut di background.
 * Hanya menganimasikan transform & opacity agar ringan di HP.
 */
export const FloatingDecor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {FLOATING_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          style={{ left: item.left, bottom: "-56px" }}
          className="absolute will-change-transform"
          initial={{ y: 0, x: 0, opacity: 0, rotate: -14 }}
          animate={{
            y: ["0vh", "-115vh"],
            x: [0, item.driftX, -item.driftX * 0.6, item.driftX * 0.4],
            opacity: [0, item.opacity, item.opacity, 0],
            rotate: item.type === "strawberry" ? [-16, 16, -12, 14] : [-10, 14, -8, 12],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {item.type === "strawberry" && (
            <div style={{ width: item.size, height: item.size }}>
              <CuteStrawberry className="h-full w-full drop-shadow-xs" />
            </div>
          )}
          {item.type === "heart" && (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              fill="#FF5C97"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {item.type === "flower" && (
            <div style={{ width: item.size, height: item.size }}>
              <CuteFlower
                className="w-full h-full"
                petalColor={item.id % 2 === 0 ? "#95D5B2" : "#FF5C97"}
                centerColor="#FFF9F7"
              />
            </div>
          )}
          {item.type === "star" && (
            <div style={{ width: item.size, height: item.size }}>
              <CuteStar className="w-full h-full" color="#FBBF24" />
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
