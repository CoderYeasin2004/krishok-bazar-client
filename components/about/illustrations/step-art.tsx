import { cn } from "@/lib/utils"

type ArtProps = { className?: string }

function ChooseHarvestArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="choose-crate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dda96b" />
          <stop offset="1" stopColor="#a16a37" />
        </linearGradient>
        <linearGradient id="choose-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ccd6f" />
          <stop offset="1" stopColor="#2f8f4f" />
        </linearGradient>
        <linearGradient id="choose-tomato" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f07a63" />
          <stop offset="1" stopColor="#bf3a33" />
        </linearGradient>
        <linearGradient id="choose-eggplant" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a6fb5" />
          <stop offset="1" stopColor="#5b3d7a" />
        </linearGradient>
        <linearGradient id="choose-carrot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5a54a" />
          <stop offset="1" stopColor="#d9772b" />
        </linearGradient>
      </defs>

      <ellipse cx="90" cy="136" rx="56" ry="8" fill="#14301e" opacity="0.14" />

      {/* produce */}
      <g>
        <path d="M54 86C48 66 54 48 68 38C74 58 68 78 62 88Z" fill="url(#choose-leaf)" />
        <path d="M68 84C66 60 76 42 94 34C94 58 86 78 76 86Z" fill="#4faa58" />
        <path d="M84 84C88 60 102 46 120 42C116 64 104 80 92 86Z" fill="#3d9a50" />
        <circle cx="70" cy="86" r="10" fill="url(#choose-tomato)" />
        <circle cx="94" cy="84" r="11" fill="url(#choose-tomato)" />
        <circle cx="118" cy="87" r="9" fill="url(#choose-tomato)" />
        <circle cx="67" cy="82" r="4" fill="#ff9d86" opacity="0.6" />
        <ellipse cx="138" cy="80" rx="11" ry="8" fill="url(#choose-eggplant)" transform="rotate(-20 138 80)" />
        <path d="M143 69C146 65 150 64 153 65C150 69 147 71 143 71Z" fill="#3f7d3f" />
        <path d="M48 88C44 74 46 64 53 57C57 70 55 80 53 90Z" fill="url(#choose-carrot)" />
        <path d="M110 82C114 70 124 63 136 63C130 75 122 82 114 86Z" fill="#f2c14e" />
        <circle cx="38" cy="90" r="7" fill="#7cc24f" />
      </g>

      {/* crate */}
      <rect x="36" y="82" width="108" height="50" rx="6" fill="url(#choose-crate)" stroke="#8a5a30" strokeWidth="1.4" />
      <rect x="36" y="82" width="108" height="11" rx="5" fill="#eec28a" />
      <path d="M54 93V132M76 93V132M104 93V132M126 93V132" stroke="#8a5a30" strokeWidth="1.4" opacity="0.4" />
      <path d="M38 120H142" stroke="#7a4e2a" strokeWidth="1.6" opacity="0.3" />
      <rect x="42" y="100" width="9" height="14" rx="4" fill="#7a4e2a" opacity="0.4" />
      <rect x="129" y="100" width="9" height="14" rx="4" fill="#7a4e2a" opacity="0.4" />

      {/* floating leaf */}
      <g transform="translate(150 28) rotate(16)">
        <path d="M0 14C0 5 7 -1 16 -3C16 7 9 14 0 14Z" fill="#6bbf63" />
        <path d="M2 12C5 8 10 4 14 1" stroke="#b7e8ae" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function WeighArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="weigh-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4ebe2" />
          <stop offset="1" stopColor="#aebbb0" />
        </linearGradient>
        <linearGradient id="weigh-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f8f3" />
          <stop offset="1" stopColor="#c9d4ca" />
        </linearGradient>
        <linearGradient id="weigh-apple" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f07a63" />
          <stop offset="1" stopColor="#bf3a33" />
        </linearGradient>
      </defs>

      <ellipse cx="90" cy="136" rx="52" ry="8" fill="#14301e" opacity="0.14" />

      {/* produce */}
      <g>
        <circle cx="74" cy="68" r="15" fill="url(#weigh-apple)" />
        <circle cx="70" cy="63" r="5" fill="#ff9d86" opacity="0.55" />
        <path d="M74 54C74 50 76 47 80 46C80 50 78 53 74 54Z" fill="#3f7d3f" />
        <circle cx="105" cy="70" r="14" fill="#f2b24a" />
        <circle cx="101" cy="65" r="4.5" fill="#ffd88f" opacity="0.7" />
        <path d="M105 56C107 53 110 52 113 53C111 56 108 57 105 57Z" fill="#3f7d3f" />
        <path d="M88 62C92 52 102 46 114 46C108 56 100 62 90 64Z" fill="#4faa58" />
      </g>

      {/* scale */}
      <rect x="42" y="94" width="96" height="30" rx="11" fill="url(#weigh-body)" stroke="#93a296" strokeWidth="1.2" />
      <ellipse cx="90" cy="92" rx="48" ry="9" fill="#93a296" opacity="0.5" />
      <ellipse cx="90" cy="89" rx="48" ry="9" fill="url(#weigh-top)" stroke="#b3c0b4" strokeWidth="1" />
      <rect x="66" y="101" width="48" height="15" rx="3.5" fill="#16251c" />
      <rect x="70" y="105" width="13" height="3" rx="1.5" fill="#86efac" opacity="0.9" />
      <rect x="86" y="105" width="9" height="3" rx="1.5" fill="#4ade80" opacity="0.7" />
      <rect x="98" y="105" width="12" height="3" rx="1.5" fill="#2f8f55" />
      <circle cx="121" cy="109" r="3" fill="#d9b66f" />
      <rect x="56" y="118" width="68" height="3" rx="1.5" fill="#93a296" opacity="0.4" />
    </svg>
  )
}

function PayArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="pay-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a86b8" />
          <stop offset="1" stopColor="#1f4c72" />
        </linearGradient>
        <linearGradient id="pay-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#57bb77" />
          <stop offset="1" stopColor="#1b5e3a" />
        </linearGradient>
        <linearGradient id="pay-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d79a" />
          <stop offset="1" stopColor="#c99a44" />
        </linearGradient>
      </defs>

      <ellipse cx="90" cy="136" rx="54" ry="8" fill="#14301e" opacity="0.14" />

      {/* card */}
      <g transform="rotate(-10 84 62)">
        <rect x="32" y="36" width="100" height="58" rx="9" fill="url(#pay-card)" />
        <rect x="32" y="36" width="100" height="58" rx="9" fill="none" stroke="#7fb0d6" strokeWidth="1" opacity="0.6" />
        <rect x="42" y="54" width="20" height="14" rx="3" fill="url(#pay-gold)" />
        <path d="M42 60H62M52 54V68" stroke="#a97f34" strokeWidth="1" opacity="0.6" />
        <rect x="42" y="76" width="34" height="4" rx="2" fill="#cfe2f1" opacity="0.65" />
        <rect x="42" y="84" width="22" height="3" rx="1.5" fill="#cfe2f1" opacity="0.45" />
        <circle cx="112" cy="78" r="9" fill="#f2b24a" opacity="0.9" />
        <circle cx="121" cy="78" r="9" fill="#e07a3f" opacity="0.85" />
      </g>

      {/* shield */}
      <path
        d="M92 38L130 51V78C130 100 114 114 92 122C70 114 54 100 54 78V51Z"
        fill="url(#pay-shield)"
        stroke="#14532d"
        strokeWidth="1.4"
      />
      <path
        d="M92 45L123 56V78C123 96 110 108 92 115C74 108 61 96 61 78V56Z"
        fill="none"
        stroke="#a7e3b3"
        strokeWidth="1.2"
        opacity="0.5"
      />
      <path d="M76 79L87 90L109 66" stroke="#f4fbf2" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M92 38L130 51" stroke="#d6f3dc" strokeWidth="1.4" opacity="0.6" />

      {/* lock */}
      <g transform="translate(126 96)">
        <rect x="0" y="8" width="20" height="16" rx="4" fill="#d9b66f" stroke="#a97f34" strokeWidth="1" />
        <path d="M5 8V5C5 1.7 7.7 -1 11 -1C14.3 -1 17 1.7 17 5V8" stroke="#a97f34" strokeWidth="2.4" fill="none" />
        <circle cx="10" cy="16" r="2" fill="#7a5a24" />
      </g>

      <g fill="#d9b66f" opacity="0.7">
        <circle cx="34" cy="30" r="2.5" />
        <circle cx="148" cy="48" r="2" />
      </g>
    </svg>
  )
}

function ParcelArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="parcel-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6cda6" />
          <stop offset="1" stopColor="#c8a375" />
        </linearGradient>
        <linearGradient id="parcel-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f2dfbe" />
          <stop offset="1" stopColor="#ddc197" />
        </linearGradient>
        <linearGradient id="parcel-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c8a375" />
          <stop offset="1" stopColor="#a8814f" />
        </linearGradient>
      </defs>

      <ellipse cx="92" cy="130" rx="58" ry="8" fill="#14301e" opacity="0.14" />

      {/* box */}
      <path d="M46 72L68 54H144L122 72Z" fill="url(#parcel-top)" />
      <path d="M122 72L144 54V106L122 124Z" fill="url(#parcel-side)" />
      <rect x="46" y="72" width="76" height="52" fill="url(#parcel-front)" />
      <path d="M46 72L68 54" stroke="#a8814f" strokeWidth="1" opacity="0.4" />
      <path d="M122 72L144 54V106L122 124" fill="none" stroke="#a8814f" strokeWidth="1" opacity="0.35" />
      <rect x="80" y="72" width="12" height="52" fill="#e9d5b2" opacity="0.75" />
      <path d="M80 72L102 54" stroke="#e9d5b2" strokeWidth="12" opacity="0.75" />
      <path d="M46 100H122" stroke="#b78f5c" strokeWidth="1.2" opacity="0.35" />

      {/* leaf logo */}
      <g transform="translate(52 84)">
        <path d="M14 18V9" stroke="#2f8f55" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M13 11C9 6 4 5 0 6C1 11 6 14 13 11Z" fill="#3d9a50" />
        <path d="M15 10C18 4 23 2 28 3C27 9 22 12 15 10Z" fill="#2f8f55" />
      </g>

      {/* sprout on top */}
      <g transform="translate(96 40)">
        <path d="M0 14V4" stroke="#2f8f55" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M-1 7C-5 2 -10 1 -14 2C-13 7 -8 9 -1 7Z" fill="#4faa58" />
        <path d="M1 6C4 0 9 -2 14 -1C13 5 8 8 1 6Z" fill="#3d9a50" />
      </g>

      {/* tape shine + sparkles */}
      <path d="M84 76V118" stroke="#fff6e2" strokeWidth="1.6" opacity="0.4" />
      <g fill="#d9b66f" opacity="0.8">
        <circle cx="150" cy="34" r="2.4" />
        <circle cx="32" cy="60" r="1.8" />
      </g>
    </svg>
  )
}

export { ChooseHarvestArt, WeighArt, PayArt, ParcelArt }
