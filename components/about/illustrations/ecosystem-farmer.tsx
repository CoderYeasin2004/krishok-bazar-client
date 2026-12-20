import { cn } from "@/lib/utils"

type ArtProps = { className?: string }

function FarmerStageArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 220 210"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="farmer-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf5e3" />
          <stop offset="1" stopColor="#d9cdb0" />
        </linearGradient>
        <linearGradient id="farmer-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0ab7b" />
          <stop offset="1" stopColor="#bb8355" />
        </linearGradient>
        <linearGradient id="farmer-hat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d794" />
          <stop offset="1" stopColor="#d2a357" />
        </linearGradient>
        <linearGradient id="farmer-lungi" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f7d5b" />
          <stop offset="1" stopColor="#2a4f3c" />
        </linearGradient>
        <linearGradient id="farmer-crate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d8a568" />
          <stop offset="1" stopColor="#a16a37" />
        </linearGradient>
        <linearGradient id="farmer-crate-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eec28a" />
          <stop offset="1" stopColor="#c48f52" />
        </linearGradient>
        <linearGradient id="farmer-tomato" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f07a63" />
          <stop offset="1" stopColor="#bf3a33" />
        </linearGradient>
        <linearGradient id="farmer-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#74c66a" />
          <stop offset="1" stopColor="#2f8f4f" />
        </linearGradient>
        <pattern id="farmer-plaid" width="13" height="13" patternUnits="userSpaceOnUse">
          <path d="M0 0H13M0 0V13" stroke="#a9c9a3" strokeWidth="1.4" opacity="0.5" />
          <path d="M6.5 0V13M0 6.5H13" stroke="#c96f52" strokeWidth="1" opacity="0.35" />
        </pattern>
      </defs>

      <ellipse cx="110" cy="196" rx="76" ry="12" fill="#14301e" opacity="0.16" />
      <ellipse cx="110" cy="195" rx="48" ry="7" fill="#14301e" opacity="0.12" />

      {/* feet + legs */}
      <ellipse cx="92" cy="190" rx="13" ry="5" fill="#5a3f28" />
      <ellipse cx="130" cy="190" rx="13" ry="5" fill="#5a3f28" />
      <path d="M86 172h13v17H86zM122 172h13v17h-13z" fill="#bb8355" />

      {/* lungi */}
      <path d="M79 148Q110 157 141 148L147 182Q110 194 73 182Z" fill="url(#farmer-lungi)" />
      <path d="M79 148Q110 157 141 148L147 182Q110 194 73 182Z" fill="url(#farmer-plaid)" />
      <path d="M96 154C94 166 95 177 98 188" stroke="#1e3a2c" strokeWidth="1.6" opacity="0.35" fill="none" />
      <path d="M124 154C126 166 125 177 122 188" stroke="#1e3a2c" strokeWidth="1.6" opacity="0.35" fill="none" />

      {/* torso */}
      <path d="M74 112Q76 100 90 98H130Q144 100 146 112L152 158Q110 170 68 158Z" fill="url(#farmer-shirt)" />
      <path d="M92 100C90 118 90 136 92 160" stroke="#bfb294" strokeWidth="1.8" opacity="0.5" fill="none" />
      <path d="M128 100C130 118 130 138 128 160" stroke="#bfb294" strokeWidth="1.8" opacity="0.45" fill="none" />
      <path d="M110 100V162" stroke="#c9bda0" strokeWidth="1.4" opacity="0.35" fill="none" />

      {/* arms */}
      <path d="M78 116C70 128 64 140 61 150" stroke="url(#farmer-shirt)" strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d="M142 116C150 128 156 140 159 150" stroke="url(#farmer-shirt)" strokeWidth="13" strokeLinecap="round" fill="none" />

      {/* neck + head */}
      <rect x="102" y="82" width="16" height="18" rx="6" fill="#bb8355" />
      <ellipse cx="110" cy="72" rx="20" ry="22" fill="url(#farmer-skin)" />
      <path d="M90 74C90 86 98 92 110 92C122 92 130 86 130 74C126 82 94 82 90 74Z" fill="#3a2a20" opacity="0.85" />
      <ellipse cx="130" cy="76" rx="4.5" ry="6" fill="#c08a5c" />

      {/* hat */}
      <ellipse cx="110" cy="55" rx="42" ry="10.5" fill="url(#farmer-hat)" stroke="#b98a3f" strokeWidth="1.4" />
      <path d="M87 53Q89 26 110 26Q131 26 133 53Z" fill="url(#farmer-hat)" />
      <path d="M88 47Q110 54 132 47L133 53Q110 60 87 53Z" fill="#a86a34" />
      <path d="M96 35Q106 29 118 32" stroke="#fff3cf" strokeWidth="2" opacity="0.55" fill="none" strokeLinecap="round" />

      {/* produce */}
      <g>
        <path d="M64 134C58 116 62 102 74 94C80 110 76 124 72 136Z" fill="url(#farmer-leaf)" />
        <path d="M78 134C78 112 86 98 100 92C100 112 94 126 86 136Z" fill="#4faa58" />
        <path d="M92 132C96 110 108 98 124 94C118 112 108 126 98 134Z" fill="#3d9a50" />
        <path d="M140 132C146 112 158 102 172 100C164 116 154 128 144 134Z" fill="url(#farmer-leaf)" />
        <circle cx="82" cy="132" r="10" fill="url(#farmer-tomato)" />
        <circle cx="104" cy="130" r="11" fill="url(#farmer-tomato)" />
        <circle cx="130" cy="133" r="9" fill="url(#farmer-tomato)" />
        <circle cx="78" cy="128" r="4" fill="#ff9d86" opacity="0.6" />
        <ellipse cx="148" cy="128" rx="10" ry="7" fill="#7b569b" transform="rotate(-18 148 128)" />
        <path d="M152 119C155 115 159 114 162 115C159 119 156 121 152 121Z" fill="#3f7d3f" />
        <path d="M60 134C56 122 58 114 64 108C67 120 65 128 64 136Z" fill="#e98b3a" />
        <path d="M112 128C116 118 124 112 134 112C130 122 124 128 116 132Z" fill="#f2c14e" />
      </g>

      {/* crate */}
      <rect x="50" y="134" width="120" height="54" rx="7" fill="url(#farmer-crate)" stroke="#8a5a30" strokeWidth="1.6" />
      <rect x="50" y="134" width="120" height="13" rx="6" fill="url(#farmer-crate-top)" />
      <path d="M68 147V185M92 147V185M128 147V185M152 147V185" stroke="#8a5a30" strokeWidth="1.5" opacity="0.4" />
      <path d="M52 178H168" stroke="#7a4e2a" strokeWidth="2" opacity="0.35" />
      <rect x="58" y="157" width="10" height="16" rx="4" fill="#7a4e2a" opacity="0.45" />
      <rect x="152" y="157" width="10" height="16" rx="4" fill="#7a4e2a" opacity="0.45" />

      {/* hands */}
      <ellipse cx="53" cy="153" rx="9" ry="8" fill="url(#farmer-skin)" />
      <ellipse cx="167" cy="153" rx="9" ry="8" fill="url(#farmer-skin)" />
      <path d="M47 152h11M162 152h11" stroke="#a86c43" strokeWidth="1.4" opacity="0.6" />
    </svg>
  )
}

function HarvestStageArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 220 210"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="harvest-crate" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dda96b" />
          <stop offset="1" stopColor="#a16a37" />
        </linearGradient>
        <linearGradient id="harvest-crate-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0c58d" />
          <stop offset="1" stopColor="#c48f52" />
        </linearGradient>
        <linearGradient id="harvest-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ccd6f" />
          <stop offset="1" stopColor="#2f8f4f" />
        </linearGradient>
        <linearGradient id="harvest-tomato" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f07a63" />
          <stop offset="1" stopColor="#bf3a33" />
        </linearGradient>
        <linearGradient id="harvest-eggplant" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a6fb5" />
          <stop offset="1" stopColor="#5b3d7a" />
        </linearGradient>
        <linearGradient id="harvest-carrot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5a54a" />
          <stop offset="1" stopColor="#d9772b" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="196" rx="78" ry="12" fill="#14301e" opacity="0.16" />
      <ellipse cx="110" cy="195" rx="50" ry="7" fill="#14301e" opacity="0.12" />

      {/* calendar */}
      <g transform="translate(22 20) rotate(-5)">
        <rect x="2" y="4" width="58" height="56" rx="10" fill="#14301e" opacity="0.1" />
        <rect x="0" y="0" width="58" height="56" rx="10" fill="#fffdf6" stroke="#d8e7cf" strokeWidth="1.4" />
        <path d="M0 10Q0 0 10 0H48Q58 0 58 10V20H0Z" fill="#2f8f55" />
        <rect x="13" y="-5" width="5" height="12" rx="2.5" fill="#14532d" />
        <rect x="40" y="-5" width="5" height="12" rx="2.5" fill="#14532d" />
        <g fill="#cfe3c4">
          <circle cx="15" cy="31" r="3" />
          <circle cx="28" cy="31" r="3" />
          <circle cx="41" cy="31" r="3" />
          <circle cx="15" cy="43" r="3" />
          <circle cx="41" cy="43" r="3" />
        </g>
        <circle cx="28" cy="43" r="4.5" fill="#2f8f55" />
        <path d="M25.5 43L27.4 45L31 41" stroke="#fffdf6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </g>

      {/* floating leaf */}
      <g transform="translate(176 42) rotate(18)">
        <path d="M0 16C0 6 8 -2 18 -4C18 8 10 16 0 16Z" fill="#4faa58" />
        <path d="M2 14C6 9 11 5 16 1" stroke="#a7e3a2" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(24 104) rotate(-24)" opacity="0.8">
        <path d="M0 12C0 4 6 -2 14 -3C14 6 8 12 0 12Z" fill="#6bbf63" />
      </g>

      {/* produce */}
      <g>
        <path d="M70 120C64 96 70 76 86 64C92 86 86 106 80 122Z" fill="url(#harvest-leaf)" />
        <path d="M88 118C86 92 96 72 114 62C114 88 106 108 96 120Z" fill="#4faa58" />
        <path d="M104 118C108 92 122 76 140 70C136 94 124 110 112 120Z" fill="#3d9a50" />
        <path d="M138 120C146 98 160 86 176 84C168 104 156 116 144 122Z" fill="url(#harvest-leaf)" />
        <circle cx="86" cy="120" r="12" fill="url(#harvest-tomato)" />
        <circle cx="112" cy="117" r="13" fill="url(#harvest-tomato)" />
        <circle cx="140" cy="121" r="11" fill="url(#harvest-tomato)" />
        <circle cx="82" cy="115" r="5" fill="#ff9d86" opacity="0.6" />
        <ellipse cx="160" cy="112" rx="13" ry="9" fill="url(#harvest-eggplant)" transform="rotate(-20 160 112)" />
        <path d="M166 100C170 95 175 94 179 95C175 100 171 103 166 103Z" fill="#3f7d3f" />
        <path d="M66 124C62 108 64 96 72 88C76 104 74 116 72 126Z" fill="url(#harvest-carrot)" />
        <path d="M128 114C132 102 142 94 154 94C148 106 140 114 132 118Z" fill="#f2c14e" />
        <circle cx="54" cy="124" r="9" fill="#7cc24f" />
      </g>

      {/* crate */}
      <rect x="42" y="118" width="136" height="74" rx="8" fill="url(#harvest-crate)" stroke="#8a5a30" strokeWidth="1.6" />
      <rect x="42" y="118" width="136" height="15" rx="7" fill="url(#harvest-crate-top)" />
      <path d="M62 133V192M88 133V192M132 133V192M158 133V192" stroke="#8a5a30" strokeWidth="1.6" opacity="0.4" />
      <path d="M44 168H176M44 182H176" stroke="#8a5a30" strokeWidth="1.4" opacity="0.3" />
      <rect x="50" y="146" width="12" height="20" rx="5" fill="#7a4e2a" opacity="0.4" />
      <rect x="158" y="146" width="12" height="20" rx="5" fill="#7a4e2a" opacity="0.4" />

      {/* sparkles */}
      <g fill="#d9b66f" opacity="0.8">
        <circle cx="190" cy="146" r="2.5" />
        <circle cx="200" cy="126" r="1.8" />
        <circle cx="28" cy="146" r="2" />
      </g>
    </svg>
  )
}

export { FarmerStageArt, HarvestStageArt }
