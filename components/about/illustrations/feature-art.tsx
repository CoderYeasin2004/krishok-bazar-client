import { cn } from "@/lib/utils"

type ArtProps = { className?: string }

function SeedlingHandsArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 260 240"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="seed-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2b184" />
          <stop offset="1" stopColor="#b98052" />
        </linearGradient>
        <linearGradient id="seed-soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8f6236" />
          <stop offset="1" stopColor="#5b3b20" />
        </linearGradient>
        <linearGradient id="seed-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ccd6f" />
          <stop offset="1" stopColor="#2f8f4f" />
        </linearGradient>
      </defs>

      <ellipse cx="130" cy="220" rx="88" ry="12" fill="#14301e" opacity="0.12" />

      {/* forearms */}
      <path d="M28 216C46 202 60 194 76 190" stroke="url(#seed-skin)" strokeWidth="26" strokeLinecap="round" fill="none" />
      <path d="M232 216C214 202 200 194 184 190" stroke="url(#seed-skin)" strokeWidth="26" strokeLinecap="round" fill="none" />

      {/* palms */}
      <path d="M56 160C72 148 96 152 104 168L108 186C104 204 84 214 68 206C54 200 46 184 50 168Z" fill="url(#seed-skin)" />
      <path d="M204 160C188 148 164 152 156 168L152 186C156 204 176 214 192 206C206 200 214 184 210 168Z" fill="url(#seed-skin)" />
      <g stroke="#a86c43" strokeWidth="1.8" opacity="0.45" fill="none" strokeLinecap="round">
        <path d="M64 168C74 168 84 172 92 180" />
        <path d="M60 180C70 180 80 184 88 190" />
        <path d="M196 168C186 168 176 172 168 180" />
        <path d="M200 180C190 180 180 184 172 190" />
      </g>

      {/* soil */}
      <path d="M94 164C96 142 111 130 130 130C149 130 164 142 166 164C159 181 145 189 130 189C115 189 101 181 94 164Z" fill="url(#seed-soil)" />
      <g fill="#3f2815" opacity="0.35">
        <circle cx="112" cy="166" r="2.2" />
        <circle cx="126" cy="174" r="1.8" />
        <circle cx="142" cy="164" r="2.4" />
        <circle cx="150" cy="176" r="1.6" />
        <circle cx="118" cy="182" r="1.5" />
      </g>
      <path d="M100 160C108 150 118 144 130 144" stroke="#a97a4a" strokeWidth="2" opacity="0.35" fill="none" />

      {/* sprout */}
      <path d="M130 138V96" stroke="#2f8f55" strokeWidth="5" strokeLinecap="round" />
      <path d="M128 116C118 98 100 90 86 92C94 110 110 119 128 116Z" fill="url(#seed-leaf)" />
      <path d="M132 112C140 90 158 78 176 78C171 100 154 113 132 112Z" fill="#3d9a50" />
      <path d="M130 98C127 86 132 75 143 68C145 81 140 92 130 98Z" fill="#63bf63" />
      <g stroke="#bdeab2" strokeWidth="1.6" opacity="0.65" fill="none" strokeLinecap="round">
        <path d="M126 114C114 106 102 100 92 98" />
        <path d="M133 110C145 99 157 90 169 84" />
      </g>

      {/* floating leaves */}
      <g transform="translate(206 92) rotate(18)">
        <path d="M0 16C0 6 8 -2 18 -4C18 8 10 16 0 16Z" fill="#6bbf63" opacity="0.85" />
      </g>
      <g transform="translate(44 108) rotate(-22)" opacity="0.7">
        <path d="M0 12C0 4 6 -2 14 -3C14 6 8 12 0 12Z" fill="#4faa58" />
      </g>
      <g fill="#d9b66f" opacity="0.7">
        <circle cx="220" cy="140" r="2.4" />
        <circle cx="36" cy="146" r="2" />
      </g>
    </svg>
  )
}

function VisionGlobeArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 260 240"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="globe-sphere" cx="0.34" cy="0.28" r="0.78">
          <stop offset="0" stopColor="#a9e0f0" />
          <stop offset="0.42" stopColor="#5fb0d4" />
          <stop offset="1" stopColor="#1d5a7d" />
        </radialGradient>
        <linearGradient id="globe-land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8fce74" />
          <stop offset="1" stopColor="#3f8f4b" />
        </linearGradient>
        <linearGradient id="globe-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7ccd6f" />
          <stop offset="1" stopColor="#2f8f4f" />
        </linearGradient>
        <clipPath id="globe-clip">
          <circle cx="130" cy="112" r="64" />
        </clipPath>
      </defs>

      <ellipse cx="130" cy="212" rx="92" ry="13" fill="#14301e" opacity="0.12" />
      <ellipse cx="130" cy="204" rx="78" ry="12" fill="#2f8f55" opacity="0.22" />

      {/* globe */}
      <circle cx="130" cy="112" r="64" fill="url(#globe-sphere)" />
      <g clipPath="url(#globe-clip)">
        <path d="M78 88C84 72 104 64 118 72C130 79 128 94 116 100C104 107 88 104 78 88Z" fill="url(#globe-land)" />
        <path d="M128 120C138 112 152 114 160 124C166 134 160 146 148 150C136 154 124 146 122 136C120 130 123 124 128 120Z" fill="url(#globe-land)" />
        <path d="M92 138C100 132 112 134 116 144C120 154 112 164 100 164C90 164 84 152 92 138Z" fill="url(#globe-land)" />
        <path d="M158 76C166 70 178 74 180 84C182 94 172 100 162 96C154 92 152 82 158 76Z" fill="url(#globe-land)" opacity="0.9" />
        <g fill="none" stroke="#e3f5fb" opacity="0.22">
          <ellipse cx="130" cy="112" rx="64" ry="20" strokeWidth="1.5" />
          <ellipse cx="130" cy="112" rx="64" ry="42" strokeWidth="1.5" />
          <ellipse cx="130" cy="112" rx="26" ry="64" strokeWidth="1.5" />
        </g>
        <ellipse cx="106" cy="82" rx="34" ry="21" fill="#ffffff" opacity="0.18" transform="rotate(-28 106 82)" />
      </g>
      <circle cx="130" cy="112" r="64" fill="none" stroke="#bfe8f4" strokeWidth="1.4" opacity="0.5" />

      {/* orbit */}
      <ellipse
        cx="130"
        cy="112"
        rx="96"
        ry="30"
        fill="none"
        stroke="#d9b66f"
        strokeWidth="1.6"
        opacity="0.6"
        transform="rotate(-16 130 112)"
        strokeDasharray="3 7"
      />

      {/* base plants */}
      <g>
        <path d="M70 202V176" stroke="#2f8f55" strokeWidth="3" strokeLinecap="round" />
        <path d="M69 186C61 174 49 168 38 170C45 183 56 189 69 186Z" fill="url(#globe-leaf)" />
        <path d="M71 182C77 168 88 160 101 160C97 175 86 184 71 182Z" fill="#3d9a50" />

        <path d="M194 204V184" stroke="#2f8f55" strokeWidth="3" strokeLinecap="round" />
        <path d="M193 192C187 182 178 177 169 178C174 189 183 194 193 192Z" fill="#4faa58" />
        <path d="M195 190C200 179 208 173 218 173C215 184 207 191 195 190Z" fill="#3d9a50" />

        <path d="M130 206V194" stroke="#2f8f55" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M129 199C124 192 117 189 110 190C114 198 121 201 129 199Z" fill="#63bf63" />
        <path d="M131 198C135 190 141 186 149 186C146 194 140 199 131 198Z" fill="#4faa58" />
      </g>
      <g stroke="#4f8a3f" strokeWidth="2" strokeLinecap="round" opacity="0.8">
        <path d="M58 206C60 198 62 192 66 188" />
        <path d="M62 206C66 200 70 196 76 194" />
        <path d="M204 206C202 198 200 192 196 188" />
        <path d="M200 206C196 200 192 196 186 194" />
      </g>

      {/* floating leaves */}
      <g transform="translate(214 62) rotate(20)">
        <path d="M0 14C0 5 7 -1 16 -3C16 7 9 14 0 14Z" fill="#6bbf63" opacity="0.8" />
      </g>
      <g fill="#d9b66f" opacity="0.7">
        <circle cx="42" cy="70" r="2.4" />
        <circle cx="226" cy="132" r="2" />
      </g>
    </svg>
  )
}

function FarmersIcon({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="why-farmers-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#63bf7f" />
          <stop offset="1" stopColor="#1f6b41" />
        </linearGradient>
        <linearGradient id="why-farmers-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0ab7b" />
          <stop offset="1" stopColor="#b98052" />
        </linearGradient>
        <linearGradient id="why-farmers-hat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d794" />
          <stop offset="1" stopColor="#d2a357" />
        </linearGradient>
      </defs>

      <ellipse cx="40" cy="70" rx="28" ry="5" fill="#14301e" opacity="0.14" />

      {/* side figures */}
      <path d="M4 68V58C4 51 9 46 16 46C23 46 28 51 28 58V68Z" fill="#3d9a50" />
      <path d="M52 68V58C52 51 57 46 64 46C71 46 76 51 76 58V68Z" fill="#3d9a50" />
      <circle cx="16" cy="38" r="8" fill="url(#why-farmers-skin)" />
      <circle cx="64" cy="38" r="8" fill="url(#why-farmers-skin)" />
      <ellipse cx="16" cy="33" rx="12" ry="3.5" fill="url(#why-farmers-hat)" />
      <path d="M10 32Q11 22 16 22Q21 22 22 32Z" fill="url(#why-farmers-hat)" />
      <ellipse cx="64" cy="33" rx="12" ry="3.5" fill="url(#why-farmers-hat)" />
      <path d="M58 32Q59 22 64 22Q69 22 70 32Z" fill="url(#why-farmers-hat)" />

      {/* center figure */}
      <path d="M22 68V55C22 46 29 40 40 40C51 40 58 46 58 55V68Z" fill="url(#why-farmers-shirt)" />
      <path d="M40 42V68" stroke="#14532d" strokeWidth="1.4" opacity="0.25" />
      <circle cx="40" cy="30" r="10" fill="url(#why-farmers-skin)" />
      <ellipse cx="40" cy="24" rx="16" ry="4.5" fill="url(#why-farmers-hat)" />
      <path d="M31 23Q32 11 40 11Q48 11 49 23Z" fill="url(#why-farmers-hat)" />
      <path d="M32 20Q40 23 48 20" stroke="#a86a34" strokeWidth="1.4" opacity="0.7" fill="none" />
      <path d="M40 58C43 55 47 54 50 55C47 58 44 59 40 58Z" fill="#86efac" opacity="0.55" />
    </svg>
  )
}

function FairScaleIcon({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="why-scale-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0d59b" />
          <stop offset="1" stopColor="#b8862f" />
        </linearGradient>
        <linearGradient id="why-scale-green" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#63bf7f" />
          <stop offset="1" stopColor="#1f6b41" />
        </linearGradient>
      </defs>

      <ellipse cx="40" cy="68" rx="26" ry="5" fill="#14301e" opacity="0.14" />
      <ellipse cx="40" cy="64" rx="17" ry="4" fill="url(#why-scale-green)" />
      <rect x="38" y="24" width="4" height="40" rx="2" fill="url(#why-scale-gold)" />
      <circle cx="40" cy="24" r="4" fill="#f0d59b" />
      <rect x="10" y="22" width="60" height="4" rx="2" fill="url(#why-scale-gold)" />
      <circle cx="10" cy="24" r="2.5" fill="#f0d59b" />
      <circle cx="70" cy="24" r="2.5" fill="#f0d59b" />

      <g stroke="#c99a44" strokeWidth="1.4">
        <path d="M10 26L4 44M10 26L16 44" />
        <path d="M70 26L64 44M70 26L76 44" />
      </g>
      <path d="M2 44H18C18 52 13 56 10 56C7 56 2 52 2 44Z" fill="url(#why-scale-gold)" />
      <path d="M62 44H78C78 52 73 56 70 56C67 56 62 52 62 44Z" fill="url(#why-scale-gold)" />
      <path d="M4 46H16M64 46H76" stroke="#f8e8c4" strokeWidth="1.2" opacity="0.6" />
      <path d="M34 58H46" stroke="#14532d" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
    </svg>
  )
}

function LeafPairIcon({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="why-leaf-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a7e88f" />
          <stop offset="1" stopColor="#3f9a4f" />
        </linearGradient>
        <linearGradient id="why-leaf-b" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#63bf63" />
          <stop offset="1" stopColor="#1f6b41" />
        </linearGradient>
      </defs>

      <ellipse cx="40" cy="69" rx="24" ry="5" fill="#14301e" opacity="0.14" />
      <path d="M40 66C40 44 28 28 8 18C10 44 22 60 40 66Z" fill="url(#why-leaf-a)" />
      <path d="M40 66C40 42 52 24 72 14C70 42 58 60 40 66Z" fill="url(#why-leaf-b)" />
      <path d="M39 64C33 48 24 34 13 24" stroke="#e3fbd7" strokeWidth="1.8" opacity="0.65" fill="none" strokeLinecap="round" />
      <path d="M41 64C47 46 56 32 67 22" stroke="#d7f5cf" strokeWidth="1.8" opacity="0.55" fill="none" strokeLinecap="round" />
      <path d="M39 64C37 58 33 53 28 49" stroke="#d7f5cf" strokeWidth="1.3" opacity="0.45" fill="none" strokeLinecap="round" />
      <path d="M41 64C44 57 48 53 53 50" stroke="#d7f5cf" strokeWidth="1.3" opacity="0.4" fill="none" strokeLinecap="round" />
      <path d="M40 68V58" stroke="#2f8f55" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

function ShieldCheckIcon({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="why-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5cbf7c" />
          <stop offset="0.55" stopColor="#2f8f55" />
          <stop offset="1" stopColor="#14532d" />
        </linearGradient>
      </defs>

      <ellipse cx="40" cy="70" rx="24" ry="5" fill="#14301e" opacity="0.14" />
      <path
        d="M40 6L68 17V40C68 55 56 66 40 73C24 66 12 55 12 40V17Z"
        fill="url(#why-shield)"
      />
      <path
        d="M40 12L62 21V40C62 52 53 61 40 67C27 61 18 52 18 40V21Z"
        fill="none"
        stroke="#a7e3b3"
        strokeWidth="1.6"
        opacity="0.45"
      />
      <path d="M26 40L36 50L56 28" stroke="#f4fbf2" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M40 6L68 17" stroke="#c9f3d2" strokeWidth="1.6" opacity="0.5" />
      <ellipse cx="30" cy="22" rx="8" ry="12" fill="#ffffff" opacity="0.12" transform="rotate(-30 30 22)" />
    </svg>
  )
}

export {
  SeedlingHandsArt,
  VisionGlobeArt,
  FarmersIcon,
  FairScaleIcon,
  LeafPairIcon,
  ShieldCheckIcon,
}
