// Illustration for the dashboard banner (clipboard, checklist and clock).
export default function BannerArt() {
  return (
    <svg className="banner-art" viewBox="0 0 320 220" role="img" aria-label="Clipboard with a checklist and a clock">
      <ellipse cx="170" cy="120" rx="140" ry="92" fill="#dbe7ff" opacity=".75" />
      {/* leaves */}
      <path d="M262 190c-4-38 8-70 34-92 8 36 0 72-34 92z" fill="#3fb28a" />
      <path d="M262 190c-22-22-30-52-18-84 26 20 34 52 18 84z" fill="#2e9a76" />
      <path d="M52 196c-6-30 4-56 24-72 8 28 2 54-24 72z" fill="#3fb28a" />
      {/* clipboard */}
      <rect x="96" y="36" width="140" height="172" rx="16" fill="#1d4ed8" />
      <rect x="108" y="54" width="116" height="144" rx="9" fill="#fff" />
      <rect x="140" y="26" width="52" height="26" rx="9" fill="#0f172a" />
      <circle cx="166" cy="39" r="5" fill="#fff" />
      {/* rows */}
      <g>
        <rect x="120" y="76" width="18" height="18" rx="5" fill="#2563eb" />
        <path d="m124 85 4 4 7-8" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="146" y="80" width="64" height="9" rx="4.5" fill="#bcd0ff" />
        <rect x="120" y="108" width="18" height="18" rx="5" fill="#2563eb" />
        <path d="m124 117 4 4 7-8" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="146" y="112" width="52" height="9" rx="4.5" fill="#bcd0ff" />
        <rect x="120" y="140" width="18" height="18" rx="5" fill="#2563eb" />
        <path d="m124 149 4 4 7-8" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="146" y="144" width="58" height="9" rx="4.5" fill="#bcd0ff" />
      </g>
      {/* clock */}
      <circle cx="226" cy="160" r="38" fill="#fff" stroke="#0f172a" strokeWidth="7" />
      <path d="M226 138v22l15 9" stroke="#0f172a" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="226" cy="160" r="3.5" fill="#2563eb" />
    </svg>
  )
}
