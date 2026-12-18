import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus, Check, ChevronDown } from "lucide-react";
import { Product } from "../types/cart";
import { formatRupiah } from "../data/products.js";
import { BrandIcon } from "./BrandIcons";

interface ProductCardProps {
  product: Product;
  index: number;
  onAddToCart: (product: Product, packageId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  onAddToCart,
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
          : { y: -4, transition: { duration: 0.18 } }
      }
      className="glass-card flex h-full flex-col justify-between rounded-3xl border-2 border-[#95D5B2]/45 p-3 shadow-sm transition-all hover:border-[#FF5C97]/50 hover:shadow-md hover:shadow-[#FF5C97]/15 sm:p-5"
    >
      <div>
        {/* Card Header: App Icon + Category */}
        <div className="flex items-start justify-between gap-2">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl p-1.5 shadow-2xs sm:h-12 sm:w-12"
            style={{ backgroundColor: product.accentBg }}
          >
            <BrandIcon iconKey={product.iconKey} className="h-full w-full" />
          </div>

          <span className="text-right text-[11px] font-semibold text-[#184E32]/65 sm:text-xs">
            {product.category}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="font-display mt-3 line-clamp-2 min-h-[2.4rem] text-sm font-bold leading-snug text-[#184E32] sm:min-h-[2.75rem] sm:text-base">
          {product.name}
        </h3>
        <p className="mt-0.5 truncate text-[11px] text-[#184E32]/70 sm:text-xs">
          {product.subtitle}
        </p>

        {/* Package Selector Dropdown */}
        <div className="mt-3">
          <label
            htmlFor={`pkg-${product.id}`}
            className="mb-1 block text-[11px] font-semibold text-[#184E32]/75"
          >
            Pilih Paket
          </label>
          <div className="relative">
            <select
              id={`pkg-${product.id}`}
              value={activePackage?.id ?? ""}
              onChange={(e) => setSelectedPkgId(e.target.value)}
              className="min-h-[40px] w-full appearance-none rounded-2xl border border-[#95D5B2]/70 bg-[#FFF9F7] py-2 pr-8 pl-3 text-xs font-semibold text-[#184E32] transition-colors focus:border-[#FF5C97] focus:outline-none sm:text-sm cursor-pointer"
            >
              {product.packages.map((pkg) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.label} — {formatRupiah(pkg.price)}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#184E32]/65"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Price + Add Button */}
      <div className="mt-4 flex flex-col gap-2.5 border-t border-[#95D5B2]/35 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="block text-[10px] font-medium text-[#184E32]/60 sm:text-[11px]">
            Harganya
          </span>
          <span className="font-display text-base font-extrabold text-[#184E32] tabular-nums sm:text-lg">
            {activePackage ? formatRupiah(activePackage.price) : "-"}
          </span>
        </div>

        <motion.button
          type="button"
          onClick={handleAdd}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
          animate={
            justAdded && !prefersReducedMotion
              ? { scale: [1, 1.12, 0.96, 1] }
              : { scale: 1 }
          }
          transition={{ duration: 0.3 }}
          className={`inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors sm:w-auto sm:text-sm cursor-pointer ${
            justAdded
              ? "bg-[#184E32] text-white"
              : "bg-[#FF5C97] text-white shadow-xs shadow-[#FF5C97]/30 hover:bg-[#eb4683]"
          }`}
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
