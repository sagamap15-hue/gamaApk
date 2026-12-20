import React from "react";

interface BrandIconProps {
  iconKey: string;
  className?: string;
}

/**
 * Ikon sederhana bergaya modern untuk masing-masing aplikasi premium.
 */
export const BrandIcon: React.FC<BrandIconProps> = ({
  iconKey,
  className = "w-6 h-6",
}) => {
  switch (iconKey) {
    case "netflix":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#E50914" />
          <path
            d="M10 7h3.6l4.8 11.4V7H22v18h-3.5l-4.9-11.6V25H10V7z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "spotify":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#1DB954" />
          <path
            d="M8.5 12.2c4.8-1.4 10.7-1.1 15 1.2"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M9.8 16.5c4-1.1 8.8-.8 12.2 1"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M11 20.5c3-.7 6.5-.5 9.2.9"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#FF0033" />
          <path d="M13 11l9 5-9 5V11z" fill="#FFFFFF" />
        </svg>
      );
    case "disney":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#113CCF" />
          <path
            d="M8.5 12.5c3.5-3.2 11.2-3.4 14.8.4"
            stroke="#7DD3FC"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <text
            x="16"
            y="22"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="800"
            fontFamily="Poppins, sans-serif"
          >
            D+
          </text>
        </svg>
      );
    case "canva":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="9" fill="url(#canvaGrad)" />
          <path
            d="M20.5 19.8c-1.1 1.4-2.8 2.2-4.7 2.2-3.3 0-5.8-2.6-5.8-6s2.5-6 5.8-6c1.8 0 3.4.7 4.5 2l-2 1.7c-.6-.7-1.5-1.1-2.5-1.1-1.8 0-3.1 1.5-3.1 3.4s1.3 3.4 3.1 3.4c1.1 0 2-.5 2.7-1.3l2 1.7z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "capcut":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#18181B" />
          <path
            d="M8.5 10.5L23.5 19v2.2L8.5 12.7v-2.2zm0 11L23.5 13v-2.2L8.5 19.3v2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "applemusic":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#FA243C" />
          <path
            d="M20.5 8.5v10.6a2.8 2.8 0 1 1-1.8-2.6V12l-6 1.4v7.1a2.8 2.8 0 1 1-1.8-2.6V10.6l9.6-2.1z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "viu":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#FBBF24" />
          <text
            x="16"
            y="20"
            textAnchor="middle"
            fill="#1F2937"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="Poppins, sans-serif"
          >
            viu
          </text>
        </svg>
      );
    case "iqiyi":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#00BE06" />
          <circle cx="16" cy="16" r="6" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M18.5 18.5L22 22" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "amazon":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#00A8E1" />
          <text
            x="16"
            y="18.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="12"
            fontWeight="800"
            fontFamily="Poppins, sans-serif"
          >
            pv
          </text>
          <path
            d="M8.5 22c4.2 3.2 10.8 3.2 15 0"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "loklok":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#1E293B" />
          <path
            d="M10.5 9.5h3.5v10h6.5v3.2h-10V9.5z"
            fill="#38BDF8"
          />
          <circle cx="21.5" cy="12" r="2.5" fill="#F472A6" />
        </svg>
      );
    case "dazzcam":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#27272A" />
          <rect
            x="6.5"
            y="10.5"
            width="19"
            height="13"
            rx="3.5"
            fill="#F4F4F5"
          />
          <circle cx="16" cy="17" r="4.2" fill="#27272A" />
          <circle cx="16" cy="17" r="1.9" fill="#F59E0B" />
          <circle cx="21.5" cy="13.5" r="1.2" fill="#EF4444" />
        </svg>
      );
    case "getcontact":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#0EA5E9" />
          <circle cx="16" cy="12.5" r="4" fill="#FFFFFF" />
          <path
            d="M9.5 23.5c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5"
            fill="#FFFFFF"
          />
          <circle cx="22.5" cy="10.5" r="2.5" fill="#FDE047" />
        </svg>
      );
    case "dramabox":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="dramaboxGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="9" fill="url(#dramaboxGrad)" />
          <rect x="7" y="9" width="18" height="14" rx="3.5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M14 12.5l6.5 3.5-6.5 3.5v-7z" fill="#FFFFFF" />
        </svg>
      );
    case "chatgpt":
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="32" height="32" rx="9" fill="#10A37F" />
          <path
            d="M16 8.5l2.1 3.6 4.1.6-2 3.7 1.4 3.9-4 .6L16 24.5l-1.6-3.6-4-.6 1.4-3.9-2-3.7 4.1-.6L16 8.5z"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16.3" r="2.2" fill="#FFFFFF" />
        </svg>
      );
  }
};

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
