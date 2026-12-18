import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import { CartItem } from "../types/cart";
import { buildWhatsAppOrderUrl, formatRupiah } from "../data/products.js";
import { BrandIcon, CuteRibbon } from "./BrandIcons";

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const whatsappUrl = buildWhatsAppOrderUrl(items, note);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-stretch sm:justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Keranjang Belanja"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#184E32]/35 backdrop-blur-xs"
          />

          {/* Drawer / Bottom Sheet */}
          <motion.div
            initial={{ y: "100%", opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full flex-col rounded-t-3xl border border-[#95D5B2]/60 bg-[#FFF9F7] shadow-2xl sm:max-h-full sm:max-w-md sm:rounded-t-none sm:rounded-l-3xl"
          >
            {/* Mobile Drag Handle */}
            <div className="mx-auto mt-2.5 h-1.5 w-12 rounded-full bg-[#95D5B2]/80 sm:hidden" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#95D5B2]/45 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <CuteRibbon className="h-7 w-7 shrink-0" />
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#184E32]">
                    Keranjang Jajan
                  </h2>
                  <p className="text-xs text-[#184E32]/70 tabular-nums">
                    {totalCount} item udah masuk
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup keranjang"
                className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFE4EF] text-[#184E32] transition-colors hover:bg-[#FF5C97] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FFE4EF] text-[#FF5C97]">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <h3 className="font-display mt-4 text-base font-bold text-[#184E32]">
                    Keranjangnya masih kosong nihh
                  </h3>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#184E32]/70">
                    Yuk pilih aplikasi favorit kamu di daftar pricelist, terus
                    klik tombol Tambah yaa!
                  </p>
                  <a
                    href="#pricelist"
                    onClick={onClose}
                    className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-2xl bg-[#184E32] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#123c26]"
                  >
                    Lihat Pricelist
                  </a>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 rounded-3xl border border-[#95D5B2]/50 bg-white/90 p-3 shadow-xs"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FFE4EF]/75 p-1.5">
                          <BrandIcon
                            iconKey={item.iconKey}
                            className="h-full w-full"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-display truncate text-sm font-bold text-[#184E32]">
                            {item.productName}
                          </h4>
                          <p className="truncate text-xs text-[#184E32]/70">
                            {item.packageLabel} ·{" "}
                            <span className="font-semibold tabular-nums">
                              {formatRupiah(item.price)}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Kurangi jumlah ${item.productName}`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#95D5B2]/70 bg-[#FFF9F7] text-[#184E32] transition-colors hover:bg-[#FFE4EF] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[24px] text-center text-sm font-bold text-[#184E32] tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Tambah jumlah ${item.productName}`}
                          className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#95D5B2]/70 bg-[#FFF9F7] text-[#184E32] transition-colors hover:bg-[#95D5B2]/45 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Hapus ${item.productName}`}
                          className="ml-0.5 flex h-9 w-9 items-center justify-center rounded-xl text-[#FF5C97] transition-colors hover:bg-[#FFE4EF] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Optional Note */}
                  <div className="pt-2">
                    <label
                      htmlFor="cart-note"
                      className="mb-1.5 block text-xs font-semibold text-[#184E32]/80"
                    >
                      Catatan buat Gama &amp; Abil (opsional)
                    </label>
                    <input
                      id="cart-note"
                      type="text"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Misal: bayar via QRIS / email invite..."
                      className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/70 bg-white px-3.5 py-2 text-xs text-[#184E32] placeholder:text-[#184E32]/45 focus:border-[#FF5C97] focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer Checkout */}
            {items.length > 0 && (
              <div className="border-t border-[#95D5B2]/45 bg-white/95 px-5 py-4 backdrop-blur-md sm:rounded-bl-3xl">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <span className="block text-xs text-[#184E32]/70">
                      Total Semua
                    </span>
                    <span className="font-display text-xl font-extrabold text-[#184E32] tabular-nums">
                      {formatRupiah(totalPrice)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-semibold text-[#FF5C97] underline-offset-2 hover:underline cursor-pointer"
                  >
                    Kosongin aja
                  </button>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-3xl bg-[#184E32] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#184E32]/20 transition-all hover:bg-[#123c26] active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5 text-[#95D5B2]" />
                  <span>Checkout via WhatsApp</span>
                </a>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
