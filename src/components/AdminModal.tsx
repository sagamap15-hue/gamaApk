import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  X,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ShieldCheck,
  Database,
  Search,
  Save,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { type User } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from "firebase/firestore";
import {
  CATEGORIES,
  PRODUCTS as DEFAULT_PRODUCTS,
  formatRupiah,
} from "../data/products.js";
import {
  ADMIN_EMAILS,
  OperationType,
  db,
  handleFirestoreError,
  signInAdminWithGoogle,
  signOutAdmin,
  type ResolvedAuthInfo,
} from "../firebase";
import { Product } from "../types/cart";
import { BrandIcon, ICON_OPTIONS, CuteRibbon } from "./BrandIcons";

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  authInfo: ResolvedAuthInfo | null;
  isAdmin: boolean;
  authReady: boolean;
  products: Product[];
  firestoreProductIds: string[];
  initialEditProduct: Product | null;
  onRefreshProducts: () => Promise<void>;
}

interface PackageDraft {
  id: string;
  label: string;
  price: string;
}

const EDIT_CATEGORIES = CATEGORIES.filter((c) => c !== "Semua");

const COLOR_PRESETS = [
  { name: "Pink Pastel", bg: "#FFE3EC", text: "#D62865" },
  { name: "Hijau Sage", bg: "#DFF5E8", text: "#184E32" },
  { name: "Kuning Lemon", bg: "#FFF3D4", text: "#8C5600" },
  { name: "Biru Langit", bg: "#E6F2FC", text: "#1B4D7A" },
  { name: "Lilac Soft", bg: "#F3EBF9", text: "#4E2A70" },
  { name: "Peach Lembut", bg: "#FFECDF", text: "#963E18" },
];

function slugifyId(input: string, fallback = "apk"): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return cleaned || fallback;
}

export const AdminModal: React.FC<AdminModalProps> = ({
  isOpen,
  onClose,
  user,
  authInfo,
  isAdmin,
  authReady,
  products,
  firestoreProductIds,
  initialEditProduct,
  onRefreshProducts,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [view, setView] = useState<"list" | "form">("list");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState("Streaming");
  const [iconKey, setIconKey] = useState("generic");
  const [accentBg, setAccentBg] = useState("#FFE3EC");
  const [accentText, setAccentText] = useState("#D62865");
  const [sortOrder, setSortOrder] = useState("100");
  const [packages, setPackages] = useState<PackageDraft[]>([
    { id: "pkg-1", label: "1 bulan", price: "25000" },
  ]);

  const [busy, setBusy] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const isSeeded = firestoreProductIds.length > 0;
  const firestoreIdSet = useMemo(
    () => new Set(firestoreProductIds),
    [firestoreProductIds]
  );

  // Populate form when opening directly for edit from ProductCard
  useEffect(() => {
    if (!isOpen) return;
    setStatusMsg(null);
    setPendingDeleteId(null);
    if (initialEditProduct) {
      openEditForm(initialEditProduct);
    } else {
      setView("list");
      setEditingId(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialEditProduct]);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setSubtitle("");
    setCategory("Streaming");
    setIconKey("generic");
    setAccentBg("#FFE3EC");
    setAccentText("#D62865");
    setSortOrder(String((products.length + 1) * 10));
    setPackages([
      {
        id: `pkg-${Date.now().toString(36)}`,
        label: "1 bulan",
        price: "",
      },
    ]);
    setStatusMsg(null);
  };

  const openCreateForm = () => {
    resetForm();
    setView("form");
  };

  const openEditForm = (product: Product) => {
    setEditingId(product.id);
    setName(product.name);
    setSubtitle(product.subtitle);
    setCategory(
      EDIT_CATEGORIES.includes(product.category) ? product.category : "Lainnya"
    );
    setIconKey(product.iconKey || "generic");
    setAccentBg(
      /^#[0-9a-fA-F]{6}$/.test(product.accentBg) ? product.accentBg : "#FFE3EC"
    );
    setAccentText(
      /^#[0-9a-fA-F]{6}$/.test(product.accentText)
        ? product.accentText
        : "#D62865"
    );
    setSortOrder(String(product.sortOrder ?? 100));
    setPackages(
      product.packages.map((p) => ({
        id: p.id,
        label: p.label,
        price: String(p.price),
      }))
    );
    setStatusMsg(null);
    setView("form");
  };

  const handleLogin = async () => {
    setAuthBusy(true);
    setStatusMsg(null);
    try {
      await signInAdminWithGoogle();
    } catch (error) {
      const code =
        typeof error === "object" && error !== null && "code" in error
          ? String((error as { code?: unknown }).code)
          : "";
      const currentHost =
        typeof window !== "undefined" ? window.location.hostname : "";

      let msg = "Gagal login Google. Coba buka di Safari/Chrome biasa yaa.";
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        msg = "Login dibatalkan. Coba klik lagi yaa.";
      } else if (code === "auth/unauthorized-domain") {
        msg = `Domain "${currentHost}" belum diizinkan di Firebase Console (Authentication → Settings → Authorized domains). Tambahin dulu domain ini yaa!`;
      } else if (code === "auth/popup-blocked") {
        msg = "Popup login diblokir browser. Coba klik ikon Safari/Chrome di pojok bawah biar dibuka di browser utama yaa.";
      } else if (code === "auth/network-request-failed") {
        msg = "Koneksi lagi bermasalah. Cek internet terus coba lagi yaa.";
      } else if (code === "auth/operation-not-allowed") {
        msg = "Login Google belum diaktifkan di Firebase Console.";
      } else if (code) {
        msg = `Gagal login Google (${code}). Coba buka di Safari/Chrome utama yaa.`;
      }
      setStatusMsg({ type: "error", text: msg });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    setAuthBusy(true);
    setStatusMsg(null);
    try {
      await signOutAdmin();
      setView("list");
      setEditingId(null);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSeedDefaults = async () => {
    if (!user || !isAdmin) return;
    setBusy(true);
    setStatusMsg(null);
    try {
      const batch = writeBatch(db);
      (DEFAULT_PRODUCTS as Product[]).forEach((item, idx) => {
        const ref = doc(db, "products", item.id);
        batch.set(ref, {
          id: item.id,
          name: item.name.slice(0, 60),
          subtitle: item.subtitle.slice(0, 120),
          category: item.category,
          iconKey: item.iconKey,
          accentBg: item.accentBg,
          accentText: item.accentText,
          packages: item.packages.slice(0, 20).map((pkg) => ({
            id: pkg.id,
            label: pkg.label.slice(0, 60),
            price: Number(pkg.price),
          })),
          sortOrder: (idx + 1) * 10,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        });
      });
      await batch.commit();
      await onRefreshProducts();
      setStatusMsg({
        type: "success",
        text: "Berhasil! Semua 19 APK bawaan udah masuk database & siap diedit.",
      });
    } catch (error) {
      setStatusMsg({
        type: "error",
        text: "Gagal mengimpor APK bawaan. Cek koneksi atau izin admin.",
      });
      handleFirestoreError(error, OperationType.WRITE, "products");
    } finally {
      setBusy(false);
    }
  };

  const handleAddPackageRow = () => {
    if (packages.length >= 20) {
      setStatusMsg({ type: "error", text: "Maksimal 20 paket per APK yaa." });
      return;
    }
    setPackages((prev) => [
      ...prev,
      {
        id: `pkg-${Date.now().toString(36)}-${prev.length + 1}`,
        label: "",
        price: "",
      },
    ]);
  };

  const handleRemovePackageRow = (idx: number) => {
    if (packages.length <= 1) return;
    setPackages((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleUpdatePackage = (
    idx: number,
    field: "label" | "price",
    value: string
  ) => {
    setPackages((prev) =>
      prev.map((pkg, i) => (i === idx ? { ...pkg, [field]: value } : pkg))
    );
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;

    const cleanName = name.trim().slice(0, 60);
    const cleanSubtitle = subtitle.trim().slice(0, 120);
    const parsedOrder = Number(sortOrder);

    if (!cleanName) {
      setStatusMsg({ type: "error", text: "Nama APK wajib diisi yaa." });
      return;
    }
    if (!cleanSubtitle) {
      setStatusMsg({
        type: "error",
        text: "Deskripsi singkat APK wajib diisi yaa.",
      });
      return;
    }
    if (!EDIT_CATEGORIES.includes(category)) {
      setStatusMsg({ type: "error", text: "Pilih kategori yang valid yaa." });
      return;
    }
    if (Number.isNaN(parsedOrder) || parsedOrder < 0 || parsedOrder > 10000) {
      setStatusMsg({
        type: "error",
        text: "Urutan tampil harus angka 0 sampai 10000.",
      });
      return;
    }

    const cleanedPackages = packages.map((pkg, idx) => {
      const cleanLabel = pkg.label.trim().slice(0, 60);
      const numericPrice = Number(String(pkg.price).replace(/[^0-9]/g, ""));
      const cleanPkgId =
        pkg.id && /^[a-zA-Z0-9_\-]+$/.test(pkg.id)
          ? pkg.id.slice(0, 64)
          : `${slugifyId(cleanLabel, `p${idx + 1}`)}-${idx + 1}`;
      return {
        id: cleanPkgId,
        label: cleanLabel,
        price: numericPrice,
      };
    });

    if (
      cleanedPackages.length < 1 ||
      cleanedPackages.some(
        (p) => !p.label || Number.isNaN(p.price) || p.price < 0 || p.price > 10000000
      )
    ) {
      setStatusMsg({
        type: "error",
        text: "Pastikan setiap paket punya nama durasi & harga valid (0 - 10jt).",
      });
      return;
    }

    setBusy(true);
    setStatusMsg(null);

    const targetId =
      editingId ??
      `${slugifyId(cleanName, "apk")}-${Date.now().toString(36).slice(-4)}`;
    const existsInFirestore = editingId ? firestoreIdSet.has(editingId) : false;
    const docRef = doc(collection(db, "products"), targetId);

    try {
      if (editingId && existsInFirestore) {
        await updateDoc(docRef, {
          name: cleanName,
          subtitle: cleanSubtitle,
          category,
          iconKey,
          accentBg,
          accentText,
          packages: cleanedPackages,
          sortOrder: parsedOrder,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        });
      } else {
        await setDoc(docRef, {
          id: targetId,
          name: cleanName,
          subtitle: cleanSubtitle,
          category,
          iconKey,
          accentBg,
          accentText,
          packages: cleanedPackages,
          sortOrder: parsedOrder,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        });
      }
      await onRefreshProducts();
      setStatusMsg({
        type: "success",
        text: editingId
          ? `Perubahan "${cleanName}" berhasil disimpan!`
          : `APK baru "${cleanName}" berhasil ditambahkan!`,
      });
      setView("list");
      setEditingId(null);
    } catch (error) {
      setStatusMsg({
        type: "error",
        text: "Gagal menyimpan APK. Cek koneksi & pastiin login akun admin.",
      });
      handleFirestoreError(
        error,
        existsInFirestore ? OperationType.UPDATE : OperationType.CREATE,
        `products/${targetId}`
      );
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDelete = async (productId: string, productName: string) => {
    if (!user || !isAdmin) return;
    if (!firestoreIdSet.has(productId)) {
      setStatusMsg({
        type: "error",
        text: "Impor dulu APK bawaan ke database sebelum menghapusnya yaa.",
      });
      setPendingDeleteId(null);
      return;
    }

    setBusy(true);
    setStatusMsg(null);
    try {
      await deleteDoc(doc(db, "products", productId));
      await onRefreshProducts();
      setPendingDeleteId(null);
      setStatusMsg({
        type: "success",
        text: `"${productName}" berhasil dihapus dari pricelist.`,
      });
    } catch (error) {
      setStatusMsg({
        type: "error",
        text: "Gagal menghapus APK. Cek izin akun admin.",
      });
      handleFirestoreError(
        error,
        OperationType.DELETE,
        `products/${productId}`
      );
    } finally {
      setBusy(false);
    }
  };

  const filteredList = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q)
    );
  }, [products, searchTerm]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Panel Admin Lapak Gama & Abil"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#184E32]/45 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.95, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[32px] border-2 border-white bg-[#FFFDF8] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F4A6C8]/45 bg-gradient-to-r from-[#E3F6EA] via-[#FFFDF8] to-[#FCE7F1] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <CuteRibbon className="h-7 w-7 shrink-0" />
                <div>
                  <h2 className="font-display text-lg font-extrabold text-[#184E32]">
                    Panel Admin Pricelist
                  </h2>
                  <p className="text-[11px] font-semibold text-[#184E32]/70">
                    Khusus edit &amp; tambah APK — Lapak Gama &amp; Abil
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup panel admin"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#184E32] shadow-xs transition-colors hover:bg-[#FCE7F1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {/* Status Banner */}
              {statusMsg && (
                <div
                  role={statusMsg.type === "error" ? "alert" : "status"}
                  className={`mb-4 flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-bold ${
                    statusMsg.type === "error"
                      ? "border-[#F48CB5] bg-[#FFE6F0] text-[#9E2052]"
                      : "border-[#7AC99D] bg-[#E3F6EA] text-[#184E32]"
                  }`}
                >
                  {statusMsg.type === "error" ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6B43]" />
                  )}
                  <span>{statusMsg.text}</span>
                </div>
              )}

              {!authReady ? (
                <div className="flex flex-col items-center justify-center gap-2 py-12 text-center text-sm font-semibold text-[#184E32]/70">
                  <Loader2 className="h-6 w-6 animate-spin text-[#F472A6]" />
                  <span>Mengecek sesi login...</span>
                </div>
              ) : !user ? (
                /* Signed Out State */
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-[#E3F6EA] to-[#FCE7F1] shadow-xs">
                    <ShieldCheck className="h-7 w-7 text-[#184E32]" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-[#184E32]">
                    Masuk Sebagai Admin
                  </h3>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#184E32]/75 sm:text-sm">
                    Login pakai akun Google admin{" "}
                    <strong className="font-bold text-[#C93B76]">
                      lalagamaa77@gmail.com
                    </strong>{" "}
                    untuk menambah, mengubah harga, atau menghapus APK di
                    pricelist.
                  </p>

                  <button
                    type="button"
                    onClick={handleLogin}
                    disabled={authBusy}
                    className="mt-6 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-3xl bg-[#184E32] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#123c26] disabled:opacity-60 cursor-pointer"
                  >
                    {authBusy ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ShieldCheck className="h-4 w-4 text-[#95D5B2]" />
                    )}
                    <span>Masuk dengan Google</span>
                  </button>
                </div>
              ) : !isAdmin ? (
                /* Logged in with non-admin email */
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-3xl bg-[#FFE6F0] shadow-xs">
                    <AlertCircle className="h-7 w-7 text-[#D62865]" />
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#184E32]">
                    Akun Ini Bukan Admin
                  </h3>
                  <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#184E32]/80 sm:text-sm">
                    {authInfo?.email ? (
                      <>
                        Kamu login sebagai{" "}
                        <strong className="font-bold">{authInfo.email}</strong>
                        {!authInfo.emailVerified
                          ? " (email belum terverifikasi Google)"
                          : ""}
                        .
                      </>
                    ) : (
                      <>
                        Email Google tidak terbaca oleh sistem (mungkin pengaturan{" "}
                        <strong className="font-bold">
                          Multiple accounts per email
                        </strong>{" "}
                        di Firebase aktif atau izin email belum diberikan).
                      </>
                    )}{" "}
                    Akses edit pricelist dikunci khusus untuk{" "}
                    <strong className="font-bold text-[#C93B76]">
                      {ADMIN_EMAILS[0]}
                    </strong>
                    .
                  </p>
                  {!authInfo?.email && (
                    <p className="mt-2 max-w-xs rounded-2xl bg-[#FFF5F9] px-3 py-2 text-[11px] font-semibold text-[#9E2052]">
                      Cek Firebase Console → Authentication → Settings → User
                      account linking → pilih{" "}
                      <strong>Link accounts that use the same email</strong>, lalu
                      klik Keluar &amp; login ulang yaa!
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={authBusy}
                    className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-2xl border-2 border-[#F4A6C8] bg-white px-5 py-2 text-sm font-bold text-[#184E32] transition-colors hover:bg-[#FCE7F1] cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Keluar &amp; Ganti Akun</span>
                  </button>
                </div>
              ) : view === "form" ? (
                /* Add / Edit Product Form */
                <form onSubmit={handleSaveProduct} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setView("list");
                        setEditingId(null);
                        setStatusMsg(null);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#184E32]/80 hover:text-[#184E32] cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Kembali ke Daftar</span>
                    </button>
                    <span className="text-xs font-bold text-[#C93B76]">
                      {editingId ? "Edit APK" : "Tambah APK Baru"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="adm-name"
                        className="mb-1 block text-xs font-bold text-[#184E32]"
                      >
                        Nama APK *
                      </label>
                      <input
                        id="adm-name"
                        type="text"
                        maxLength={60}
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Misal: WeTV VIP"
                        className="min-h-[42px] w-full rounded-2xl border-2 border-[#95D5B2]/80 bg-white px-3.5 py-2 text-sm text-[#184E32] focus:border-[#F472A6] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-cat"
                        className="mb-1 block text-xs font-bold text-[#184E32]"
                      >
                        Kategori *
                      </label>
                      <select
                        id="adm-cat"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="min-h-[42px] w-full rounded-2xl border-2 border-[#95D5B2]/80 bg-white px-3.5 py-2 text-sm font-semibold text-[#184E32] focus:border-[#F472A6] focus:outline-none cursor-pointer"
                      >
                        {EDIT_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="adm-sub"
                        className="mb-1 block text-xs font-bold text-[#184E32]"
                      >
                        Deskripsi Singkat *
                      </label>
                      <input
                        id="adm-sub"
                        type="text"
                        maxLength={120}
                        required
                        value={subtitle}
                        onChange={(e) => setSubtitle(e.target.value)}
                        placeholder="Misal: VIP · Nonton drakor & anime no iklan"
                        className="min-h-[42px] w-full rounded-2xl border-2 border-[#95D5B2]/80 bg-white px-3.5 py-2 text-sm text-[#184E32] focus:border-[#F472A6] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-icon"
                        className="mb-1 block text-xs font-bold text-[#184E32]"
                      >
                        Ikon Logo
                      </label>
                      <div className="flex items-center gap-2">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#95D5B2] bg-white p-1.5">
                          <BrandIcon
                            iconKey={iconKey}
                            className="h-full w-full"
                          />
                        </div>
                        <select
                          id="adm-icon"
                          value={iconKey}
                          onChange={(e) => setIconKey(e.target.value)}
                          className="min-h-[42px] w-full rounded-2xl border-2 border-[#95D5B2]/80 bg-white px-3 py-2 text-sm font-semibold text-[#184E32] focus:border-[#F472A6] focus:outline-none cursor-pointer"
                        >
                          {ICON_OPTIONS.map((opt) => (
                            <option key={opt.key} value={opt.key}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="adm-order"
                        className="mb-1 block text-xs font-bold text-[#184E32]"
                      >
                        Urutan Tampil (kecil = duluan)
                      </label>
                      <input
                        id="adm-order"
                        type="number"
                        min={0}
                        max={10000}
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="min-h-[42px] w-full rounded-2xl border-2 border-[#95D5B2]/80 bg-white px-3.5 py-2 text-sm text-[#184E32] tabular-nums focus:border-[#F472A6] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Color Accent Presets */}
                  <div>
                    <span className="mb-1.5 block text-xs font-bold text-[#184E32]">
                      Warna Aksen Kartu
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {COLOR_PRESETS.map((preset) => {
                        const selected = accentBg === preset.bg;
                        return (
                          <button
                            key={preset.name}
                            type="button"
                            onClick={() => {
                              setAccentBg(preset.bg);
                              setAccentText(preset.text);
                            }}
                            style={{
                              backgroundColor: preset.bg,
                              color: preset.text,
                            }}
                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition-transform cursor-pointer ${
                              selected
                                ? "ring-2 ring-[#184E32] scale-105"
                                : "opacity-85 hover:opacity-100"
                            }`}
                          >
                            {preset.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dynamic Packages */}
                  <div className="rounded-3xl border-2 border-dashed border-[#F4A6C8] bg-[#FFF5F9] p-4">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-[#184E32]">
                        Daftar Paket &amp; Harga ({packages.length})
                      </span>
                      <button
                        type="button"
                        onClick={handleAddPackageRow}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#C93B76] shadow-xs hover:bg-[#FCE7F1] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Tambah Paket</span>
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      {packages.map((pkg, idx) => (
                        <div
                          key={pkg.id}
                          className="flex items-center gap-2"
                        >
                          <input
                            type="text"
                            maxLength={60}
                            required
                            value={pkg.label}
                            onChange={(e) =>
                              handleUpdatePackage(idx, "label", e.target.value)
                            }
                            placeholder="Label (mis: 1 bulan)"
                            aria-label={`Nama paket ${idx + 1}`}
                            className="min-h-[40px] flex-1 rounded-2xl border border-[#F4A6C8] bg-white px-3 text-xs font-semibold text-[#184E32] focus:border-[#184E32] focus:outline-none sm:text-sm"
                          />
                          <input
                            type="number"
                            min={0}
                            max={10000000}
                            required
                            value={pkg.price}
                            onChange={(e) =>
                              handleUpdatePackage(idx, "price", e.target.value)
                            }
                            placeholder="Harga (25000)"
                            aria-label={`Harga paket ${idx + 1}`}
                            className="min-h-[40px] w-28 rounded-2xl border border-[#95D5B2] bg-white px-3 text-xs font-bold text-[#184E32] tabular-nums focus:border-[#184E32] focus:outline-none sm:w-32 sm:text-sm"
                          />
                          {packages.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemovePackageRow(idx)}
                              aria-label={`Hapus paket ${idx + 1}`}
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#D62865] hover:bg-[#FFE6F0] cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-3xl bg-[#184E32] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#123c26] disabled:opacity-60 cursor-pointer"
                  >
                    {busy ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Save className="h-4 w-4 text-[#95D5B2]" />
                    )}
                    <span>
                      {editingId ? "Simpan Perubahan" : "Tambahkan ke Pricelist"}
                    </span>
                  </button>
                </form>
              ) : (
                /* Admin List View */
                <div className="space-y-4">
                  {/* Account Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#95D5B2]/80 bg-[#E3F6EA]/75 px-3.5 py-2.5 text-xs">
                    <div className="flex min-w-0 items-center gap-2 font-bold text-[#184E32]">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-[#1F6B43]" />
                      <span className="truncate">{authInfo?.email || user.email}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={authBusy}
                      className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#C93B76] shadow-xs hover:bg-[#FCE7F1] cursor-pointer"
                    >
                      <LogOut className="h-3 w-3" />
                      <span>Keluar</span>
                    </button>
                  </div>

                  {/* One-click Seed Banner if Firestore empty */}
                  {!isSeeded && (
                    <div className="rounded-3xl border-2 border-dashed border-[#F4A6C8] bg-[#FFF5F9] p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="font-display text-sm font-extrabold text-[#184E32]">
                            Database masih kosong nih!
                          </p>
                          <p className="mt-0.5 text-xs text-[#184E32]/75">
                            Klik sekali biar ke-19 APK bawaan langsung masuk
                            database &amp; gampang kamu edit/hapus kapan aja.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleSeedDefaults}
                          disabled={busy}
                          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-2xl bg-[#E63E7A] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#CE2E68] disabled:opacity-60 cursor-pointer"
                        >
                          {busy ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Database className="h-4 w-4" />
                          )}
                          <span>Impor 19 APK</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Search + Add New Button */}
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#184E32]/45" />
                      <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Cari APK untuk diedit..."
                        className="min-h-[42px] w-full rounded-2xl border border-[#95D5B2]/80 bg-white pr-3 pl-9 text-sm text-[#184E32] focus:border-[#F472A6] focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={openCreateForm}
                      className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-2xl bg-[#184E32] px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-[#123c26] sm:text-sm cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Tambah APK Baru</span>
                    </button>
                  </div>

                  {/* Product List */}
                  <div className="space-y-2">
                    {filteredList.map((product) => {
                      const inDb = firestoreIdSet.has(product.id);
                      const minPrice = Math.min(
                        ...product.packages.map((p) => p.price)
                      );
                      const isConfirming = pendingDeleteId === product.id;

                      return (
                        <div
                          key={product.id}
                          className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#95D5B2]/60 bg-white p-3 shadow-xs"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFFDF8] p-1.5 ring-1 ring-[#95D5B2]/60">
                              <BrandIcon
                                iconKey={product.iconKey}
                                className="h-full w-full"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-extrabold text-[#184E32]">
                                {product.name}
                              </p>
                              <p className="truncate text-[11px] font-semibold text-[#184E32]/65 tabular-nums">
                                {product.category} · {product.packages.length}{" "}
                                paket · mulai {formatRupiah(minPrice)}
                                {!inDb ? " · bawaan" : ""}
                              </p>
                            </div>
                          </div>

                          {isConfirming ? (
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-bold text-[#D62865]">
                                Yakin?
                              </span>
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() =>
                                  handleConfirmDelete(product.id, product.name)
                                }
                                className="rounded-xl bg-[#D62865] px-2.5 py-1.5 text-[11px] font-bold text-white cursor-pointer"
                              >
                                Hapus
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDeleteId(null)}
                                className="rounded-xl bg-[#E3F6EA] px-2.5 py-1.5 text-[11px] font-bold text-[#184E32] cursor-pointer"
                              >
                                Batal
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditForm(product)}
                                className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-[#95D5B2] bg-[#E3F6EA]/70 px-3 py-1 text-xs font-bold text-[#184E32] hover:bg-[#E3F6EA] cursor-pointer"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                <span>Edit</span>
                              </button>
                              {inDb && (
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(product.id)}
                                  aria-label={`Hapus ${product.name}`}
                                  className="flex h-[34px] w-[34px] items-center justify-center rounded-xl border border-[#F4A6C8] bg-[#FFE6F0]/70 text-[#D62865] hover:bg-[#FFE6F0] cursor-pointer"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
