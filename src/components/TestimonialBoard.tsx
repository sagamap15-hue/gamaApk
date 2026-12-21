import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Send,
  Star,
  CheckCircle2,
  Trash2,
  MessageSquareHeart,
  EyeOff,
} from "lucide-react";
import { PRODUCTS } from "../data/products.js";
import { CuteFlower, CuteRibbon } from "./BrandIcons";

export interface SavedTestimonial {
  id: string;
  name: string;
  app: string;
  rating: number;
  quote: string;
  createdAt: string;
  isUserAdded?: boolean;
  isAnonymous?: boolean;
}

const TESTIMONIALS_STORAGE_KEY = "gama_abil_prems_testimonials_v1";
const TESTIMONIAL_DRAFT_KEY = "gama_abil_prems_testimonial_draft_v1";

const DEFAULT_TESTIMONIALS: SavedTestimonial[] = [
  {
    id: "seed-1",
    name: "Nabila R.",
    app: "Canva & Viu",
    rating: 5,
    quote:
      "Udah langganan dari 2023 buat Canva Pro sama Viu, prosesnya sat-set banget terus kak Gama ramah pol!",
    createdAt: "Langganan 2023",
  },
  {
    id: "seed-2",
    name: "Dimas P.",
    app: "Netflix & Spotify",
    rating: 5,
    quote:
      "Beneran harga pelajar, kemarin sempet ke-logout bentar langsung dibantu benerin gak pake ribet.",
    createdAt: "Pelanggan Setia",
  },
  {
    id: "seed-3",
    name: "Kezia A.",
    app: "CapCut & ChatGPT",
    rating: 5,
    quote:
      "Enak banget tinggal pilih paket di web, masukin keranjang, langsung ke WA. Gak perlu ngetik manual!",
    createdAt: "Repeat Order",
  },
];

const APP_OPTIONS = [
  ...Array.from(new Set(PRODUCTS.map((p) => p.name))),
  "Jasa Web Order",
  "Lainnya",
];

function formatIndoDate(date: Date): string {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date);
  } catch {
    return "Baru saja";
  }
}

export const TestimonialBoard: React.FC = () => {
  const [userReviews, setUserReviews] = useState<SavedTestimonial[]>(() => {
    try {
      const saved = localStorage.getItem(TESTIMONIALS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [name, setName] = useState(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(TESTIMONIAL_DRAFT_KEY) || "{}");
      return typeof draft.name === "string" ? draft.name : "";
    } catch {
      return "";
    }
  });
  const [selectedApp, setSelectedApp] = useState(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(TESTIMONIAL_DRAFT_KEY) || "{}");
      return typeof draft.selectedApp === "string" ? draft.selectedApp : "Netflix";
    } catch {
      return "Netflix";
    }
  });
  const [rating, setRating] = useState(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(TESTIMONIAL_DRAFT_KEY) || "{}");
      return typeof draft.rating === "number" ? draft.rating : 5;
    } catch {
      return 5;
    }
  });
  const [quote, setQuote] = useState(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(TESTIMONIAL_DRAFT_KEY) || "{}");
      return typeof draft.quote === "string" ? draft.quote : "";
    } catch {
      return "";
    }
  });
  const [isAnonymous, setIsAnonymous] = useState(() => {
    try {
      const draft = JSON.parse(localStorage.getItem(TESTIMONIAL_DRAFT_KEY) || "{}");
      return Boolean(draft.isAnonymous);
    } catch {
      return false;
    }
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Auto-save submitted reviews
  useEffect(() => {
    try {
      localStorage.setItem(
        TESTIMONIALS_STORAGE_KEY,
        JSON.stringify(userReviews)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [userReviews]);

  // Auto-save review draft while typing (debounced gently)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(
          TESTIMONIAL_DRAFT_KEY,
          JSON.stringify({ name, selectedApp, rating, quote, isAnonymous })
        );
      } catch {
        // Ignore storage write errors
      }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [name, selectedApp, rating, quote, isAnonymous]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = isAnonymous ? "Anonymous 🌸" : name.trim();
    const cleanQuote = quote.trim();

    if (!isAnonymous && !cleanName) {
      setErrorMsg("Isi nama kamu dulu yaa, atau centang Anonymous.");
      return;
    }
    if (cleanQuote.length < 5) {
      setErrorMsg("Tulis ulasannya dikit lagi biar makin lengkap ya.");
      return;
    }

    setErrorMsg("");
    const newReview: SavedTestimonial = {
      id: `user-${Date.now()}`,
      name: cleanName.slice(0, 40),
      app: selectedApp,
      rating,
      quote: cleanQuote.slice(0, 280),
      createdAt: formatIndoDate(new Date()),
      isUserAdded: true,
      isAnonymous,
    };

    setUserReviews((prev) => [newReview, ...prev]);
    setName("");
    setQuote("");
    setRating(5);
    setIsAnonymous(false);
    try {
      localStorage.removeItem(TESTIMONIAL_DRAFT_KEY);
    } catch {
      // Ignore
    }
    setSubmittedNotice(true);
    window.setTimeout(() => setSubmittedNotice(false), 3200);
  };

  const handleDelete = (id: string) => {
    setUserReviews((prev) => prev.filter((item) => item.id !== id));
  };

  const allReviews = [...userReviews, ...DEFAULT_TESTIMONIALS];

  return (
    <div id="testi" className="mt-8 scroll-mt-24 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Form Ulasan Testi */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="lg:col-span-5"
      >
        <div className="relative rounded-[32px] border-2 border-[#F7B8D4]/85 bg-gradient-to-br from-[#FCE7F1]/94 via-white/92 to-[#E3F6EA]/92 p-5 shadow-md shadow-[#184E32]/8 backdrop-blur-md sm:p-6">
          <div
            className="pointer-events-none absolute -top-3.5 -right-3"
            aria-hidden="true"
          >
            <CuteFlower
              className="h-9 w-9 drop-shadow-sm"
              petalColor="#F472A6"
              centerColor="#FDE68A"
            />
          </div>

          <div className="mb-4 flex items-center gap-2.5">
            <CuteRibbon className="h-7 w-7 shrink-0" />
            <div>
              <h3 className="font-display text-lg font-extrabold text-[#184E32]">
                Tulis Ulasan Testi Kamu
              </h3>
              <p className="text-xs font-medium text-[#184E32]/70">
                Draft &amp; ulasan tersave otomatis di browser ini yaa.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
            {/* Nama */}
            <div>
              <label
                htmlFor="testi-name"
                className="mb-1 block text-xs font-bold text-[#184E32]/85"
              >
                Nama / Inisial
              </label>
              <input
                id="testi-name"
                type="text"
                maxLength={40}
                disabled={isAnonymous}
                value={isAnonymous ? "Anonymous 🌸" : name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Misal: Alya S."
                className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-white/95 px-3.5 py-2 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none disabled:bg-[#FCE7F1]/60 disabled:text-[#A03867]"
              />
            </div>

            {/* Checkbox Kirim sebagai Anonymous */}
            <label className="flex min-h-[40px] items-center gap-2.5 rounded-2xl border border-dashed border-[#F4A6C8] bg-[#FFF5F9]/90 px-3 py-2 text-xs font-semibold text-[#184E32] cursor-pointer sm:text-sm">
              <input
                type="checkbox"
                checked={isAnonymous}
                onChange={(e) => setIsAnonymous(e.target.checked)}
                className="h-4 w-4 rounded accent-[#D64D86] cursor-pointer"
              />
              <EyeOff className="h-4 w-4 shrink-0 text-[#C93B76]" />
              <span>
                Kirim sebagai <strong className="font-bold">Anonymous 🌸</strong>
              </span>
            </label>

            {/* Aplikasi & Rating */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="testi-app"
                  className="mb-1 block text-xs font-bold text-[#184E32]/85"
                >
                  Apk yang Dibeli
                </label>
                <select
                  id="testi-app"
                  value={selectedApp}
                  onChange={(e) => setSelectedApp(e.target.value)}
                  className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-white/95 px-3 py-2 text-sm font-semibold text-[#184E32] focus:border-[#F472A6] focus:outline-none cursor-pointer"
                >
                  {APP_OPTIONS.map((app) => (
                    <option key={app} value={app}>
                      {app}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="mb-1 block text-xs font-bold text-[#184E32]/85">
                  Rating
                </span>
                <div
                  className="flex min-h-[42px] items-center gap-1 rounded-2xl border border-[#F6B3D0]/85 bg-white/95 px-3"
                  role="group"
                  aria-label="Pilih rating bintang"
                >
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      aria-label={`Beri ${num} bintang`}
                      className="flex h-8 w-8 items-center justify-center rounded-xl transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          num <= rating
                            ? "fill-[#FBBF24] text-[#F59E0B]"
                            : "text-[#184E32]/25"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Ulasan */}
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="testi-quote"
                  className="text-xs font-bold text-[#184E32]/85"
                >
                  Ulasan Kamu
                </label>
                <span className="text-[11px] font-medium text-[#184E32]/55 tabular-nums">
                  {quote.length}/280
                </span>
              </div>
              <textarea
                id="testi-quote"
                rows={3}
                maxLength={280}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Ceritain gimana order di Gama & Abil Prems..."
                className="w-full resize-none rounded-2xl border border-[#95D5B2]/80 bg-white/95 px-3.5 py-2.5 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-bold text-[#C9184A]" role="alert">
                {errorMsg}
              </p>
            )}

            <AnimatePresence>
              {submittedNotice && (
                <motion.p
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-center gap-1.5 rounded-2xl bg-[#E3F6EA] px-3 py-2 text-xs font-bold text-[#184E32]"
                  role="status"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2C7A50]" />
                  <span>Makasih banyakk! Ulasan kamu udah tersave otomatis.</span>
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-3xl bg-[#2C7A50] px-5 py-2.5 text-sm font-bold text-white shadow-sm shadow-[#2C7A50]/25 transition-colors hover:bg-[#1F5C3A] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Kirim &amp; Simpan Testi</span>
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* Right: Daftar Ulasan Testi Tersimpan */}
      <div className="lg:col-span-7">
        <div className="mb-3 flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-sm font-bold text-[#184E32]">
            <MessageSquareHeart className="h-4 w-4 text-[#F472A6]" />
            <span>Semua Ulasan ({allReviews.length})</span>
          </div>
          {userReviews.length > 0 && (
            <span className="text-xs font-semibold text-[#184E32]/70 tabular-nums">
              {userReviews.length} ulasan tersimpan
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <AnimatePresence initial={false}>
            {allReviews.map((item, idx) => {
              const isPink = idx % 2 === 1;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col justify-between rounded-3xl border-2 p-4 shadow-xs backdrop-blur-md ${
                    isPink
                      ? "pricelist-card-pink border-[#F7B8D4]/85"
                      : "pricelist-card-green border-[#9FD7B6]/80"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 text-[#184E32]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F472A6]" />
                          <span className="font-display truncate text-sm font-bold">
                            {item.name}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px] font-semibold text-[#184E32]/70">
                          {item.app} · {item.createdAt}
                        </p>
                      </div>

                      {item.isUserAdded && (
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          aria-label={`Hapus ulasan dari ${item.name}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[#D64D86] transition-colors hover:bg-white/80 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <div
                      className="mt-2 flex items-center gap-0.5"
                      aria-label={`Rating ${item.rating} dari 5`}
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <Star
                          key={num}
                          className={`h-3.5 w-3.5 ${
                            num <= item.rating
                              ? "fill-[#FBBF24] text-[#F59E0B]"
                              : "text-[#184E32]/20"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-2 text-xs leading-relaxed font-medium text-[#184E32]/90 sm:text-sm">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
