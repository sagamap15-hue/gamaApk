import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CuteFlower, CuteStar } from "./BrandIcons";

interface FloatingItem {
  id: number;
  type: "heart" | "flower" | "star";
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  opacity: number;
}

const FLOATING_ITEMS: FloatingItem[] = [
  { id: 1, type: "heart", left: "6%", size: 18, duration: 15, delay: 0, driftX: 18, opacity: 0.3 },
  { id: 2, type: "flower", left: "16%", size: 22, duration: 19, delay: 2.5, driftX: -20, opacity: 0.26 },
  { id: 3, type: "star", left: "28%", size: 15, duration: 14, delay: 5, driftX: 12, opacity: 0.32 },
  { id: 4, type: "heart", left: "42%", size: 16, duration: 18, delay: 1.5, driftX: -16, opacity: 0.24 },
  { id: 5, type: "flower", left: "58%", size: 20, duration: 21, delay: 4, driftX: 22, opacity: 0.24 },
  { id: 6, type: "heart", left: "71%", size: 20, duration: 16, delay: 0.8, driftX: -14, opacity: 0.28 },
  { id: 7, type: "star", left: "83%", size: 16, duration: 17, delay: 3.2, driftX: 16, opacity: 0.3 },
  { id: 8, type: "flower", left: "92%", size: 19, duration: 20, delay: 6, driftX: -18, opacity: 0.26 },
];

/**
 * Dekorasi love, bunga, dan bintang yang melayang lembut ke atas di background.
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
          style={{ left: item.left, bottom: "-48px" }}
          className="absolute will-change-transform"
          initial={{ y: 0, x: 0, opacity: 0, rotate: -10 }}
          animate={{
            y: ["0vh", "-115vh"],
            x: [0, item.driftX, -item.driftX * 0.6, item.driftX * 0.4],
            opacity: [0, item.opacity, item.opacity, 0],
            rotate: [-10, 14, -8, 12],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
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
