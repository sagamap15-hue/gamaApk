# Gama & Abil Prems — Website Pricelist Aplikasi Premium

Website pricelist modern, responsif (mobile-first), dan ringan untuk **Gama & Abil Prems** (`@appremium.gamaak`), lengkap dengan keranjang belanja (`localStorage`) dan checkout otomatis ke WhatsApp.

## Struktur File Penting

- `src/data/products.js` — Semua data produk, paket, harga, dan konstanta nomor WhatsApp (`WHATSAPP_NUMBER`).
- `src/components/Navbar.tsx` — Navigasi sticky dengan badge keranjang.
- `src/components/Hero.tsx` — Bagian hero dengan CTA dan foto maskot berbingkai bunga.
- `src/components/ProductCard.tsx` — Kartu produk dengan dropdown pilih paket & tombol tambah.
- `src/components/CartDrawer.tsx` — Drawer/modal keranjang & tombol checkout WhatsApp.
- `src/components/FloatingDecor.tsx` — Animasi ringan love, bunga, dan bintang melayang.
- `src/components/Footer.tsx` — Footer `APPREMIUM.GAMAAK` & tautan kontak.

## Cara Mengubah Nomor WhatsApp & Harga Produk

1. Buka file `src/data/products.js`.
2. Nomor WhatsApp saat ini sudah terhubung ke `6289636218624` (`089636218624`), dan bisa diubah kapan saja di konstanta `WHATSAPP_NUMBER`.
3. Tambah atau ubah harga langsung pada array `PRODUCTS`.

## Cara Deploy ke Vercel

### Opsi 1: Via GitHub + Vercel Dashboard (Direkomendasikan)
1. Push repository ini ke GitHub.
2. Buka [vercel.com](https://vercel.com), klik **Add New → Project**, lalu pilih repository ini.
3. Pastikan pengaturan build berikut terdeteksi otomatis:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Klik **Deploy**.

### Opsi 2: Via Vercel CLI
```bash
npm install
npm run build
npx vercel --prod
```
