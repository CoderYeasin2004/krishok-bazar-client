"use client"

import { useTranslation } from "@/components/language-provider"
import { cn } from "@/lib/utils"

type ArtProps = { className?: string }

function MarketStageArt({ className }: ArtProps) {
  const { t } = useTranslation()

  return (
    <svg
      viewBox="0 0 220 210"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="market-panel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f6b41" />
          <stop offset="1" stopColor="#12442b" />
        </linearGradient>
        <linearGradient id="market-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c99358" />
          <stop offset="1" stopColor="#8a5a30" />
        </linearGradient>
        <linearGradient id="market-sign" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf4" />
          <stop offset="1" stopColor="#f1ecd8" />
        </linearGradient>
        <linearGradient id="market-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ccd6f" />
          <stop offset="1" stopColor="#2f8f4f" />
        </linearGradient>
        <linearGradient id="market-tomato" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f07a63" />
          <stop offset="1" stopColor="#bf3a33" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="200" rx="96" ry="11" fill="#14301e" opacity="0.16" />
      <ellipse cx="110" cy="199" rx="64" ry="6" fill="#14301e" opacity="0.12" />

      {/* signboard */}
      <g>
        <rect x="26" y="6" width="168" height="38" rx="11" fill="url(#market-sign)" stroke="#cfe0c2" strokeWidth="1.6" />
        <rect x="32" y="11" width="156" height="28" rx="7" fill="none" stroke="#e2ecd8" strokeWidth="1" />
        <text
          x="110"
          y="30"
          textAnchor="middle"
          fill="#14532d"
          fontSize="14"
          fontWeight="700"
          letterSpacing="0.2"
        >
          {t("brand.nameFirst")} {t("brand.nameSecond")}
        </text>
        <path d="M44 44L44 48M176 44L176 48" stroke="#b98a3f" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* awning */}
      <g>
        <path d="M18 48H202L194 70H26Z" fill="#f8f4e4" />
        <path d="M18 48H36L32 70H24Z" fill="#2f8f55" />
        <path d="M54 48H72L70 70H62Z" fill="#2f8f55" />
        <path d="M90 48H108L108 70H100Z" fill="#2f8f55" />
        <path d="M126 48H144L146 70H138Z" fill="#2f8f55" />
        <path d="M162 48H180L184 70H176Z" fill="#2f8f55" />
        <path d="M18 48H202" stroke="#14532d" strokeWidth="2" opacity="0.35" />
        <g>
          <circle cx="27" cy="70" r="8" fill="#f8f4e4" />
          <circle cx="45" cy="70" r="8" fill="#2f8f55" />
          <circle cx="63" cy="70" r="8" fill="#f8f4e4" />
          <circle cx="81" cy="70" r="8" fill="#2f8f55" />
          <circle cx="99" cy="70" r="8" fill="#f8f4e4" />
          <circle cx="117" cy="70" r="8" fill="#2f8f55" />
          <circle cx="135" cy="70" r="8" fill="#f8f4e4" />
          <circle cx="153" cy="70" r="8" fill="#2f8f55" />
          <circle cx="171" cy="70" r="8" fill="#f8f4e4" />
          <circle cx="189" cy="70" r="8" fill="#2f8f55" />
        </g>
      </g>

      {/* posts */}
      <rect x="28" y="70" width="7" height="118" rx="3" fill="#8a5a30" />
      <rect x="185" y="70" width="7" height="118" rx="3" fill="#8a5a30" />

      {/* back panel */}
      <rect x="40" y="70" width="140" height="104" rx="4" fill="url(#market-panel)" />
      <rect x="46" y="76" width="128" height="92" rx="3" fill="none" stroke="#3f8057" strokeWidth="1.2" opacity="0.7" />

      {/* hanging lights */}
      <g fill="#f6d98a">
        <circle cx="62" cy="80" r="2.2" />
        <circle cx="88" cy="80" r="2.2" />
        <circle cx="132" cy="80" r="2.2" />
        <circle cx="158" cy="80" r="2.2" />
      </g>

      {/* shelves + produce */}
      <rect x="46" y="104" width="128" height="6" rx="2" fill="url(#market-wood)" />
      <rect x="46" y="136" width="128" height="6" rx="2" fill="url(#market-wood)" />

      <g>
        <circle cx="58" cy="98" r="6" fill="url(#market-tomato)" />
        <circle cx="72" cy="97" r="6" fill="#f2c14e" />
        <circle cx="86" cy="98" r="6" fill="url(#market-tomato)" />
        <path d="M98 100C98 92 103 87 111 86C111 94 106 100 98 100Z" fill="url(#market-leaf)" />
        <path d="M112 100C114 92 120 88 128 88C126 95 120 100 112 100Z" fill="#4faa58" />
        <circle cx="140" cy="98" r="6" fill="#7cc24f" />
        <circle cx="154" cy="98" r="6" fill="#f2c14e" />
        <circle cx="168" cy="98" r="6" fill="url(#market-tomato)" />
      </g>

      <g>
        <path d="M54 132C54 122 60 116 70 114C70 124 64 130 54 132Z" fill="url(#market-leaf)" />
        <circle cx="82" cy="129" r="6" fill="url(#market-tomato)" />
        <circle cx="96" cy="130" r="6" fill="#7cc24f" />
        <circle cx="110" cy="129" r="6" fill="#f2c14e" />
        <path d="M120 132C120 124 126 118 136 118C136 126 130 132 120 132Z" fill="#4faa58" />
        <circle cx="148" cy="129" r="6" fill="url(#market-tomato)" />
        <circle cx="162" cy="130" r="6" fill="#7cc24f" />
      </g>

      {/* counter */}
      <rect x="34" y="150" width="152" height="13" rx="4" fill="url(#market-wood)" />
      <rect x="40" y="163" width="140" height="24" rx="2" fill="#7a4e2a" />
      <path d="M56 163V187M80 163V187M104 163V187M128 163V187M152 163V187" stroke="#5f3d20" strokeWidth="2" opacity="0.5" />

      {/* basket on counter */}
      <g>
        <path d="M88 138C84 126 88 116 98 110C102 120 100 130 96 140Z" fill="url(#market-leaf)" />
        <circle cx="106" cy="138" r="7" fill="url(#market-tomato)" />
        <circle cx="122" cy="138" r="7" fill="#f2c14e" />
        <path d="M132 140C132 130 138 124 148 122C148 132 142 138 132 140Z" fill="#4faa58" />
        <path d="M82 138H150L144 152H88Z" fill="#b9824c" />
        <path d="M88 140H144M90 145H142" stroke="#8a5a30" strokeWidth="1.4" opacity="0.6" />
      </g>

      {/* base */}
      <rect x="28" y="188" width="164" height="6" rx="3" fill="#5f7f52" opacity="0.5" />
    </svg>
  )
}

function BuyerStageArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 220 210"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="buyer-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f8a6c" />
          <stop offset="1" stopColor="#23503f" />
        </linearGradient>
        <linearGradient id="buyer-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a172" />
          <stop offset="1" stopColor="#b07a4d" />
        </linearGradient>
        <linearGradient id="buyer-screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eafbef" />
          <stop offset="1" stopColor="#a7e6bd" />
        </linearGradient>
      </defs>

      <ellipse cx="110" cy="196" rx="74" ry="12" fill="#14301e" opacity="0.16" />
      <ellipse cx="110" cy="195" rx="48" ry="7" fill="#14301e" opacity="0.12" />

      {/* floating leaf */}
      <g transform="translate(30 74) rotate(-20)">
        <path d="M0 18C0 6 9 -3 21 -5C21 9 12 18 0 18Z" fill="#6bbf63" />
        <path d="M2 16C7 10 13 5 19 0" stroke="#b7e8ae" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </g>

      {/* body */}
      <path d="M62 132Q68 110 92 106H128Q152 110 158 132L162 188Q110 200 58 188Z" fill="url(#buyer-shirt)" />
      <path d="M92 110C90 128 90 152 92 188" stroke="#1b3f31" strokeWidth="2" opacity="0.35" fill="none" />
      <path d="M128 110C130 130 130 154 128 188" stroke="#1b3f31" strokeWidth="2" opacity="0.3" fill="none" />
      <path d="M96 112Q110 122 124 112" stroke="#8fbfa7" strokeWidth="2" opacity="0.5" fill="none" />

      {/* neck + head */}
      <rect x="100" y="88" width="20" height="20" rx="7" fill="#b07a4d" />
      <ellipse cx="110" cy="74" rx="21" ry="24" fill="url(#buyer-skin)" />
      <path d="M89 68C88 52 97 44 110 44C123 44 132 52 131 68C126 60 94 60 89 68Z" fill="#2b2320" />
      <path d="M92 80C92 94 100 101 110 101C120 101 128 94 128 80C124 91 96 91 92 80Z" fill="#3a2d26" opacity="0.9" />
      <ellipse cx="89" cy="76" rx="4.5" ry="6" fill="#c08a5c" />
      <circle cx="103" cy="72" r="1.8" fill="#2b2320" />
      <circle cx="117" cy="72" r="1.8" fill="#2b2320" />
      <path d="M100 67Q103 65 106 67M114 67Q117 65 120 67" stroke="#2b2320" strokeWidth="1.4" fill="none" strokeLinecap="round" />

      {/* left arm */}
      <path d="M68 136C62 148 58 158 57 166" stroke="url(#buyer-shirt)" strokeWidth="14" strokeLinecap="round" fill="none" />
      <circle cx="57" cy="170" r="7.5" fill="url(#buyer-skin)" />

      {/* right arm raised with phone */}
      <path d="M150 136C158 128 161 118 160 108" stroke="url(#buyer-shirt)" strokeWidth="14" strokeLinecap="round" fill="none" />
      <path d="M160 110C158 102 155 96 151 92" stroke="url(#buyer-skin)" strokeWidth="11" strokeLinecap="round" fill="none" />

      {/* phone */}
      <g transform="rotate(-8 148 74)">
        <rect x="132" y="50" width="30" height="52" rx="6" fill="#16251c" />
        <rect x="135" y="54" width="24" height="44" rx="4" fill="url(#buyer-screen)" />
        <path d="M143 70H152L149 79H146Z" fill="#2f8f55" />
        <path d="M145 70C145 65 148 62 152 62" stroke="#2f8f55" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M139 86H155M139 91H151" stroke="#4a9a6c" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
        <circle cx="147" cy="50" r="1.2" fill="#4a5a50" />
      </g>
      <circle cx="149" cy="94" r="7.5" fill="url(#buyer-skin)" />
      <path d="M144 92C147 90 151 90 154 92" stroke="#a86c43" strokeWidth="1.3" opacity="0.55" fill="none" />
    </svg>
  )
}

function DeliveryStageArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 220 210"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="truck-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#43a566" />
          <stop offset="1" stopColor="#1d5f39" />
        </linearGradient>
        <linearGradient id="truck-cab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#63bf7f" />
          <stop offset="1" stopColor="#2a7a4c" />
        </linearGradient>
        <linearGradient id="truck-logo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbfdf6" />
          <stop offset="1" stopColor="#e3eed8" />
        </linearGradient>
        <linearGradient id="truck-window" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d8efe8" />
          <stop offset="1" stopColor="#8fbfb4" />
        </linearGradient>
      </defs>

      <ellipse cx="112" cy="190" rx="94" ry="12" fill="#14301e" opacity="0.16" />
      <ellipse cx="112" cy="189" rx="66" ry="7" fill="#14301e" opacity="0.12" />

      {/* floating parcel */}
      <g transform="translate(164 34) rotate(8)">
        <rect x="0" y="0" width="36" height="30" rx="4" fill="#e0c295" stroke="#b98a3f" strokeWidth="1.2" />
        <path d="M0 10H36M18 0V30" stroke="#c9a468" strokeWidth="1.6" />
        <path d="M18 8C18 4 21 2 25 1C25 5 22 8 18 8Z" fill="#3d9a50" />
      </g>

      {/* motion lines */}
      <g stroke="#7fb37a" strokeWidth="3" strokeLinecap="round" opacity="0.6">
        <path d="M4 96H22" />
        <path d="M0 112H18" />
        <path d="M8 128H24" />
      </g>

      {/* cargo box */}
      <rect x="26" y="78" width="116" height="70" rx="8" fill="url(#truck-box)" stroke="#14532d" strokeWidth="1.6" />
      <rect x="26" y="78" width="116" height="10" rx="5" fill="#5cb87a" opacity="0.55" />
      <path d="M92 88V148" stroke="#14532d" strokeWidth="1.6" opacity="0.25" />

      {/* logo */}
      <rect x="56" y="96" width="48" height="38" rx="9" fill="url(#truck-logo)" />
      <path d="M80 122V112" stroke="#2f8f55" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M79 114C75 108 69 106 64 107C65 113 71 117 79 114Z" fill="#3d9a50" />
      <path d="M81 113C84 106 90 103 96 104C95 111 89 115 81 113Z" fill="#2f8f55" />
      <rect x="72" y="121" width="16" height="5" rx="2.5" fill="#8a5a30" />

      {/* cab */}
      <path d="M142 92H166Q178 92 182 104L188 118V140Q188 148 180 148H142Z" fill="url(#truck-cab)" stroke="#14532d" strokeWidth="1.6" />
      <path d="M149 98H165L176 118H149Z" fill="url(#truck-window)" />
      <path d="M178 118H186V136H178Z" fill="#8fbfb4" opacity="0.45" />
      <path d="M148 128H164" stroke="#14532d" strokeWidth="2" opacity="0.3" />
      <rect x="160" y="134" width="8" height="3" rx="1.5" fill="#d7e5cf" />
      <rect x="184" y="118" width="5" height="14" rx="2" fill="#f6d98a" />

      {/* wheels */}
      <g>
        <circle cx="62" cy="150" r="17" fill="#1c2620" />
        <circle cx="62" cy="150" r="8" fill="#9aa8a0" />
        <circle cx="62" cy="150" r="3" fill="#d7dcd8" />
        <circle cx="166" cy="150" r="17" fill="#1c2620" />
        <circle cx="166" cy="150" r="8" fill="#9aa8a0" />
        <circle cx="166" cy="150" r="3" fill="#d7dcd8" />
      </g>
      <rect x="24" y="158" width="164" height="6" rx="3" fill="#14532d" opacity="0.5" />
      <rect x="184" y="142" width="8" height="8" rx="2" fill="#f2c14e" />
    </svg>
  )
}

export { MarketStageArt, BuyerStageArt, DeliveryStageArt }
