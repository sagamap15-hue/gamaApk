import React from "react";

interface BrandIconProps {
  iconKey: string;
  className?: string;
}

/**
 * Ikon aplikasi premium yang dibuat mirip dengan logo aslinya.
 */
export const BrandIcon: React.FC<BrandIconProps> = ({
  iconKey,
  className = "w-6 h-6",
}) => {
  switch (iconKey) {
    case "netflix":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#111111" />
          <path d="M9.5 6.5h3.8v19H9.5z" fill="#B20710" />
          <path d="M18.7 6.5h3.8v19h-3.8z" fill="#B20710" />
          <path d="M9.5 6.5h3.9l9.1 19h-3.9z" fill="#E50914" />
        </svg>
      );
    case "spotify":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#111111" />
          <circle cx="16" cy="16" r="10.5" fill="#1ED760" />
          <path
            d="M10.4 13.1c4.2-1.1 8.4-.9 11.7.9"
            stroke="#111111"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M11.3 16.7c3.4-.9 6.8-.7 9.6.8"
            stroke="#111111"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M12 20c2.6-.6 5.2-.4 7.5.7"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            width="32"
            height="32"
            rx="8"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1"
          />
          <rect x="4.5" y="8" width="23" height="16" rx="4.5" fill="#FF0000" />
          <path d="M13.6 12.2l6.8 3.8-6.8 3.8v-7.6z" fill="#FFFFFF" />
        </svg>
      );
    case "disney":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="disneyRealGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#07192E" />
              <stop offset="100%" stopColor="#12687A" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#disneyRealGrad)" />
          <path
            d="M7.5 14.2c4.2-4.8 12.8-5.2 16.8-.4"
            stroke="#8AE8F5"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="24.5" cy="14" r="1.2" fill="#8AE8F5" />
          <text
            x="16"
            y="22.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="700"
            fontFamily="Fraunces, Georgia, serif"
          >
            Disney+
          </text>
        </svg>
      );
    case "canva":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="canvaRealGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="52%" stopColor="#4B6BFF" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#canvaRealGrad)" />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.8"
            fontStyle="italic"
            fontWeight="700"
            fontFamily="Fraunces, Georgia, serif"
          >
            Canva
          </text>
        </svg>
      );
    case "capcut":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            width="32"
            height="32"
            rx="8"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1"
          />
          {/* Authentic CapCut bowtie scissors silhouette */}
          <path
            d="M7 9.5L25 19.5v2.4L7 11.9V9.5zm0 13L25 12.5v-2.4L7 20.1v2.4z"
            fill="#111111"
          />
          <rect x="6.5" y="9" width="12.5" height="2.4" rx="1" fill="#111111" />
          <rect x="6.5" y="20.6" width="12.5" height="2.4" rx="1" fill="#111111" />
        </svg>
      );
    case "applemusic":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="appleMusicGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FB5C74" />
              <stop offset="100%" stopColor="#FA233B" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#appleMusicGrad)" />
          <path
            d="M21.2 8.2L12.6 10v10.1a2.7 2.7 0 1 1-1.6-2.4V11c0-.7.5-1.3 1.2-1.5l8.8-1.9c.9-.2 1.7.5 1.7 1.4v9.8a2.7 2.7 0 1 1-1.5-2.4V8.2z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "viu":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#FBBF24" />
          <text
            x="16"
            y="20.2"
            textAnchor="middle"
            fill="#111827"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="Quicksand, sans-serif"
          >
            viu
          </text>
          <path d="M11 11.2h2.2l1.8 4.4" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "iqiyi":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#00CC4C" />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.8"
            fontWeight="800"
            fontFamily="Quicksand, sans-serif"
            letterSpacing="-0.4"
          >
            iQIYI
          </text>
        </svg>
      );
    case "amazon":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#00A8E1" />
          <text
            x="16"
            y="13.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.7"
            fontWeight="700"
            fontFamily="Quicksand, sans-serif"
          >
            prime
          </text>
          <text
            x="16"
            y="19.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.7"
            fontWeight="700"
            fontFamily="Quicksand, sans-serif"
          >
            video
          </text>
          <path
            d="M8.5 22.8c4.4 3.2 10.6 3.2 15 0"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M21.8 22.1l2 .6-.8 1.9"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case "loklok":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="loklokRealGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6D28D9" />
              <stop offset="100%" stopColor="#C026D3" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#loklokRealGrad)" />
          <text
            x="16"
            y="18.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="6.6"
            fontWeight="800"
            fontFamily="Quicksand, sans-serif"
            letterSpacing="-0.2"
          >
            LOKLOK
          </text>
        </svg>
      );
    case "dazzcam":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#18181B" />
          <circle cx="16" cy="16" r="9.2" fill="#27272A" stroke="#F4F4F5" strokeWidth="1.4" />
          <circle cx="16" cy="16" r="5.6" fill="#09090B" stroke="#A1A1AA" strokeWidth="1" />
          <circle cx="16" cy="16" r="2.6" fill="#3F3F46" />
          <circle cx="18" cy="13.8" r="1.1" fill="#FDE68A" opacity="0.85" />
        </svg>
      );
    case "getcontact":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            width="32"
            height="32"
            rx="8"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1"
          />
          <path
            d="M11.6 9.2c-1.8 1.8-1.9 6.6 2 10.5s8.7 3.8 10.5 2l-2.3-2.5c-.7-.7-1.9-.7-2.6 0l-.8.8c-1.3-.7-2.9-2.3-3.6-3.6l.8-.8c.7-.7.7-1.9 0-2.6l-4-3.8z"
            fill="#0284C7"
          />
          <path
            d="M18 10.5c1.6.4 3 1.8 3.4 3.4"
            stroke="#38BDF8"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "dramabox":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#0F172A" />
          <defs>
            <linearGradient id="dramaboxPlayGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path
            d="M11.2 8.2L23.5 16l-12.3 7.8V8.2z"
            fill="url(#dramaboxPlayGrad)"
          />
          <path d="M13.2 12.2l6.2 3.8-6.2 3.8v-7.6z" fill="#0F172A" />
        </svg>
      );
    case "chatgpt":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect
            width="32"
            height="32"
            rx="8"
            fill="#FFFFFF"
            stroke="#E5E7EB"
            strokeWidth="1"
          />
          {/* Authentic OpenAI / ChatGPT knot style */}
          <g fill="none" stroke="#111111" strokeWidth="1.65" strokeLinejoin="round">
            <rect x="12.2" y="7.5" width="7.6" height="10.2" rx="3.8" />
            <rect x="12.2" y="7.5" width="7.6" height="10.2" rx="3.8" transform="rotate(60 16 16)" />
            <rect x="12.2" y="7.5" width="7.6" height="10.2" rx="3.8" transform="rotate(120 16 16)" />
            <rect x="12.2" y="7.5" width="7.6" height="10.2" rx="3.8" transform="rotate(180 16 16)" />
            <rect x="12.2" y="7.5" width="7.6" height="10.2" rx="3.8" transform="rotate(240 16 16)" />
            <rect x="12.2" y="7.5" width="7.6" height="10.2" rx="3.8" transform="rotate(300 16 16)" />
          </g>
          <circle cx="16" cy="16" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case "generic":
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="genericAppGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#95D5B2" />
              <stop offset="100%" stopColor="#F472A6" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#genericAppGrad)" />
          <path
            d="M16 7.5l2.2 6.3 6.3 2.2-6.3 2.2-2.2 6.3-2.2-6.3L7.5 16l6.3-2.2L16 7.5z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
};

export const ICON_OPTIONS = [
  { key: "generic", label: "Umum (Sparkle)" },
  { key: "netflix", label: "Netflix" },
  { key: "spotify", label: "Spotify" },
  { key: "youtube", label: "YouTube" },
  { key: "disney", label: "Disney+" },
  { key: "canva", label: "Canva" },
  { key: "capcut", label: "CapCut" },
  { key: "applemusic", label: "Apple Music" },
  { key: "viu", label: "Viu" },
  { key: "iqiyi", label: "iQIYI" },
  { key: "amazon", label: "Amazon" },
  { key: "loklok", label: "Loklok" },
  { key: "dazzcam", label: "Dazzcam" },
  { key: "getcontact", label: "Getcontact" },
  { key: "dramabox", label: "Dramabox" },
  { key: "chatgpt", label: "ChatGPT" },
];

/**
 * Ornamen pita lucu (cute pink ribbon) ala poster Gama & Abil Prems.
 */
export const CuteRibbon: React.FC<{ className?: string }> = ({
  className = "w-8 h-8",
}) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <path
      d="M24 23C17 15 8 14 7 20c-1 5 7 9 17 4z"
      fill="#FCE4EC"
      stroke="#F472A6"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M24 23c7-8 16-9 17-3 1 5-7 9-17 4z"
      fill="#FCE4EC"
      stroke="#F472A6"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M22 25l-6 14 5-2 3-11M26 25l6 14-5-2-3-11"
      stroke="#F472A6"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="24" r="3.5" fill="#F472A6" />
  </svg>
);

/**
 * Ornamen bunga lima kelopak lembut.
 */
export const CuteFlower: React.FC<{
  className?: string;
  petalColor?: string;
  centerColor?: string;
}> = ({
  className = "w-7 h-7",
  petalColor = "#F472A6",
  centerColor = "#FDE68A",
}) => (
  <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
    <circle cx="20" cy="10" r="6" fill={petalColor} />
    <circle cx="29.5" cy="17" r="6" fill={petalColor} />
    <circle cx="25.8" cy="28" r="6" fill={petalColor} />
    <circle cx="14.2" cy="28" r="6" fill={petalColor} />
    <circle cx="10.5" cy="17" r="6" fill={petalColor} />
    <circle cx="20" cy="20" r="5" fill={centerColor} />
  </svg>
);

/**
 * Ornamen bintang kecil berkilau.
 */
export const CuteStar: React.FC<{
  className?: string;
  color?: string;
}> = ({ className = "w-5 h-5", color = "#FBBF24" }) => (
  <svg viewBox="0 0 24 24" className={className} fill={color} aria-hidden="true">
    <path d="M12 2l2.4 6.8L21 11.2l-6.6 2.4L12 20.5l-2.4-6.9L3 11.2l6.6-2.4L12 2z" />
  </svg>
);

/**
 * Ornamen strawberry lucu dengan daun hijau matcha dan biji krem.
 */
export const CuteStrawberry: React.FC<{ className?: string }> = ({
  className = "w-7 h-7",
}) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    {/* Tangkai */}
    <path
      d="M24 9c0-3 2-5 4-5.5"
      stroke="#2D7A4F"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Badan strawberry */}
    <path
      d="M24 41.5C15.5 39 9.5 29.8 10 21c.4-6.6 5.4-10.2 14-10.2S37.6 14.4 38 21c.5 8.8-5.5 18-14 20.5z"
      fill="#FF4F7D"
      stroke="#D6285A"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Highlight lembut */}
    <ellipse
      cx="17.5"
      cy="21"
      rx="2.3"
      ry="5"
      transform="rotate(-14 17.5 21)"
      fill="#FF94B1"
      opacity="0.7"
    />
    {/* Daun mahkota hijau matcha */}
    <path
      d="M24 14.5l-4.5-4.8-3.2 4.6-4.8-2.2 1.8 5.2c2.5-1.5 5-2 7-1.4L24 18l3.7-2.1c2-.6 4.5-.1 7 1.4l1.8-5.2-4.8 2.2-3.2-4.6L24 14.5z"
      fill="#52B788"
      stroke="#1F5C3A"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Biji krem kecil */}
    <circle cx="19" cy="25" r="1.2" fill="#FFF4D6" />
    <circle cx="25" cy="23.5" r="1.2" fill="#FFF4D6" />
    <circle cx="30" cy="26.5" r="1.2" fill="#FFF4D6" />
    <circle cx="22.5" cy="30.5" r="1.2" fill="#FFF4D6" />
    <circle cx="27.5" cy="32" r="1.2" fill="#FFF4D6" />
    <circle cx="24" cy="36.2" r="1.1" fill="#FFF4D6" />
  </svg>
);
