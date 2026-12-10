interface ProjectLogoProps {
  id: string;
  className?: string;
}

export function ProjectLogo({ id, className = "w-36 h-36" }: ProjectLogoProps) {
  switch (id) {
    case "shopnote":
      return (
        <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="sn-cover" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1f1f1f" />
              <stop offset="100%" stopColor="#0e0e0e" />
            </linearGradient>
          </defs>
          <rect x="28" y="16" width="88" height="112" rx="16" fill="rgba(20,20,20,0.18)" />
          <rect x="22" y="10" width="90" height="114" rx="16" fill="url(#sn-cover)" />
          <rect x="22" y="10" width="14" height="114" rx="7" fill="#2b2b2b" />
          {[32, 52, 72, 92].map((cy) => (
            <g key={cy}>
              <rect x="14" y={cy - 3} width="15" height="6" rx="3" fill="#ffe066" />
              <circle cx="30" cy={cy} r="2.5" fill="#141414" />
            </g>
          ))}
          <circle cx="72" cy="58" r="27" fill="rgba(255,224,102,0.12)" stroke="#ffe066" strokeWidth="2" />
          <rect x="64" y="39" width="16" height="28" rx="8" fill="#ffe066" />
          <path
            d="M55 58a17 17 0 0 0 34 0M72 75v10M62 85h20"
            fill="none"
            stroke="#ffe066"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="48" y="102" width="12" height="4" rx="2" fill="#ffe066" opacity="0.6" />
          <rect x="64" y="102" width="20" height="4" rx="2" fill="#f4f1ea" opacity="0.5" />
          <rect x="88" y="102" width="10" height="4" rx="2" fill="#ffe066" opacity="0.6" />
        </svg>
      );

    case "cricket-scorer":
      return (
        <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
          <g opacity="0.16" stroke="#141414" strokeWidth="3.5" strokeLinecap="round">
            <line x1="36" y1="30" x2="36" y2="108" />
            <line x1="48" y1="30" x2="48" y2="108" />
            <line x1="60" y1="30" x2="60" y2="108" />
            <line x1="33" y1="30" x2="63" y2="30" />
          </g>
          <g transform="rotate(30 68 68)">
            <rect x="54" y="14" width="28" height="70" rx="10" fill="#141414" />
            <path d="M68 18v60" stroke="#2d2d2d" strokeWidth="3" strokeLinecap="round" />
            <rect x="63" y="82" width="10" height="36" rx="4" fill="#141414" />
            <rect x="63" y="88" width="10" height="4" fill="#ffe066" />
            <rect x="63" y="96" width="10" height="4" fill="#ffe066" />
            <rect x="63" y="104" width="10" height="4" fill="#ffe066" />
          </g>
          <path
            d="M84 42c12 8 20 20 22 34"
            fill="none"
            stroke="#141414"
            strokeWidth="3"
            strokeDasharray="5 5"
            strokeLinecap="round"
            opacity="0.45"
          />
          <circle cx="98" cy="96" r="18" fill="#ffe066" stroke="#141414" strokeWidth="4" />
          <path
            d="M85 88c8 5 18 10 26 16"
            fill="none"
            stroke="#141414"
            strokeWidth="2.5"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "qr-code-maker":
      return (
        <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
          <g fill="none" stroke="#f4f1ea" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="18" y="18" width="38" height="38" rx="8" />
            <rect x="84" y="18" width="38" height="38" rx="8" />
            <rect x="18" y="84" width="38" height="38" rx="8" />
          </g>
          <g fill="#f4f1ea">
            <rect x="30" y="30" width="14" height="14" rx="3" />
            <rect x="96" y="30" width="14" height="14" rx="3" />
            <rect x="30" y="96" width="14" height="14" rx="3" />
          </g>
          <g fill="#f4f1ea" opacity="0.9">
            <rect x="64" y="22" width="10" height="10" rx="2" />
            <rect x="64" y="42" width="10" height="10" rx="2" />
            <rect x="22" y="64" width="10" height="10" rx="2" />
            <rect x="42" y="64" width="10" height="10" rx="2" />
            <rect x="64" y="64" width="12" height="12" rx="3" fill="#ffe066" />
            <rect x="84" y="84" width="14" height="14" rx="3" />
            <rect x="106" y="106" width="14" height="14" rx="3" />
            <rect x="84" y="106" width="14" height="14" rx="3" opacity="0.55" />
          </g>
          <rect x="106" y="84" width="14" height="14" rx="3" fill="#ffe066" />
          <rect
            x="14"
            y="32"
            width="112"
            height="3.5"
            rx="2"
            fill="#ffe066"
            className="scan-beam"
          />
        </svg>
      );

    case "fileley":
      return (
        <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
          <rect x="16" y="26" width="50" height="28" rx="9" fill="#141414" />
          <rect x="16" y="38" width="108" height="78" rx="13" fill="#141414" />
          <rect
            x="32"
            y="24"
            width="76"
            height="56"
            rx="6"
            fill="#ffe066"
            transform="rotate(4 70 52)"
          />
          <rect
            x="30"
            y="28"
            width="76"
            height="56"
            rx="6"
            fill="#f4f1ea"
            transform="rotate(-4 68 56)"
          />
          <rect x="16" y="54" width="108" height="62" rx="13" fill="#2a2a2a" />
          <rect x="30" y="72" width="44" height="6" rx="3" fill="#f4f1ea" />
          <rect x="30" y="86" width="28" height="6" rx="3" fill="#f4f1ea" opacity="0.65" />
          <circle cx="96" cy="84" r="10" fill="none" stroke="#ffe066" strokeWidth="4.5" />
          <line
            x1="103"
            y1="91"
            x2="111"
            y2="99"
            stroke="#ffe066"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
          <rect x="20" y="20" width="100" height="100" rx="22" fill="#141414" />
          <circle cx="70" cy="70" r="24" fill="#ffe066" />
          <path d="M58 70l8 8 16-16" fill="none" stroke="#141414" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
