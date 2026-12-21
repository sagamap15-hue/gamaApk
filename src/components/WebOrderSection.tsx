import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Copy, Check, MessageCircle, ClipboardList } from "lucide-react";
import { WHATSAPP_NUMBER } from "../data/products.js";
import { CuteFlower, CuteRibbon, CuteStrawberry } from "./BrandIcons";

interface WebOrderFormData {
  twitter: string;
  instagram: string;
  whatsapp: string;
  themeColor: string;
  backgroundNote: string;
  pricelistNote: string;
  extraRequest: string;
}

const INITIAL_DATA: WebOrderFormData = {
  twitter: "",
  instagram: "",
  whatsapp: "",
  themeColor: "",
  backgroundNote: "",
  pricelistNote: "",
  extraRequest: "",
};

function buildFormatText(data: WebOrderFormData): string {
  return [
    "HAAAIII KAKK!! 🥹💗🎀",
    "FORMAT DATA WEB ORDER 🧸",
    "",
    `1. Nama Twitter/X: ${data.twitter.trim() || "-"}`,
    `2. Nama Instagram (kalau ada): ${data.instagram.trim() || "-"}`,
    `3. Nomor WhatsApp jualan: ${data.whatsapp.trim() || "-"}`,
    `4. Warna tema web: ${data.themeColor.trim() || "-"}`,
    `5. Background web (kalau ada, boleh kirim foto): ${data.backgroundNote.trim() || "-"}`,
    `6. Pricelist harga semua APK: ${data.pricelistNote.trim() || "(gambar atau pdf ya)"}`,
    `7. Request tambahan (bebas, kalau ada): ${data.extraRequest.trim() || "-"}`,
    "",
    "Ditunggu infonya ya kak, terima kasihh! 🎀✨",
  ].join("\n");
}

export const WebOrderSection: React.FC = () => {
  const [formData, setFormData] = useState<WebOrderFormData>(INITIAL_DATA);
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const updateField = (field: keyof WebOrderFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCopy = async () => {
    const text = buildFormatText(formData);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted iframe clipboard
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const waOrderHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildFormatText(formData)
  )}`;

  return (
    <section
      id="order"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[32px] border-2 border-dashed border-[#D64D86]/70 bg-gradient-to-br from-[#FCE7F1]/94 via-white/90 to-[#E3F6EA]/92 p-5 shadow-lg shadow-[#F472A6]/12 backdrop-blur-md sm:p-8"
      >
        {/* Cute Corner Accents */}
        <div
          className="pointer-events-none absolute -top-4 -left-3 z-10"
          aria-hidden="true"
        >
          <CuteStrawberry className="h-9 w-9 drop-shadow-xs" />
        </div>
        <div
          className="pointer-events-none absolute -top-4 -right-3 z-10"
          aria-hidden="true"
        >
          <CuteFlower
            className="h-9 w-9 drop-shadow-xs"
            petalColor="#95D5B2"
            centerColor="#FDE68A"
          />
        </div>

        {/* Section Heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#C93B76] sm:text-sm">
              <ClipboardList className="h-4 w-4 shrink-0" />
              <span>Jasa Pembuatan Web Pricelist</span>
            </div>
            <h2 className="font-display text-balance text-2xl font-extrabold text-[#184E32] sm:text-3xl">
              Web <span className="italic text-[#F472A6]">Order</span> — Format Data
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-2xl border-2 border-[#95D5B2] bg-white px-4 py-2 text-xs font-bold text-[#184E32] shadow-xs transition-colors hover:bg-[#E3F6EA] sm:self-auto sm:text-sm cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#1F5C3A]" />
                <span>Format Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#D64D86]" />
                <span>Salin Format</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Exact Explanation & Info Card */}
          <div className="rounded-3xl border-2 border-white bg-white/88 p-5 shadow-xs lg:col-span-5">
            <div className="mb-3 flex items-center gap-2">
              <CuteRibbon className="h-7 w-7 shrink-0" />
              <p className="font-display text-base font-extrabold text-[#C93B76]">
                HAAAIII KAKK!! 🥹💗🎀
              </p>
            </div>
            <p className="text-sm leading-relaxed font-medium text-[#184E32]/85">
              Untuk proses pembuatan web order-nya, aku mau minta beberapa
              informasi dan bahan yang nantinya dibutuhkan yaa. Kakak bisa isi
              format di bawah ini:
            </p>

            <div className="mt-4 rounded-2xl border border-dashed border-[#F4A6C8] bg-[#FFF5F9] p-4 text-xs leading-relaxed font-semibold text-[#184E32] sm:text-sm">
              <p className="font-display mb-2 text-sm font-extrabold text-[#184E32]">
                FORMAT DATA WEB ORDER 🧸
              </p>
              <ol className="list-inside list-decimal space-y-1 text-[#184E32]/85">
                <li>Nama Twitter/X:</li>
                <li>Nama Instagram (kalau ada):</li>
                <li>Nomor WhatsApp jualan:</li>
                <li>Warna tema web:</li>
                <li>Background web (kalau ada, boleh kirim foto):</li>
                <li>Pricelist harga semua APK: (gambar atau pdf ya)</li>
                <li>Request tambahan (bebas, kalau ada):</li>
              </ol>
            </div>

            <div className="mt-4 rounded-2xl border border-[#9FD7B6]/70 bg-[#EEF9F2] p-4 text-xs leading-relaxed text-[#184E32] sm:text-sm">
              <p className="mb-1.5 font-bold text-[#184E32]">📌 Tambahan:</p>
              <ul className="list-inside list-disc space-y-1 font-medium text-[#184E32]/85">
                <li>Boleh kirim foto, logo, atau referensi desain yang kakak mau.</li>
                <li>Desain bebas request sesuai keinginan kakak.</li>
                <li>Revisi bebas sampai hasilnya sesuai dan kakak suka! 💗</li>
              </ul>
            </div>

            <p className="mt-4 text-xs leading-relaxed font-medium text-[#184E32]/80 sm:text-sm">
              Kalau ada bagian yang masih bingung atau belum punya bahannya,
              gapapa banget, bisa kita diskusiin bareng yaa.
            </p>
            <p className="mt-2 font-display text-sm italic font-bold text-[#C93B76]">
              Ditunggu datanyaaa, semoga web-nya nanti sesuai sama yang kakak mau!! 🎀✨
            </p>
          </div>

          {/* Right: Interactive Form that builds WhatsApp message */}
          <div className="rounded-3xl border-2 border-[#9FD7B6]/70 bg-white/92 p-5 shadow-xs lg:col-span-7 sm:p-6">
            <h3 className="font-display mb-1 text-lg font-extrabold text-[#184E32]">
              Isi Langsung di Sini &amp; Kirim ke WA
            </h3>
            <p className="mb-4 text-xs font-medium text-[#184E32]/70">
              Biar praktis, isi aja yang udah ada — foto/PDF pricelistnya tinggal
              kirim nyusul pas chat WhatsApp yaa.
            </p>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="wo-twitter"
                  className="mb-1 block text-xs font-bold text-[#184E32]/85"
                >
                  1. Nama Twitter/X
                </label>
                <input
                  id="wo-twitter"
                  type="text"
                  value={formData.twitter}
                  onChange={(e) => updateField("twitter", e.target.value)}
                  placeholder="Contoh: @namatoko"
                  className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wo-ig"
                  className="mb-1 block text-xs font-bold text-[#184E32]/85"
                >
                  2. Nama Instagram (kalau ada)
                </label>
                <input
                  id="wo-ig"
                  type="text"
                  value={formData.instagram}
                  onChange={(e) => updateField("instagram", e.target.value)}
                  placeholder="Contoh: @toko.kamu"
                  className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wo-wa"
                  className="mb-1 block text-xs font-bold text-[#184E32]/85"
                >
                  3. Nomor WhatsApp jualan
                </label>
                <input
                  id="wo-wa"
                  type="text"
                  value={formData.whatsapp}
                  onChange={(e) => updateField("whatsapp", e.target.value)}
                  placeholder="Contoh: 0812xxxxxxxx"
                  className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wo-color"
                  className="mb-1 block text-xs font-bold text-[#184E32]/85"
                >
                  4. Warna tema web
                </label>
                <input
                  id="wo-color"
                  type="text"
                  value={formData.themeColor}
                  onChange={(e) => updateField("themeColor", e.target.value)}
                  placeholder="Contoh: Pink pastel & sage green"
                  className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="wo-bg"
                  className="mb-1 block text-xs font-bold text-[#184E32]/85"
                >
                  5. Background web (kalau ada, boleh kirim foto)
                </label>
                <input
                  id="wo-bg"
                  type="text"
                  value={formData.backgroundNote}
                  onChange={(e) => updateField("backgroundNote", e.target.value)}
                  placeholder="Contoh: Nanti fotonya aku kirim di WA / polkadot lucu"
                  className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="wo-pl"
                  className="mb-1 block text-xs font-bold text-[#184E32]/85"
                >
                  6. Pricelist harga semua APK (gambar atau pdf ya)
                </label>
                <input
                  id="wo-pl"
                  type="text"
                  value={formData.pricelistNote}
                  onChange={(e) => updateField("pricelistNote", e.target.value)}
                  placeholder="Contoh: Udah siap PDF / gambar, aku kirim di WA"
                  className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="wo-req"
                  className="mb-1 block text-xs font-bold text-[#184E32]/85"
                >
                  7. Request tambahan (bebas, kalau ada)
                </label>
                <textarea
                  id="wo-req"
                  rows={2}
                  value={formData.extraRequest}
                  onChange={(e) => updateField("extraRequest", e.target.value)}
                  placeholder="Misal: tambah animasi pita, foto maskot, link IG & X..."
                  className="w-full resize-none rounded-2xl border border-[#95D5B2]/80 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#184E32] placeholder:text-[#184E32]/40 focus:border-[#F472A6] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={waOrderHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-3xl bg-[#184E32] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#184E32]/20 transition-all hover:bg-[#123c26] active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5 text-[#95D5B2]" />
                <span>Kirim Format via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
