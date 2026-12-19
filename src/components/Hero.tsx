import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, MessageCircle, Heart, Sparkles } from "lucide-react";
import { buildWhatsAppOrderUrl } from "../data/products.js";
import { CuteFlower, CuteRibbon, CuteStar } from "./BrandIcons";

const HERO_SULE_IMAGE =
  "/assets/aistudio/temp_image_BA56DFE1-39D3-4CF0-9B93-97431EA282EF_fbde6999.jpeg";

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="beranda"
      className="relative z-10 overflow-hidden pt-8 pb-10 sm:pt-14 sm:pb-16"
    >
      {/* Soft pastel blobs that blend with the polka-dot fish background */}
      <div
        className="pointer-events-none absolute -top-20 -left-24 h-80 w-80 rounded-full bg-[#FFE4EF]/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-[#95D5B2]/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Copy & CTAs */}
        <motion.div
          className="glass-card rounded-[32px] border-2 border-white/80 p-6 shadow-md shadow-[#184E32]/8 sm:p-8 lg:col-span-7"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#184E32]/85 sm:text-sm"
          >
            <CuteRibbon className="h-6 w-6 shrink-0" />
            <span>Open Tiap Hari</span>
            <span aria-hidden="true">·</span>
            <span>Full Garansi</span>
            <span aria-hidden="true">·</span>
            <span>Since 2023</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-[#184E32] sm:text-5xl lg:text-[3.5rem]"
          >
            Gama &amp; Abil{" "}
            <span className="relative inline-block text-[#FF5C97]">
              Prems
              <svg
                viewBox="0 0 140 14"
                className="absolute -bottom-1 left-0 h-3 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 9c28-6 58 4 86-2 16-3 33-2 48 1"
                  stroke="#95D5B2"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-xl text-base leading-relaxed font-medium text-[#184E32]/90 sm:text-lg"
          >
            hellooOo gama &amp; abil prem here! aku jual Apk premium since 2023.
            Trusted bergaransi iaa, josjis pokokknaaa &lt;3
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8"
          >
            <motion.a
              href="#pricelist"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      boxShadow: [
                        "0 10px 24px -6px rgba(24, 78, 50, 0.35)",
                        "0 14px 28px -4px rgba(255, 92, 151, 0.45)",
                        "0 10px 24px -6px rgba(24, 78, 50, 0.35)",
                      ],
                    }
              }
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-3xl bg-[#184E32] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#123c26] whitespace-nowrap shrink-0 sm:text-base"
            >
              <span>Lihat Pricelist</span>
              <ArrowDown className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={buildWhatsAppOrderUrl([])}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-3xl border-2 border-[#FF5C97]/65 bg-white/90 px-6 py-3 text-sm font-bold text-[#184E32] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#FFE4EF] whitespace-nowrap shrink-0 sm:text-base"
            >
              <MessageCircle className="h-4 w-4 text-[#FF5C97]" />
              <span>Chat WhatsApp</span>
            </motion.a>
          </motion.div>

          {/* Compact Trust Strip */}
          <motion.div
            variants={itemVariants}
            className="mt-7 grid grid-cols-3 gap-3 border-t border-[#95D5B2]/50 pt-5 sm:max-w-lg sm:gap-6"
          >
            <div>
              <p className="font-display text-lg font-extrabold text-[#184E32] tabular-nums sm:text-xl">
                4rb-an
              </p>
              <p className="text-xs text-[#184E32]/75">Harga ramah pelajar</p>
            </div>
            <div>
              <p className="font-display text-lg font-extrabold text-[#184E32] tabular-nums sm:text-xl">
                10+ Apps
              </p>
              <p className="text-xs text-[#184E32]/75">Nonton, musik &amp; AI</p>
            </div>
            <div>
              <p className="font-display text-lg font-extrabold text-[#184E32] tabular-nums sm:text-xl">
                Amanah
              </p>
              <p className="text-xs text-[#184E32]/75">Bergaransi penuh</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Sule Photo #1 ("yes, and?") with Gen Z Coquette Frame */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[330px] sm:max-w-[370px]"
          >
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [0, -9, 0],
                      rotate: [-1.5, 1.5, -1.5],
                    }
              }
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative rounded-3xl border-4 border-white bg-gradient-to-br from-[#FFE4EF] via-white to-[#B7E4C7]/60 p-3 shadow-xl shadow-[#FF5C97]/15"
            >
              {/* Washi tape top accent */}
              <div
                className="absolute -top-3 left-1/2 z-10 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-md bg-[#95D5B2]/80 opacity-90 shadow-xs"
                aria-hidden="true"
              />

              {/* Top Ribbon Decoration */}
              <div
                className="absolute -top-6 left-1/2 z-20 -translate-x-1/2"
                aria-hidden="true"
              >
                <CuteRibbon className="h-11 w-11 drop-shadow-sm" />
              </div>

              {/* Corner Flowers & Stars */}
              <div
                className="pointer-events-none absolute -top-4 -right-3 z-20"
                aria-hidden="true"
              >
                <CuteFlower
                  className="h-9 w-9 drop-shadow-sm"
                  petalColor="#FF5C97"
                  centerColor="#FDE68A"
                />
              </div>
              <div
                className="pointer-events-none absolute -bottom-4 -left-3 z-20"
                aria-hidden="true"
              >
                <CuteFlower
                  className="h-8 w-8 drop-shadow-sm"
                  petalColor="#95D5B2"
                  centerColor="#FFF9F7"
                />
              </div>
              <div
                className="pointer-events-none absolute top-1/3 -left-4 z-20"
                aria-hidden="true"
              >
                <CuteStar className="h-6 w-6 drop-shadow-xs" color="#FBBF24" />
              </div>
              <div
                className="pointer-events-none absolute right-2 -bottom-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFE4EF] shadow-sm"
                aria-hidden="true"
              >
                <Heart className="h-4 w-4 fill-[#FF5C97] text-[#FF5C97]" />
              </div>

              {/* Photo Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#FFE4EF]">
                {!imgError ? (
                  <img
                    src={HERO_SULE_IMAGE}
                    alt="Mascot Gama & Abil Prems yes and dengan bunga dan kupu-kupu"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FFE4EF] to-[#95D5B2]/40 p-6 text-center">
                    <Sparkles className="h-8 w-8 text-[#FF5C97]" />
                    <span className="font-display text-sm font-bold text-[#184E32]">
                      Gama &amp; Abil Prems
                    </span>
                  </div>
                )}
              </div>

              {/* Caption Bar inside Frame */}
              <div className="mt-2.5 flex items-center justify-between px-1.5 text-xs font-semibold text-[#184E32]">
                <span>@appremium.gamaak</span>
                <span className="text-[#FF5C97]">yes, and? ✨</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
