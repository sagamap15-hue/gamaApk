import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Search,
  ShieldCheck,
  Zap,
  GraduationCap,
  HeartHandshake,
  ShoppingBag,
  ArrowRight,
  Instagram,
  Heart,
  Sparkles,
  X,
  BookOpen,
  ClipboardList,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { collection, getDocs, limit, query } from "firebase/firestore";
import {
  CATEGORIES,
  HIGHLIGHT_APPS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PRODUCTS,
  TWITTER_HANDLE,
  TWITTER_URL,
  formatRupiah,
} from "./data/products.js";
import { CartItem, Product } from "./types/cart";
import { FloatingDecor } from "./components/FloatingDecor";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProductCard } from "./components/ProductCard";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { TestimonialBoard } from "./components/TestimonialBoard";
import { WebOrderSection } from "./components/WebOrderSection";
import { AdminModal } from "./components/AdminModal";
import { BrandIcon, CuteFlower, CuteRibbon, CuteStar, CuteStrawberry } from "./components/BrandIcons";
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  resolveAuthInfo,
  type ResolvedAuthInfo,
} from "./firebase";

const CART_STORAGE_KEY = "gama_abil_prems_cart_v1";

// 4 Gambar Sule yang dikirim user (1 di Hero.tsx, 3 lagi di section bawah)
const SULE_EUY_IMAGE =
  "/assets/aistudio/temp_image_C9712C8F-9D4D-4579-8EC7-20CB93C3900F_5ddb919e.jpeg";
const SULE_JOSJIS_IMAGE =
  "/assets/aistudio/temp_image_93B61704-3D0C-4CF5-B6C6-DB8DDBC69EF6_de971ee2.jpeg";
const SULE_PRIKITIW_IMAGE =
  "/assets/aistudio/temp_image_06E0E82C-CE65-4478-BB8C-B9B3EDC94F32_df40ad2d.jpeg";

// Background utama dari user
const PAGE_BACKGROUND_IMAGE = "/assets/aistudio/IMG_9541_b751a16d.jpeg";

// Screenshot IG & Twitter/X
const INSTAGRAM_SCREENSHOT_IMAGE = "/assets/aistudio/IMG_9542_b228c419.png";
const TWITTER_SCREENSHOT_IMAGE = "/assets/aistudio/IMG_9543_d21bb75e.png";

const WHY_US = [
  {
    title: "Harga Pelajar",
    desc: "Mulai 4 ribuan aja udah bisa dapet akun pro. Ramah banget buat anak sekolah sama kuliahan.",
    icon: GraduationCap,
    bg: "#FFE4EF",
    color: "#D62865",
  },
  {
    title: "Full Garansi",
    desc: "Kalo tiba-tiba ke-logout atau kena hold, chat aja ya! Pasti aku bantu beresin sesuai durasi.",
    icon: ShieldCheck,
    bg: "#DFF5E8",
    color: "#184E32",
  },
  {
    title: "Sat-set Cepet",
    desc: "Open tiap hari kok! Habis transfer langsung diproses, gak pake nunggu lama-lama.",
    icon: Zap,
    bg: "#FFF3D4",
    color: "#9A6700",
  },
  {
    title: "Trusted Since 2023",
    desc: "Udah jalan dari 2023, banyak yang repeat order & buktinya numpuk di IG sama Twitter.",
    icon: HeartHandshake,
    bg: "#E6F2FC",
    color: "#1B4D7A",
  },
];

const ORDER_STEPS = [
  {
    step: "01",
    title: "Pilih paket",
    desc: "Scroll pricelist di atas, terus pilih aplikasi & durasi yang paling pas buat kamu.",
  },
  {
    step: "02",
    title: "Masukin keranjang",
    desc: "Klik tombol + Tambah. Mau gabung Netflix + Spotify + Canva sekaligus juga bisa banget.",
  },
  {
    step: "03",
    title: "Checkout ke WA",
    desc: "Klik Checkout via WhatsApp, nanti rincian orderannya otomatis ketulis rapi di chat.",
  },
];

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartShakeKey, setCartShakeKey] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [activeBottomTab, setActiveBottomTab] = useState<"pricelist" | "order" | "testi">("pricelist");
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authInfo, setAuthInfo] = useState<ResolvedAuthInfo | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [firestoreProducts, setFirestoreProducts] = useState<Product[]>([]);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const isAdmin = Boolean(authInfo?.isAdmin);

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setAuthUser(currentUser);
      if (!currentUser) {
        if (active) {
          setAuthInfo(null);
          setAuthReady(true);
        }
        return;
      }
      const info = await resolveAuthInfo(currentUser);
      if (active) {
        setAuthInfo(info);
        setAuthReady(true);
      }
    });
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const loadProductsFromFirestore = useCallback(async () => {
    try {
      const q = query(collection(db, "products"), limit(100));
      const snap = await getDocs(q);
      const items: Product[] = snap.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: typeof data.id === "string" ? data.id : docSnap.id,
          name: typeof data.name === "string" ? data.name : "APK Premium",
          subtitle: typeof data.subtitle === "string" ? data.subtitle : "",
          category: typeof data.category === "string" ? data.category : "Lainnya",
          iconKey: typeof data.iconKey === "string" ? data.iconKey : "generic",
          accentBg: typeof data.accentBg === "string" ? data.accentBg : "#FFE3EC",
          accentText:
            typeof data.accentText === "string" ? data.accentText : "#D62865",
          packages: Array.isArray(data.packages) ? data.packages : [],
          sortOrder: typeof data.sortOrder === "number" ? data.sortOrder : 999,
        };
      });
      items.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
      setFirestoreProducts(items);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, "products");
      } catch {
        // Keep built-in pricelist fallback visible if Firestore read fails
      }
    }
  }, []);

  useEffect(() => {
    void loadProductsFromFirestore();
  }, [loadProductsFromFirestore]);

  const activeProducts: Product[] =
    firestoreProducts.length > 0 ? firestoreProducts : (PRODUCTS as Product[]);

  const firestoreProductIds = useMemo(
    () => firestoreProducts.map((p) => p.id),
    [firestoreProducts]
  );

  const openAdminManager = () => {
    setEditingProduct(null);
    setIsAdminModalOpen(true);
  };

  const openAdminEdit = (product: Product) => {
    setEditingProduct(product);
    setIsAdminModalOpen(true);
  };

  const scrollCarousel = (direction: "left" | "right") => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 260);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const scrollToSection = (tab: "pricelist" | "order" | "testi") => {
    setActiveBottomTab(tab);
    const target = document.getElementById(tab);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const markError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage write errors
    }
  }, [cartItems]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeProducts.filter((product) => {
      const matchesCategory =
        activeCategory === "Semua" || product.category === activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.packages.some((pkg) => pkg.label.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [activeProducts, searchQuery, activeCategory]);

  const handleAddToCart = (product: Product, packageId: string) => {
    const pkg = product.packages.find((p) => p.id === packageId);
    if (!pkg) return;

    const itemKey = `${product.id}::${pkg.id}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          productId: product.id,
          productName: product.name,
          packageId: pkg.id,
          packageLabel: pkg.label,
          price: pkg.price,
          iconKey: product.iconKey,
          quantity: 1,
        },
      ];
    });
    setCartShakeKey((k) => k + 1);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleHighlightClick = (appName: string, category: string) => {
    setActiveCategory(category);
    setSearchQuery(appName);
    const el = document.getElementById("pricelist");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FAFCC7] text-[#184E32]">
      {/* Fixed Custom Background Image (mobile-safe, avoids background-attachment: fixed bugs) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={PAGE_BACKGROUND_IMAGE}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        {/* Very subtle translucent veil so foreground text stays super legible */}
        <div className="absolute inset-0 bg-[#FFFDF2]/15" />
      </div>

      {/* Floating Hearts & Flowers Background */}
      <FloatingDecor />

      {/* Sticky Top Navbar */}
      <Navbar
        cartCount={totalCount}
        cartShakeKey={cartShakeKey}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="relative z-10">
        {/* 1. Hero Section (includes Sule #1: "yes, and?") */}
        <Hero />

        {/* 2. Highlight Produk Strip */}
        <section
          aria-label="Highlight aplikasi populer"
          className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8"
        >
          <div className="glass-card rounded-3xl border-2 border-[#95D5B2]/50 p-4 shadow-xs sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CuteStar className="h-5 w-5 shrink-0" color="#FF5C97" />
                <h2 className="font-display text-sm font-bold text-[#184E32] sm:text-base">
                  Aplikasi yang Paling Sering Dijajanin
                </h2>
              </div>
              <span className="hidden text-xs font-medium text-[#184E32]/65 sm:inline">
                Tap ikon buat langsung cari
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2.5 sm:grid-cols-10 sm:gap-3">
              {HIGHLIGHT_APPS.map((app) => (
                <motion.button
                  key={app.id}
                  type="button"
                  onClick={() => handleHighlightClick(app.name, app.category)}
                  whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.04 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                  className="group flex flex-col items-center gap-1.5 rounded-2xl p-1.5 text-center transition-colors hover:bg-[#FFE4EF]/75 cursor-pointer"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white p-1.5 shadow-xs ring-1 ring-[#95D5B2]/60 sm:h-11 sm:w-11">
                    <BrandIcon iconKey={app.iconKey} className="h-full w-full" />
                  </div>
                  <span className="w-full truncate text-[11px] font-semibold text-[#184E32]/85 group-hover:text-[#184E32]">
                    {app.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Pricelist Section (Core) - Soft Green & Soft Pink Theme */}
        <section
          id="pricelist"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12"
        >
          <div className="relative rounded-[32px] border-2 border-[#9FD7B6]/75 bg-gradient-to-br from-[#E3F6EA]/90 via-white/80 to-[#FCE7F1]/90 p-4 shadow-lg shadow-[#184E32]/8 backdrop-blur-md sm:p-8">
            {/* Animated Strawberry Sticker Top-Left */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -8, 0], rotate: [-12, 10, -12] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-5 -left-3 z-20"
              aria-hidden="true"
            >
              <CuteStrawberry className="h-11 w-11 drop-shadow-sm sm:h-12 sm:w-12" />
            </motion.div>

            {/* Animated Strawberry Sticker Top-Right */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -7, 0], rotate: [10, -12, 10] }
              }
              transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="pointer-events-none absolute -top-5 -right-3 z-20"
              aria-hidden="true"
            >
              <CuteStrawberry className="h-10 w-10 drop-shadow-sm sm:h-12 sm:w-12" />
            </motion.div>

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <div className="mb-1.5 flex items-center gap-2 text-xs font-bold text-[#D64D86] sm:text-sm">
                  <CuteFlower
                    className="h-5 w-5 shrink-0"
                    petalColor="#F472A6"
                    centerColor="#FDE68A"
                  />
                  <span>Pricelist Lengkap</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#1F5C3A]">Update Terbaru</span>
                </div>
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-balance text-2xl font-extrabold text-[#184E32] sm:text-3xl">
                    Mau Jajan App Apa Hari Ini?
                  </h2>
                  <motion.span
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { rotate: [-8, 12, -8], scale: [1, 1.08, 1] }
                    }
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    className="inline-flex shrink-0"
                    aria-hidden="true"
                  >
                    <CuteStrawberry className="h-8 w-8 sm:h-9 sm:w-9" />
                  </motion.span>
                </div>
              </div>

              {/* Search Input */}
              <div className="relative w-full md:w-80">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#184E32]/55"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari aplikasi premium..."
                  aria-label="Cari aplikasi premium"
                  className="min-h-[44px] w-full rounded-3xl border-2 border-[#95D5B2]/80 bg-white/95 py-2.5 pr-10 pl-10 text-sm text-[#184E32] shadow-xs placeholder:text-[#184E32]/45 focus:border-[#F472A6] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Hapus pencarian"
                    className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#184E32]/60 hover:bg-[#FCE7F1] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter kategori aplikasi"
              className="mt-5 flex items-center gap-2 overflow-x-auto pb-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[40px] rounded-2xl px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-all sm:text-sm cursor-pointer ${
                      isActive
                        ? "bg-[#2C7A50] text-white shadow-sm"
                        : "border border-[#F6B3D0]/85 bg-white/90 text-[#184E32]/85 hover:bg-[#FCE7F1] hover:text-[#184E32]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}

              {(searchQuery || activeCategory !== "Semua") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("Semua");
                  }}
                  className="min-h-[40px] px-3 py-2 text-xs font-bold text-[#D64D86] underline-offset-2 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Subtle Admin Quick Action Bar (only visible when signed in as admin) */}
            {isAdmin && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-dashed border-[#1F6B43]/50 bg-white/90 px-4 py-2.5 text-xs shadow-xs">
                <div className="flex items-center gap-2 font-bold text-[#184E32]">
                  <ShieldCheck className="h-4 w-4 text-[#1F6B43]" />
                  <span>Mode Admin aktif ({authInfo?.email || authUser?.email})</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={openAdminManager}
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-full bg-[#184E32] px-3.5 py-1 text-xs font-bold text-white hover:bg-[#123c26] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah / Kelola APK</span>
                  </button>
                </div>
              </div>
            )}

            {/* Landscape Horizontal Swipeable Pricelist Carousel */}
            {filteredProducts.length > 0 ? (
              <div className="relative mt-6">
                <div className="mb-3 flex items-center justify-between gap-2 px-1">
                  <span className="text-xs font-bold text-[#184E32]/75">
                    Geser ke samping buat lihat semua paket ({filteredProducts.length}) →
                  </span>
                  <div className="hidden items-center gap-2 sm:flex">
                    <button
                      type="button"
                      onClick={() => scrollCarousel("left")}
                      aria-label="Geser pricelist ke kiri"
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#95D5B2] bg-white text-[#184E32] shadow-xs transition-colors hover:bg-[#E3F6EA] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollCarousel("right")}
                      aria-label="Geser pricelist ke kanan"
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F4A6C8] bg-white text-[#184E32] shadow-xs transition-colors hover:bg-[#FCE7F1] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div
                  ref={carouselRef}
                  className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pt-4 pb-5"
                >
                  {filteredProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="w-[248px] shrink-0 snap-start sm:w-[272px]"
                    >
                      <ProductCard
                        product={product}
                        index={index}
                        onAddToCart={handleAddToCart}
                        isAdmin={isAdmin}
                        onEditProduct={openAdminEdit}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="glass-card mt-8 flex flex-col items-center justify-center rounded-3xl border-2 border-[#95D5B2]/50 p-8 text-center">
                <CuteFlower
                  className="h-12 w-12"
                  petalColor="#F472A6"
                  centerColor="#FDE68A"
                />
                <h3 className="font-display mt-3 text-base font-bold text-[#184E32]">
                  Waduh, app-nya gak ketemu nih
                </h3>
                <p className="mt-1 text-xs text-[#184E32]/75 sm:text-sm">
                  Coba cek kata kunci lain atau lihat semua kategori yaa.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("Semua");
                  }}
                  className="mt-4 min-h-[42px] rounded-2xl bg-[#184E32] px-5 py-2 text-xs font-bold text-white hover:bg-[#123c26] cursor-pointer"
                >
                  Lihat Semua App
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 4. Kenapa Kami Section + Sule #2 ("menuju 2027 yang josjis dan prikitiw") */}
        <section
          id="kenapa-kami"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12"
        >
          <div className="mb-6 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold text-[#FF5C97] sm:text-sm">
                Biar gak ragu sebelum checkout
              </span>
              <h2 className="font-display text-balance text-2xl font-extrabold text-[#184E32] sm:text-3xl">
                Kenapa Jajan di Gama &amp; Abil?
              </h2>
            </div>
            <p className="text-xs font-medium text-[#184E32]/75 sm:text-sm">
              Murah boleh, tapi tetep aman &amp; garansi jelas
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* 4 Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {WHY_US.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.06 }}
                    className="glass-card rounded-3xl border-2 border-[#95D5B2]/45 p-5 shadow-xs"
                  >
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{ backgroundColor: item.bg, color: item.color }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display mt-3.5 text-base font-bold text-[#184E32]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#184E32]/75">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Sule #2 Card ("menuju 2027 yang josjis dan prikitiw") */}
            <div className="flex justify-center lg:col-span-4">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="w-full max-w-[320px]"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -7, 0], rotate: [-1.2, 1.2, -1.2] }
                  }
                  transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
                  className="relative rounded-3xl border-4 border-white bg-gradient-to-br from-[#FFE4EF] via-white to-[#B7E4C7]/60 p-3 shadow-lg shadow-[#184E32]/10"
                >
                  <div
                    className="absolute -top-3 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rotate-2 rounded-md bg-[#FF8FB8]/75 opacity-90"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -top-4 -right-3 z-20"
                    aria-hidden="true"
                  >
                    <CuteFlower
                      className="h-8 w-8 drop-shadow-sm"
                      petalColor="#FF5C97"
                      centerColor="#FDE68A"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute -bottom-3 -left-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#FFE4EF] shadow-sm"
                    aria-hidden="true"
                  >
                    <Heart className="h-4 w-4 fill-[#FF5C97] text-[#FF5C97]" />
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#FFE4EF]">
                    {!imgErrors.josjis ? (
                      <img
                        src={SULE_JOSJIS_IMAGE}
                        alt="Mascot menuju 2027 yang josjis dan prikitiw"
                        referrerPolicy="no-referrer"
                        onError={() => markError("josjis")}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#FFE4EF] p-6 text-center">
                        <Sparkles className="h-7 w-7 text-[#FF5C97]" />
                        <span className="font-display text-xs font-bold text-[#184E32]">
                          Menuju 2027 Josjis!
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1.5 text-xs font-semibold text-[#184E32]">
                    <span>vibes tiap hari</span>
                    <span className="text-[#FF5C97]">josjis &amp; prikitiw ✨</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. Cara Order Section (3 Langkah + Sule #3 "kalo yang lain bisa, yaudah congrats deh") */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="rounded-3xl border-2 border-[#95D5B2]/55 bg-gradient-to-br from-[#FFE4EF]/70 via-white/85 to-[#B7E4C7]/45 p-5 shadow-xs sm:p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="mb-6 flex items-center gap-2.5">
                  <CuteRibbon className="h-8 w-8 shrink-0" />
                  <div>
                    <h2 className="font-display text-2xl font-extrabold text-[#184E32] sm:text-3xl">
                      Cara Ordernya Gampang Pol
                    </h2>
                    <p className="text-xs font-medium text-[#184E32]/75 sm:text-sm">
                      Gak sampe semenit udah beres
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {ORDER_STEPS.map((step, idx) => (
                    <motion.div
                      key={step.step}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: idx * 0.08 }}
                      className="relative flex flex-col justify-between rounded-3xl border-2 border-white bg-white/90 p-4 shadow-xs sm:p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-display text-2xl font-extrabold text-[#FF5C97] tabular-nums">
                            {step.step}
                          </span>
                          {idx < ORDER_STEPS.length - 1 && (
                            <ArrowRight
                              className="hidden h-4 w-4 text-[#95D5B2] sm:block"
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <h3 className="font-display mt-2 text-base font-bold text-[#184E32]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#184E32]/75 sm:text-sm">
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Sule #3 Card ("kalo yang lain bisa, yaudah congrats deh... prikitiiwwww") */}
              <div className="flex justify-center lg:col-span-4">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="w-full max-w-[300px]"
                >
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [0, -6, 0], rotate: [1.4, -1.2, 1.4] }
                    }
                    transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                    className="relative rounded-3xl border-4 border-white bg-gradient-to-br from-[#B7E4C7]/55 via-white to-[#FFE4EF] p-3 shadow-lg shadow-[#FF5C97]/15"
                  >
                    <div
                      className="pointer-events-none absolute -top-4 -left-3 z-20"
                      aria-hidden="true"
                    >
                      <CuteFlower
                        className="h-8 w-8 drop-shadow-sm"
                        petalColor="#95D5B2"
                        centerColor="#FFF9F7"
                      />
                    </div>
                    <div
                      className="pointer-events-none absolute -right-2 -bottom-3 z-20"
                      aria-hidden="true"
                    >
                      <CuteStar className="h-6 w-6 drop-shadow-xs" color="#FBBF24" />
                    </div>

                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#FFE4EF]">
                      {!imgErrors.prikitiw ? (
                        <img
                          src={SULE_PRIKITIW_IMAGE}
                          alt="Mascot kalo yang lain bisa yaudah congrats deh prikitiiwwww"
                          referrerPolicy="no-referrer"
                          onError={() => markError("prikitiw")}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#FFE4EF] p-6 text-center">
                          <Sparkles className="h-7 w-7 text-[#FF5C97]" />
                          <span className="font-display text-xs font-bold text-[#184E32]">
                            Prikitiiwwww ✨
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between px-1.5 text-xs font-semibold text-[#184E32]">
                      <span>auto sat-set</span>
                      <span className="text-[#FF5C97]">prikitiiwwww 🦋</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Testimoni, Screenshot Instagram + Twitter/X, & Sule #4 ("euy") */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold text-[#FF5C97] sm:text-sm">
                Biar makin yakin, cek IG &amp; X aku yaa
              </span>
              <h2 className="font-display text-balance text-2xl font-extrabold text-[#184E32] sm:text-3xl">
                Testimoni &amp; Sosmed Resmi
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-2xl border-2 border-[#FF5C97]/60 bg-white px-4 py-2 text-xs font-bold text-[#184E32] transition-colors hover:bg-[#FFE4EF] sm:text-sm"
              >
                <Instagram className="h-4 w-4 text-[#FF5C97]" />
                <span>@{INSTAGRAM_HANDLE}</span>
              </a>

              <a
                href={TWITTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-2xl border-2 border-[#95D5B2]/80 bg-white px-4 py-2 text-xs font-bold text-[#184E32] transition-colors hover:bg-[#DFF5E8] sm:text-sm"
              >
                <span className="font-display text-sm font-extrabold">𝕏</span>
                <span>@{TWITTER_HANDLE}</span>
              </a>
            </div>
          </div>

          {/* Row 1: Instagram Screenshot + Twitter/X Screenshot + Sule #4 ("euy") */}
          <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-3">
            {/* Instagram Screenshot Card */}
            <motion.a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="glass-card flex flex-col justify-between rounded-3xl border-2 border-[#FF5C97]/40 p-3.5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-2.5 flex items-center justify-between px-1 text-xs font-bold text-[#184E32]">
                <span className="flex items-center gap-1.5">
                  <Instagram className="h-4 w-4 text-[#FF5C97]" />
                  Instagram · @{INSTAGRAM_HANDLE}
                </span>
                <span className="text-[11px] text-[#FF5C97]">Buka IG →</span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#95D5B2]/40 bg-[#121212]">
                {!imgErrors.ig ? (
                  <img
                    src={INSTAGRAM_SCREENSHOT_IMAGE}
                    alt="Screenshot profil Instagram resmi appremium.gamaak"
                    referrerPolicy="no-referrer"
                    onError={() => markError("ig")}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[9/16] flex-col items-center justify-center gap-2 bg-[#FFE4EF] p-6 text-center">
                    <Instagram className="h-8 w-8 text-[#FF5C97]" />
                    <span className="font-display text-sm font-bold text-[#184E32]">
                      @{INSTAGRAM_HANDLE}
                    </span>
                  </div>
                )}
              </div>
            </motion.a>

            {/* Twitter / X Screenshot Card */}
            <motion.a
              href={TWITTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="glass-card flex flex-col justify-between rounded-3xl border-2 border-[#95D5B2]/60 p-3.5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-2.5 flex items-center justify-between px-1 text-xs font-bold text-[#184E32]">
                <span className="flex items-center gap-1.5">
                  <span className="font-display text-sm font-extrabold">𝕏</span>
                  Twitter/X · @{TWITTER_HANDLE}
                </span>
                <span className="text-[11px] text-[#184E32]/75">Buka X →</span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#95D5B2]/40 bg-[#000000]">
                {!imgErrors.twitter ? (
                  <img
                    src={TWITTER_SCREENSHOT_IMAGE}
                    alt="Screenshot profil Twitter X resmi abilprems"
                    referrerPolicy="no-referrer"
                    onError={() => markError("twitter")}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[9/16] flex-col items-center justify-center gap-2 bg-[#DFF5E8] p-6 text-center">
                    <span className="font-display text-2xl font-extrabold text-[#184E32]">
                      𝕏
                    </span>
                    <span className="font-display text-sm font-bold text-[#184E32]">
                      @{TWITTER_HANDLE}
                    </span>
                  </div>
                )}
              </div>
            </motion.a>

            {/* Right Column: Sule #4 ("euy") */}
            <div className="flex flex-col justify-center gap-4">
              {/* Sule #4 ("euy") Frame */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -6, 0], rotate: [1.2, -1.2, 1.2] }
                  }
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative rounded-3xl border-4 border-white bg-gradient-to-br from-[#B7E4C7]/65 via-white to-[#FCE7F1] p-3 shadow-lg shadow-[#184E32]/10"
                >
                  <div
                    className="pointer-events-none absolute -top-4 -left-3 z-20"
                    aria-hidden="true"
                  >
                    <CuteFlower
                      className="h-9 w-9 drop-shadow-sm"
                      petalColor="#F472A6"
                      centerColor="#FFF9F7"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute -right-3 -bottom-3 z-20"
                    aria-hidden="true"
                  >
                    <CuteFlower
                      className="h-8 w-8 drop-shadow-sm"
                      petalColor="#95D5B2"
                      centerColor="#FDE68A"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute -top-3 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-[#FCE7F1] shadow-sm"
                    aria-hidden="true"
                  >
                    <Heart className="h-4 w-4 fill-[#F472A6] text-[#F472A6]" />
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#FCE7F1]">
                    {!imgErrors.euy ? (
                      <img
                        src={SULE_EUY_IMAGE}
                        alt="Mascot Gama & Abil Prems euy dengan bunga teratai"
                        referrerPolicy="no-referrer"
                        onError={() => markError("euy")}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#FCE7F1] p-6 text-center">
                        <Sparkles className="h-8 w-8 text-[#F472A6]" />
                        <span className="font-display text-sm font-bold text-[#184E32]">
                          Trusted Since 2023
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between px-1.5 text-xs font-semibold text-[#184E32]">
                    <span>Trusted &amp; Bergaransi</span>
                    <span className="text-[#F472A6]">euy 🌸</span>
                  </div>
                </motion.div>
              </motion.div>

              <div className="glass-card rounded-3xl border-2 border-[#9FD7B6]/60 p-4 text-center shadow-xs">
                <p className="font-display text-sm font-extrabold text-[#184E32]">
                  Udah pernah order?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#184E32]/75">
                  Yuk tinggalin ulasan testi kamu di kolom bawah biar makin banyak yang percaya!
                </p>
              </div>
            </div>
          </div>

          {/* Row 2: Interactive Testimonial Submission Form & Saved Reviews */}
          <TestimonialBoard />
        </section>

        {/* 7. Dedicated Web Order Section */}
        <WebOrderSection />
      </main>

      {/* Footer */}
      <Footer isAdmin={isAdmin} onOpenAdmin={openAdminManager} />

      {/* Compact Floating Cart Pill (shown above bottom bar when cart has items) */}
      {totalCount > 0 && (
        <div className="pointer-events-none fixed right-0 bottom-[74px] left-0 z-40 flex justify-center px-3">
          <motion.button
            key={cartShakeKey}
            type="button"
            onClick={() => setIsCartOpen(true)}
            initial={{ opacity: 0, y: 12 }}
            animate={
              cartShakeKey > 0 && !prefersReducedMotion
                ? {
                    opacity: 1,
                    y: 0,
                    x: [0, -6, 6, -4, 4, 0],
                    scale: [1, 1.04, 1],
                  }
                : { opacity: 1, y: 0, x: 0, scale: 1 }
            }
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex min-h-[44px] w-full max-w-sm items-center justify-between gap-3 rounded-full border border-white/70 bg-[#184E32]/95 px-4 py-2 text-white shadow-lg shadow-[#184E32]/25 backdrop-blur-md transition-colors hover:bg-[#123c26] cursor-pointer"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F472A6] text-white">
                <ShoppingBag className="h-3.5 w-3.5" />
              </span>
              <span className="truncate text-xs font-bold tabular-nums">
                Keranjang • {totalCount} item • {formatRupiah(totalPrice)}
              </span>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-[#FCE7F1]">
              <span>Buka</span>
              <ArrowRight className="h-3 w-3" />
            </span>
          </motion.button>
        </div>
      )}

      {/* Fixed 3-Tab Bottom Bar matching reference: Pricelist | Order | Testi */}
      <nav
        aria-label="Menu cepat bawah"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#F4A6C8]/50 bg-[#FFFDF8]/95 backdrop-blur-md shadow-[0_-6px_20px_-8px_rgba(24,78,50,0.12)]"
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-3 items-center px-2">
          <button
            type="button"
            onClick={() => scrollToSection("pricelist")}
            className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors cursor-pointer ${
              activeBottomTab === "pricelist"
                ? "text-[#C93B76]"
                : "text-[#6E5460] hover:text-[#184E32]"
            }`}
          >
            <BookOpen className="h-5 w-5" strokeWidth={activeBottomTab === "pricelist" ? 2.4 : 1.9} />
            <span className="text-[11px] font-bold">Pricelist</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("order")}
            className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors cursor-pointer ${
              activeBottomTab === "order"
                ? "text-[#C93B76]"
                : "text-[#6E5460] hover:text-[#184E32]"
            }`}
          >
            <ClipboardList className="h-5 w-5" strokeWidth={activeBottomTab === "order" ? 2.4 : 1.9} />
            <span className="text-[11px] font-bold">Order</span>
          </button>

          <button
            type="button"
            onClick={() => scrollToSection("testi")}
            className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors cursor-pointer ${
              activeBottomTab === "testi"
                ? "text-[#C93B76]"
                : "text-[#6E5460] hover:text-[#184E32]"
            }`}
          >
            <Heart
              className={`h-5 w-5 ${
                activeBottomTab === "testi" ? "fill-[#F472A6]/25" : ""
              }`}
              strokeWidth={activeBottomTab === "testi" ? 2.4 : 1.9}
            />
            <span className="text-[11px] font-bold">Testi</span>
          </button>
        </div>
      </nav>

      {/* Cart Drawer / Modal */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Admin Management Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={() => {
          setIsAdminModalOpen(false);
          setEditingProduct(null);
        }}
        user={authUser}
        authInfo={authInfo}
        isAdmin={isAdmin}
        authReady={authReady}
        products={activeProducts}
        firestoreProductIds={firestoreProductIds}
        initialEditProduct={editingProduct}
        onRefreshProducts={loadProductsFromFirestore}
      />
    </div>
  );
}
