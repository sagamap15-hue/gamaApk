import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus, Check, ChevronDown, Pencil } from "lucide-react";
import { Product } from "../types/cart";
import { formatRupiah } from "../data/products.js";
import { BrandIcon, CuteStrawberry } from "./BrandIcons";

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart: (product: Product, packageId: string) => void;
  isAdmin?: boolean;
  onEditProduct?: (product: Product) => void;
}

/**
 * 6 tema warna pastel ceria bergaya kupon/tiket (tidak meniru persis referensi).
 */
const TICKET_THEMES = [
  {
    name: "matcha",
    cardBg: "linear-gradient(165deg, #E8F8EE 0%, #FFFFFF 55%, #F2FCF5 100%)",
    border: "#2E7D52",
    divider: "#6EC494",
    categoryText: "#1E5F3C",
    priceBg: "#D82E62",
    priceText: "#FFFFFF",
    btnBg: "#1F6B43",
    btnHover: "#185435",
    btnBorder: "#144229",
    selectBorder: "#7AC99D",
  },
  {
    name: "strawberry",
    cardBg: "linear-gradient(165deg, #FFE6F0 0%, #FFFFFF 55%, #FFF2F7 100%)",
    border: "#D63372",
    divider: "#F48CB5",
    categoryText: "#9E2052",
    priceBg: "#1F6B43",
    priceText: "#FFFFFF",
    btnBg: "#E63E7A",
    btnHover: "#CE2E68",
    btnBorder: "#9E1B4B",
    selectBorder: "#F598BC",
  },
  {
    name: "lemon",
    cardBg: "linear-gradient(165deg, #FFF7CC 0%, #FFFFFF 55%, #FFFBDF 100%)",
    border: "#C98A08",
    divider: "#F0C35A",
    categoryText: "#8C5D00",
    priceBg: "#E04073",
    priceText: "#FFFFFF",
    btnBg: "#1D6B52",
    btnHover: "#15523E",
    btnBorder: "#0F3D2E",
    selectBorder: "#ECC25B",
  },
  {
    name: "sky",
    cardBg: "linear-gradient(165deg, #E2F4FF 0%, #FFFFFF 55%, #EFF9FF 100%)",
    border: "#1C6E9C",
    divider: "#7BC1E8",
    categoryText: "#145173",
    priceBg: "#D63D6E",
    priceText: "#FFFFFF",
    btnBg: "#1E74A3",
    btnHover: "#155980",
    btnBorder: "#0E3E59",
    selectBorder: "#85C5E8",
  },
  {
    name: "lilac",
    cardBg: "linear-gradient(165deg, #F1E8FF 0%, #FFFFFF 55%, #F8F3FF 100%)",
    border: "#6C45A8",
    divider: "#B595E6",
    categoryText: "#513085",
    priceBg: "#247A53",
    priceText: "#FFFFFF",
    btnBg: "#7B4BC2",
    btnHover: "#6437A6",
    btnBorder: "#48257A",
    selectBorder: "#BFA2EB",
  },
  {
    name: "peach",
    cardBg: "linear-gradient(165deg, #FFECDF 0%, #FFFFFF 55%, #FFF4EC 100%)",
    border: "#C95A2B",
    divider: "#F2A582",
    categoryText: "#963E18",
    priceBg: "#1F6B43",
    priceText: "#FFFFFF",
    btnBg: "#DC5E32",
    btnHover: "#BE4C25",
    btnBorder: "#8A3416",
    selectBorder: "#F0AB8B",
  },
];

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  onAddToCart,
  isAdmin = false,
  onEditProduct,
}) => {
  const [selectedPkgId, setSelectedPkgId] = useState<string>(
    product.packages[0]?.id ?? ""
  );
  const [justAdded, setJustAdded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activePackage =
    product.packages.find((pkg) => pkg.id === selectedPkgId) ??
    product.packages[0];

  const handleAdd = () => {
    if (!activePackage) return;
    onAddToCart(product, activePackage.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 750);
  };

  const theme = TICKET_THEMES[index % TICKET_THEMES.length];

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.36,
        delay: Math.min((index % 4) * 0.05, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -5, transition: { duration: 0.18 } }
      }
      style={{
        background: theme.cardBg,
        borderColor: theme.border,
      }}
      className="group relative flex h-full flex-col justify-between overflow-visible rounded-[26px] border-2 border-dashed p-3 shadow-sm transition-shadow hover:shadow-lg sm:p-4"
    >
      {/* Cute Moving Strawberry Accent on Select Cards */}
      {index % 3 === 0 && (
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  y: [0, -4, 0],
                  rotate: [-10, 12, -10],
                }
          }
          transition={{
            duration: 2.6 + (index % 3) * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -top-3.5 -right-2.5 z-20"
          aria-hidden="true"
        >
          <CuteStrawberry className="h-7 w-7 drop-shadow-sm sm:h-8 sm:w-8" />
        </motion.div>
      )}

      {/* Top Ticket Half */}
      <div>
        {/* Card Header: App Icon + Category */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-xs ring-2 ring-white sm:h-12 sm:w-12">
            <BrandIcon iconKey={product.iconKey} className="h-full w-full" />
          </div>

          <div className="flex flex-col items-end gap-1">
            <span
              style={{ color: theme.categoryText }}
              className="text-right text-[11px] font-bold tracking-tight sm:text-xs"
            >
              {product.category}
            </span>
            {isAdmin && onEditProduct && (
              <button
                type="button"
                onClick={() => onEditProduct(product)}
                aria-label={`Edit ${product.name}`}
                className="inline-flex items-center gap-1 rounded-full border border-[#184E32]/20 bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#184E32] shadow-xs transition-colors hover:bg-[#FCE7F1] hover:text-[#C93B76] cursor-pointer"
              >
                <Pencil className="h-3 w-3" />
                <span>Edit</span>
              </button>
            )}
          </div>
        </div>

        {/* Title & Subtitle */}
        <h3 className="font-display mt-3 line-clamp-2 min-h-[2.4rem] text-sm font-extrabold leading-snug text-[#184E32] sm:min-h-[2.75rem] sm:text-base">
          {product.name}
        </h3>
        <p className="mt-0.5 truncate text-[11px] font-medium text-[#184E32]/75 sm:text-xs">
          {product.subtitle}
        </p>

        {/* Package Selector Dropdown */}
        <div className="mt-3">
          <label
            htmlFor={`pkg-${product.id}`}
            className="mb-1 block text-[11px] font-bold text-[#184E32]/80"
          >
            Pilih Paket
          </label>
          <div className="relative">
            <select
              id={`pkg-${product.id}`}
              value={activePackage?.id ?? ""}
              onChange={(e) => setSelectedPkgId(e.target.value)}
              style={{ borderColor: theme.selectBorder }}
              className="min-h-[38px] w-full appearance-none rounded-2xl border-2 bg-white/95 py-1.5 pr-8 pl-2.5 text-xs font-semibold text-[#184E32] transition-colors focus:border-[#F472A6] focus:outline-none sm:min-h-[40px] sm:pl-3 sm:text-sm cursor-pointer"
            >
              {product.packages.map((pkg) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.label} — {formatRupiah(pkg.price)}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#184E32]/70"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Dashed Ticket Separator with Side Notches */}
      <div className="relative my-3.5 flex items-center" aria-hidden="true">
        <span
          className="absolute -left-[21px] h-4 w-4 rounded-full border-r-2 border-dashed bg-[#EDF7F0] sm:-left-[25px]"
          style={{ borderColor: theme.border }}
        />
        <div
          className="w-full border-t-2 border-dashed"
          style={{ borderColor: theme.divider }}
        />
        <span
          className="absolute -right-[21px] h-4 w-4 rounded-full border-l-2 border-dashed bg-[#FCEEF4] sm:-right-[25px]"
          style={{ borderColor: theme.border }}
        />
      </div>

      {/* Bottom Ticket Half: Colorful Price Tag + Chunky Add Button */}
      <div className="flex flex-col items-stretch gap-2 text-center">
        <div>
          <span className="mb-1 block text-[10px] font-bold text-[#184E32]/70 sm:text-[11px]">
            Harga Paket
          </span>
          <div
            style={{
              backgroundColor: theme.priceBg,
              color: theme.priceText,
            }}
            className="font-display mx-auto inline-flex min-w-[104px] items-center justify-center rounded-2xl px-3 py-1.5 text-sm font-extrabold shadow-xs tabular-nums sm:text-base"
          >
            {activePackage ? formatRupiah(activePackage.price) : "-"}
          </div>
        </div>

        <motion.button
          type="button"
          onClick={handleAdd}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
          animate={
            justAdded && !prefersReducedMotion
              ? { scale: [1, 1.09, 0.96, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 0.3 }}
          style={{
            backgroundColor: justAdded ? "#184E32" : theme.btnBg,
            borderColor: justAdded ? "#0F3320" : theme.btnBorder,
          }}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full border-2 px-3 py-2 text-xs font-extrabold text-white shadow-xs whitespace-nowrap shrink-0 transition-opacity hover:opacity-92 sm:text-sm cursor-pointer"
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4 shrink-0" />
              <span>Udah masuk!</span>
            </>
          ) : (
            <>
              <Plus className="h-4 w-4 shrink-0" />
              <span>Tambah</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.article>
  );
};
