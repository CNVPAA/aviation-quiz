export function PaperPlane({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 420 210" role="img" aria-label="Avión de papel">
      <defs>
        <linearGradient id="paperG" x1="0" x2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <path d="M32 100 L388 28 L262 182 L205 122 L126 174 Z" fill="url(#paperG)" stroke="#e2e8f0" strokeWidth="4" />
      <path d="M205 122 L388 28 L155 104 Z" fill="#cbd5e1" opacity=".95" />
      <path d="M205 122 L262 182 L246 116 Z" fill="#64748b" opacity=".65" />
      <path d="M126 174 L155 104 L205 122 Z" fill="#e2e8f0" opacity=".8" />
    </svg>
  );
}

export function Cessna152({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 520 260" role="img" aria-label="Cessna 152">
      <defs>
        <linearGradient id="cessnaBody" x1="0" x2="1">
          <stop offset="0%" stopColor="#f9e2b0" />
          <stop offset="100%" stopColor="#b87333" />
        </linearGradient>
      </defs>
      <path d="M70 148 C128 120 220 112 318 126 C384 136 438 158 474 180 C380 190 240 190 80 166 Z" fill="url(#cessnaBody)" stroke="#f6c177" strokeWidth="4" />
      <path d="M176 118 L328 38 L360 62 L238 142 Z" fill="#d7974a" stroke="#f6c177" strokeWidth="3" />
      <path d="M226 147 L365 214 L318 220 L145 165 Z" fill="#a86129" stroke="#f6c177" strokeWidth="3" />
      <rect x="182" y="120" width="54" height="28" rx="8" fill="#0f172a" opacity=".85" />
      <path d="M395 152 L472 96 L488 130 L438 174 Z" fill="#c27a32" stroke="#f6c177" strokeWidth="3" />
      <path d="M80 148 L44 128 L36 150 L72 168 Z" fill="#1f2937" />
      <path d="M148 170 L132 212" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
      <path d="M344 176 L360 216" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
      <circle cx="128" cy="218" r="15" fill="#111827" />
      <circle cx="366" cy="218" r="15" fill="#111827" />
      <path d="M44 140 C25 130 25 168 44 158" fill="none" stroke="#111827" strokeWidth="6" strokeLinecap="round" />
      <text x="220" y="88" fill="#111827" fontSize="22" fontWeight="900">C152</text>
    </svg>
  );
}

export function CirrusVision({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 520 260" role="img" aria-label="Cirrus Vision Jet">
      <defs>
        <linearGradient id="visionBody" x1="0" x2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#9ca3af" />
        </linearGradient>
      </defs>
      <path d="M54 142 C132 82 294 82 462 144 C382 182 188 190 54 142 Z" fill="url(#visionBody)" stroke="#f8fafc" strokeWidth="4" />
      <path d="M148 127 C176 102 226 93 270 101 C247 121 210 132 148 127 Z" fill="#0f172a" opacity=".9" />
      <path d="M205 148 L340 42 L374 60 L276 154 Z" fill="#d4d4d8" stroke="#f8fafc" strokeWidth="3" />
      <path d="M235 160 L386 216 L340 226 L130 166 Z" fill="#a1a1aa" stroke="#f8fafc" strokeWidth="3" />
      <ellipse cx="345" cy="86" rx="40" ry="25" fill="#111827" />
      <ellipse cx="345" cy="86" rx="24" ry="14" fill="#64748b" />
      <path d="M392 130 L460 66 L476 92 L432 150 Z" fill="#e5e7eb" stroke="#f8fafc" strokeWidth="3" />
      <path d="M394 154 L482 180 L450 196 L370 164 Z" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="3" />
      <path d="M52 142 L82 124 L84 160 Z" fill="#111827" />
      <text x="210" y="206" fill="#f8fafc" fontSize="24" fontWeight="900">VISION JET</text>
    </svg>
  );
}

export function Boeing747({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 620 280" role="img" aria-label="Boeing 747-8">
      <defs>
        <linearGradient id="jumboBody" x1="0" x2="1">
          <stop offset="0%" stopColor="#fff7ad" />
          <stop offset="100%" stopColor="#d4a017" />
        </linearGradient>
      </defs>
      <path d="M38 146 C98 90 232 72 532 132 C568 140 588 152 596 166 C490 214 168 210 38 146 Z" fill="url(#jumboBody)" stroke="#fde047" strokeWidth="5" />
      <path d="M95 130 C142 72 245 66 318 88 C220 92 164 111 136 144 Z" fill="#facc15" stroke="#fde047" strokeWidth="4" />
      <path d="M202 154 L386 34 L430 58 L294 168 Z" fill="#f4c430" stroke="#fde047" strokeWidth="4" />
      <path d="M260 172 L480 250 L410 258 L94 180 Z" fill="#b8860b" stroke="#fde047" strokeWidth="4" />
      <path d="M492 132 L576 54 L590 102 L538 164 Z" fill="#facc15" stroke="#fde047" strokeWidth="4" />
      <path d="M68 146 L36 124 L30 148 L58 170 Z" fill="#111827" />
      <g fill="#111827">
        <ellipse cx="236" cy="184" rx="25" ry="16" />
        <ellipse cx="309" cy="197" rx="25" ry="16" />
        <ellipse cx="400" cy="194" rx="25" ry="16" />
        <ellipse cx="470" cy="180" rx="25" ry="16" />
      </g>
      <g fill="#111827" opacity=".8">
        <rect x="146" y="115" width="14" height="8" rx="4" />
        <rect x="168" y="110" width="14" height="8" rx="4" />
        <rect x="190" y="107" width="14" height="8" rx="4" />
        <rect x="230" y="106" width="14" height="8" rx="4" />
        <rect x="254" y="108" width="14" height="8" rx="4" />
        <rect x="278" y="111" width="14" height="8" rx="4" />
        <rect x="302" y="115" width="14" height="8" rx="4" />
      </g>
      <text x="266" y="88" fill="#111827" fontSize="24" fontWeight="900">747-8</text>
    </svg>
  );
}

export function AircraftByMedal({ medal, className = "" }) {
  if (medal === "gold") return <Boeing747 className={className} />;
  if (medal === "silver") return <CirrusVision className={className} />;
  if (medal === "bronze") return <Cessna152 className={className} />;
  return <PaperPlane className={className} />;
}
