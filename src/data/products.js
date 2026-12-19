/**
 * ============================================================================
 * DATA PRODUK & KONFIGURASI TOKO "GAMA & ABIL PREMS"
 * ============================================================================
 * Nomor WhatsApp admin: 089636218624 -> format wa.me = 6289636218624
 */

export const WHATSAPP_NUMBER = "6289636218624";
export const WHATSAPP_DISPLAY = "0896-3621-8624";
export const INSTAGRAM_HANDLE = "appremium.gamaak";
export const INSTAGRAM_URL =
  "https://www.instagram.com/appremium.gamaak?evlk=MXdnaWxhZHBxZDdhcA==";
export const TWITTER_HANDLE = "abilprems";
export const TWITTER_URL = "https://x.com/abilprems";

export const CATEGORIES = [
  "Semua",
  "Streaming",
  "Musik",
  "Desain/Edit",
  "AI",
  "Lainnya",
];

/**
 * Daftar highlight aplikasi untuk strip showcase di halaman utama.
 */
export const HIGHLIGHT_APPS = [
  { id: "netflix", name: "Netflix", iconKey: "netflix", category: "Streaming" },
  { id: "spotify", name: "Spotify", iconKey: "spotify", category: "Musik" },
  { id: "youtube", name: "YouTube", iconKey: "youtube", category: "Streaming" },
  { id: "disney", name: "Disney+", iconKey: "disney", category: "Streaming" },
  { id: "canva", name: "Canva", iconKey: "canva", category: "Desain/Edit" },
  { id: "capcut", name: "CapCut", iconKey: "capcut", category: "Desain/Edit" },
  { id: "apple-music", name: "Apple Music", iconKey: "applemusic", category: "Musik" },
  { id: "viu", name: "Viu", iconKey: "viu", category: "Streaming" },
  { id: "iqiyi", name: "iQIYI", iconKey: "iqiyi", category: "Streaming" },
  { id: "chatgpt", name: "ChatGPT", iconKey: "chatgpt", category: "AI" },
];

/**
 * Data lengkap pricelist aplikasi premium.
 * Harga ditulis dalam angka penuh (Rupiah), misal 44000 = Rp44.000.
 */
export const PRODUCTS = [
  {
    id: "netflix",
    name: "Netflix",
    subtitle: "4K UHD · Tinggal nonton aja",
    category: "Streaming",
    iconKey: "netflix",
    accentBg: "#FFE3EC",
    accentText: "#D62865",
    packages: [
      { id: "nf-1b1u", label: "1 bulan 1 user", price: 44000 },
      { id: "nf-1b2u", label: "1 bulan 2 user", price: 33000 },
      { id: "nf-7h", label: "7 hari", price: 22000 },
      { id: "nf-5h", label: "5 hari", price: 19000 },
      { id: "nf-3h", label: "3 hari", price: 15000 },
      { id: "nf-1h", label: "1 hari", price: 10000 },
    ],
  },
  {
    id: "spotify",
    name: "Spotify",
    subtitle: "Bebas iklan · Bisa offline",
    category: "Musik",
    iconKey: "spotify",
    accentBg: "#DFF5E8",
    accentText: "#184E32",
    packages: [
      { id: "sp-indplan", label: "Indplan", price: 35000 },
    ],
  },
  {
    id: "iqiyi",
    name: "iQIYI",
    subtitle: "Dracin & anime lengkap HD",
    category: "Streaming",
    iconKey: "iqiyi",
    accentBg: "#DFF5E8",
    accentText: "#184E32",
    packages: [
      { id: "iq-std", label: "1 bulan", price: 18000 },
    ],
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    subtitle: "Plus · Nugas & kerja makin cepet",
    category: "AI",
    iconKey: "chatgpt",
    accentBg: "#E3F6EC",
    accentText: "#184E32",
    packages: [
      { id: "gpt-sharing", label: "Sharing", price: 28000 },
      { id: "gpt-private", label: "Private", price: 35000 },
    ],
  },
  {
    id: "youtube-famplan",
    name: "YouTube Premium Famplan",
    subtitle: "No iklan + dapet YT Music",
    category: "Streaming",
    iconKey: "youtube",
    accentBg: "#FFE3EC",
    accentText: "#D62865",
    packages: [
      { id: "yt-fam-1b", label: "1 bulan", price: 14000 },
      { id: "yt-fam-2b", label: "2 bulan", price: 19000 },
    ],
  },
  {
    id: "youtube-indplan",
    name: "YouTube Premium Indplan",
    subtitle: "Individu · Lebih aman & awet",
    category: "Streaming",
    iconKey: "youtube",
    accentBg: "#FFE3EC",
    accentText: "#D62865",
    packages: [
      { id: "yt-ind-1b", label: "1 bulan", price: 25000 },
      { id: "yt-ind-3b", label: "3 bulan (akun seller only)", price: 48000 },
    ],
  },
  {
    id: "disney-6u",
    name: "Disney+ Sharing 6 user",
    subtitle: "Marvel, Pixar & drakor eksklusif",
    category: "Streaming",
    iconKey: "disney",
    accentBg: "#E6F2FC",
    accentText: "#1B4D7A",
    packages: [
      { id: "ds6-5h", label: "5 hari", price: 14000 },
      { id: "ds6-7h", label: "7 hari", price: 19000 },
      { id: "ds6-1b", label: "1 bulan", price: 32000 },
    ],
  },
  {
    id: "disney-3u",
    name: "Disney+ Sharing 3 user",
    subtitle: "Slot lebih sepi · Jarang limit",
    category: "Streaming",
    iconKey: "disney",
    accentBg: "#E6F2FC",
    accentText: "#1B4D7A",
    packages: [
      { id: "ds3-5h", label: "5 hari", price: 18000 },
      { id: "ds3-7h", label: "7 hari", price: 21000 },
      { id: "ds3-1b", label: "1 bulan", price: 55000 },
    ],
  },
  {
    id: "canva",
    name: "Canva",
    subtitle: "Pro · Semua font & elemen kebuka",
    category: "Desain/Edit",
    iconKey: "canva",
    accentBg: "#FFE4F0",
    accentText: "#BE2B6E",
    packages: [
      { id: "cv-1m", label: "1 minggu", price: 4000 },
      { id: "cv-1b", label: "1 bulan", price: 10000 },
      { id: "cv-2b", label: "2 bulan", price: 14000 },
    ],
  },
  {
    id: "capcut",
    name: "CapCut",
    subtitle: "Pro · Export mulus no watermark",
    category: "Desain/Edit",
    iconKey: "capcut",
    accentBg: "#F3EBF9",
    accentText: "#4E2A70",
    packages: [
      { id: "cc-7h", label: "7 hari", price: 15000 },
      { id: "cc-1b", label: "1 bulan", price: 25000 },
      { id: "cc-1bp", label: "1 bulan private", price: 29000 },
    ],
  },
  {
    id: "apple-music-imess",
    name: "Apple Music (iMess iOS/Android)",
    subtitle: "Audio jernih · iOS & Android",
    category: "Musik",
    iconKey: "applemusic",
    accentBg: "#FFE3EC",
    accentText: "#D62865",
    packages: [
      { id: "am-im-1b", label: "1 bulan", price: 17000 },
      { id: "am-im-2b", label: "2 bulan", price: 25000 },
      { id: "am-im-3b", label: "3 bulan", price: 31000 },
    ],
  },
  {
    id: "apple-music-seller",
    name: "Apple Music (akun seller, Android only)",
    subtitle: "Terima beres · Khusus Android",
    category: "Musik",
    iconKey: "applemusic",
    accentBg: "#FFE3EC",
    accentText: "#D62865",
    packages: [
      { id: "am-sel-1b", label: "1 bulan", price: 23000 },
    ],
  },
  {
    id: "viu-private",
    name: "Viu Private Antilimit",
    subtitle: "Maraton drakor tanpa batas",
    category: "Streaming",
    iconKey: "viu",
    accentBg: "#FFF3D4",
    accentText: "#8C5600",
    packages: [
      { id: "viu-pr-1b", label: "1 bulan", price: 9000 },
      { id: "viu-pr-2b", label: "2 bulan", price: 14000 },
      { id: "viu-pr-3b", label: "3 bulan", price: 18000 },
      { id: "viu-pr-6b", label: "6 bulan", price: 21000 },
    ],
  },
  {
    id: "viu-platinum",
    name: "Viu Platinum Sharing All Device",
    subtitle: "Bisa di TV, HP, iPad & laptop",
    category: "Streaming",
    iconKey: "viu",
    accentBg: "#FFF3D4",
    accentText: "#8C5600",
    packages: [
      { id: "viu-pl-3h", label: "3 hari", price: 10000 },
      { id: "viu-pl-14h", label: "14 hari", price: 16000 },
      { id: "viu-pl-1b", label: "1 bulan", price: 23000 },
    ],
  },
  {
    id: "amazon",
    name: "Amazon",
    subtitle: "Prime Video · Film & series HD",
    category: "Streaming",
    iconKey: "amazon",
    accentBg: "#E6F5FC",
    accentText: "#0B6691",
    packages: [
      { id: "amz-std", label: "Premium", price: 25000 },
    ],
  },
  {
    id: "loklok",
    name: "Loklok",
    subtitle: "Drakor, dracin & anime sub Indo",
    category: "Streaming",
    iconKey: "loklok",
    accentBg: "#E8F4FA",
    accentText: "#1E3A5F",
    packages: [
      { id: "ll-1b", label: "1 bulan", price: 25000 },
    ],
  },
  {
    id: "dazzcam",
    name: "Dazzcam",
    subtitle: "Pro · Filter kamera retro aesthetic",
    category: "Desain/Edit",
    iconKey: "dazzcam",
    accentBg: "#F4F1EA",
    accentText: "#3F3A32",
    packages: [
      { id: "dz-1t", label: "1 tahun", price: 23000 },
    ],
  },
  {
    id: "getcontact",
    name: "Getcontact",
    subtitle: "Premium · Cek tag & siapa yang nelpon",
    category: "Lainnya",
    iconKey: "getcontact",
    accentBg: "#E5F4FD",
    accentText: "#0B6496",
    packages: [
      { id: "gc-std", label: "Premium", price: 23000 },
    ],
  },
  {
    id: "dramabox",
    name: "Dramabox",
    subtitle: "VIP · Drama pendek seru bebas nonton",
    category: "Streaming",
    iconKey: "dramabox",
    accentBg: "#FCE7F1",
    accentText: "#BE2B6E",
    packages: [
      { id: "db-1b", label: "1 bulan", price: 26000 },
    ],
  },
];

/**
 * Format angka Rupiah rapi (contoh: Rp44.000)
 */
export function formatRupiah(amount) {
  return `Rp${new Intl.NumberFormat("id-ID").format(amount)}`;
}

/**
 * Membuat link WhatsApp dengan rincian pesanan otomatis
 */
export function buildWhatsAppOrderUrl(cartItems, note = "") {
  if (!cartItems || cartItems.length === 0) {
    const greeting = encodeURIComponent(
      "Halo kak Gama & Abil! Aku mau tanya-tanya / order apk premium nihh ✨"
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${greeting}`;
  }

  const lines = cartItems.map(
    (item, idx) =>
      `${idx + 1}. ${item.productName} (${item.packageLabel}) x${item.quantity} = ${formatRupiah(
        item.price * item.quantity
      )}`
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const messageParts = [
    "Halo kak Gama & Abil! Aku mau jajan apk premium nihh ✨",
    "",
    "*Orderan aku:*",
    ...lines,
    "",
    `*Total: ${formatRupiah(total)}*`,
  ];

  if (note && note.trim()) {
    messageParts.push(`Catatan: ${note.trim()}`);
  }

  messageParts.push("", "Boleh info pembayarannya ya kak, makasih banyakk! 🌸");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageParts.join("\n")
  )}`;
}
