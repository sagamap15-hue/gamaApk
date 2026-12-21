import React from "react";
import { Instagram, MessageCircle, Heart, Lock, ShieldCheck } from "lucide-react";
import {
  buildWhatsAppOrderUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  TWITTER_HANDLE,
  TWITTER_URL,
  WHATSAPP_DISPLAY,
} from "../data/products.js";
import { CuteFlower, CuteRibbon } from "./BrandIcons";

interface FooterProps {
  isAdmin?: boolean;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  isAdmin = false,
  onOpenAdmin,
}) => {
  return (
    <footer
      id="kontak"
      className="relative z-10 mt-12 border-t border-[#95D5B2]/50 bg-gradient-to-b from-[#FFE4EF]/60 to-[#B7E4C7]/35 pb-28 pt-12 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-card relative overflow-hidden rounded-3xl border-2 border-[#95D5B2]/55 p-6 shadow-sm sm:p-8">
          {/* Decorative Flowers */}
          <div
            className="pointer-events-none absolute -top-3 -right-3 opacity-85"
            aria-hidden="true"
          >
            <CuteFlower
              className="h-14 w-14"
              petalColor="#FF5C97"
              centerColor="#FDE68A"
            />
          </div>
          <div
            className="pointer-events-none absolute -bottom-3 -left-3 opacity-85"
            aria-hidden="true"
          >
            <CuteFlower
              className="h-12 w-12"
              petalColor="#95D5B2"
              centerColor="#FFF9F7"
            />
          </div>

          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2">
                <CuteRibbon className="h-7 w-7 shrink-0" />
                <span className="font-display text-xl font-extrabold tracking-wide text-[#184E32] sm:text-2xl">
                  APPREMIUM.GAMAAK
                </span>
              </div>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#184E32]/85">
                Hi Gama&apos;s here &lt;3 Open everyday yaa! Murah, aman,
                bergaransi penuh dari 2023. Mau tanya-tanya dulu atau langsung
                order? Gas chat aja di WA ({WHATSAPP_DISPLAY}) atau DM IG/X!
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={buildWhatsAppOrderUrl([])}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-3xl bg-[#184E32] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#123c26] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#95D5B2]" />
                <span>WhatsApp</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-3xl border-2 border-[#FF5C97]/60 bg-white px-4 py-2.5 text-sm font-bold text-[#184E32] transition-colors hover:bg-[#FFE4EF] whitespace-nowrap shrink-0"
              >
                <Instagram className="h-4 w-4 text-[#FF5C97]" />
                <span>@{INSTAGRAM_HANDLE}</span>
              </a>

              <a
                href={TWITTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-3xl border-2 border-[#95D5B2]/80 bg-white px-4 py-2.5 text-sm font-bold text-[#184E32] transition-colors hover:bg-[#DFF5E8] whitespace-nowrap shrink-0"
              >
                <span className="font-display text-sm font-extrabold text-[#184E32]">
                  𝕏
                </span>
                <span>@{TWITTER_HANDLE}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-[#184E32]/75 sm:flex-row">
          <p className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="h-3.5 w-3.5 fill-[#FF5C97] text-[#FF5C97]" />
            <span>oleh Gama &amp; Abil Prems · Since 2023</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <p>WhatsApp {WHATSAPP_DISPLAY} · Trusted &amp; Bergaransi</p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 rounded-full border border-[#184E32]/20 bg-white/80 px-2.5 py-1 text-[11px] font-bold text-[#184E32]/80 transition-colors hover:border-[#F472A6] hover:bg-[#FCE7F1] hover:text-[#184E32] cursor-pointer"
            >
              {isAdmin ? (
                <>
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1F6B43]" />
                  <span>Panel Admin</span>
                </>
              ) : (
                <>
                  <Lock className="h-3 w-3 text-[#C93B76]" />
                  <span>Admin</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
