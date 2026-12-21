import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  cartShakeKey: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: "#beranda", label: "Beranda" },
  { href: "#pricelist", label: "Pricelist" },
  { href: "#order", label: "Web Order" },
  { href: "#testi", label: "Testi" },
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  cartShakeKey,
  onOpenCart,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#95D5B2]/60 bg-[#FFFDF2]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#beranda"
          className="font-display brand-glow-nav pr-1 text-base font-extrabold italic tracking-tight whitespace-nowrap shrink-0 sm:text-xl"
        >
          Lapak Gama &amp; Abil
        </a>

        {/* Zone 2: Clean Typography Nav Links (Desktop) */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 text-sm font-semibold text-[#184E32]/80 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#184E32] after:absolute after:bottom-0 after:left-0 after:h-[2.5px] after:w-0 after:rounded-full after:bg-[#FF5C97] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action (Cart Button) + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            key={cartShakeKey}
            type="button"
            onClick={onOpenCart}
            initial={false}
            animate={
              cartShakeKey > 0
                ? {
                    rotate: [0, -10, 10, -7, 7, 0],
                    scale: [1, 1.1, 1.06, 1],
                  }
                : { rotate: 0, scale: 1 }
            }
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            aria-label={`Buka keranjang (${cartCount} item)`}
            className="relative inline-flex min-h-[42px] items-center gap-2 rounded-2xl bg-[#FFE4EF] px-3.5 py-2 text-sm font-bold text-[#184E32] shadow-xs transition-colors hover:bg-[#FF5C97] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#184E32] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Keranjang</span>
            <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-[#184E32] px-1.5 py-0.5 text-[11px] font-bold text-white tabular-nums">
              {cartCount}
            </span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-2xl border border-[#95D5B2]/70 bg-white/85 text-[#184E32] transition-colors hover:bg-[#FFE4EF] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Navigasi mobile"
            className="border-t border-[#95D5B2]/40 bg-[#FFF9F7]/95 px-4 py-3 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-2xl px-3 text-sm font-semibold text-[#184E32] transition-colors hover:bg-[#FFE4EF]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
