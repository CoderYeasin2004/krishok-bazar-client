import { cn } from "@/lib/utils"

type ArtProps = { className?: string }

const ctaTrees = [
  { x: 30, y: 196, s: 1.3 },
  { x: 130, y: 190, s: 1.1 },
  { x: 230, y: 198, s: 1.4 },
  { x: 340, y: 192, s: 1.2 },
  { x: 450, y: 198, s: 1.5 },
  { x: 560, y: 190, s: 1.15 },
  { x: 690, y: 198, s: 1.4 },
  { x: 810, y: 192, s: 1.2 },
  { x: 930, y: 198, s: 1.45 },
  { x: 1060, y: 190, s: 1.2 },
  { x: 1180, y: 198, s: 1.4 },
  { x: 1310, y: 192, s: 1.15 },
  { x: 1430, y: 198, s: 1.35 },
  { x: 1550, y: 190, s: 1.5 },
]

const ctaPaddy = [
  { x: 60, y: 330, s: 0.9 },
  { x: 200, y: 360, s: 1.05 },
  { x: 350, y: 336, s: 0.95 },
  { x: 500, y: 372, s: 1.1 },
  { x: 650, y: 342, s: 1 },
  { x: 800, y: 378, s: 1.15 },
  { x: 950, y: 346, s: 1 },
  { x: 1100, y: 374, s: 1.1 },
  { x: 1250, y: 340, s: 0.95 },
  { x: 1400, y: 370, s: 1.15 },
  { x: 1540, y: 342, s: 1 },
  { x: 120, y: 440, s: 1.35 },
  { x: 300, y: 470, s: 1.5 },
  { x: 480, y: 444, s: 1.35 },
  { x: 660, y: 480, s: 1.55 },
  { x: 840, y: 450, s: 1.4 },
  { x: 1020, y: 484, s: 1.55 },
  { x: 1200, y: 448, s: 1.4 },
  { x: 1380, y: 480, s: 1.6 },
  { x: 1550, y: 452, s: 1.45 },
]

function CtaClump({
  x,
  y,
  scale = 1,
  tone = "#3d7a3c",
  opacity = 1,
}: {
  x: number
  y: number
  scale?: number
  tone?: string
  opacity?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={tone} opacity={opacity}>
      <path d="M0 0C-1 -12 -7 -22 -16 -30C-6 -22 -3 -10 1 0Z" />
      <path d="M0 0C0 -14 -3 -26 -8 -38C2 -26 4 -12 2 0Z" />
      <path d="M0 0C1 -13 5 -24 12 -32C8 -21 5 -10 3 0Z" />
      <path d="M0 0C2 -10 9 -18 18 -22C10 -14 6 -6 4 0Z" opacity="0.85" />
      <path d="M0 0C-2 -9 -8 -15 -17 -18C-8 -13 -4 -6 -2 0Z" opacity="0.85" />
    </g>
  )
}

function CtaLandscape({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 1600 520"
      preserveAspectRatio="xMidYMid slice"
      className={cn("size-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="cta-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0e6bf" />
          <stop offset="1" stopColor="#d5e3b2" />
        </linearGradient>
        <radialGradient id="cta-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff8d8" stopOpacity="0.95" />
          <stop offset="0.4" stopColor="#ffe9a8" stopOpacity="0.4" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cta-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#77a852" />
          <stop offset="0.45" stopColor="#54883f" />
          <stop offset="1" stopColor="#2b5f31" />
        </linearGradient>
        <linearGradient id="cta-hills" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9bd7e" />
          <stop offset="1" stopColor="#87a468" />
        </linearGradient>
      </defs>

      <rect width="1600" height="260" fill="url(#cta-sky)" />
      <circle cx="300" cy="120" r="180" fill="url(#cta-sun)" />
      <path
        d="M0 214C190 182 350 206 520 190C690 174 860 206 1040 190C1220 174 1400 202 1600 184V280H0Z"
        fill="url(#cta-hills)"
      />
      <g fill="#587f4b" opacity="0.85">
        {ctaTrees.map((tree, index) => (
          <g key={index} transform={`translate(${tree.x} ${tree.y}) scale(${tree.s})`}>
            <rect x="-2" y="-6" width="4" height="16" fill="#4a3a26" />
            <circle cx="0" cy="-20" r="16" />
            <circle cx="-13" cy="-12" r="11" />
            <circle cx="13" cy="-13" r="11" />
          </g>
        ))}
      </g>
      <path
        d="M0 246C260 228 520 250 800 236C1080 222 1340 248 1600 230V520H0Z"
        fill="url(#cta-field)"
      />
      <g stroke="#2f5f2c" strokeWidth="2" opacity="0.2" fill="none">
        <path d="M-40 292C330 272 700 310 1640 282" />
        <path d="M-40 334C350 312 740 350 1640 320" />
        <path d="M-40 386C380 360 780 400 1640 368" />
        <path d="M-40 446C410 418 820 460 1640 424" />
      </g>
      <g stroke="#b9d78d" strokeWidth="1.5" opacity="0.16" fill="none">
        <path d="M-40 288C330 268 700 306 1640 278" />
        <path d="M-40 330C350 308 740 346 1640 316" />
        <path d="M-40 382C380 356 780 396 1640 364" />
      </g>
      <g>
        {ctaPaddy.map((clump, index) => (
          <CtaClump
            key={index}
            {...clump}
            tone={index % 3 === 0 ? "#3d7a3c" : "#326b34"}
            opacity={0.95}
          />
        ))}
      </g>
      <g fill="#1f5229" opacity="0.85">
        <path d="M-30 520C30 440 80 396 190 366C120 430 80 474 50 530Z" />
        <path d="M120 530C150 460 210 416 310 402C250 450 200 486 180 540Z" />
        <path d="M1630 520C1580 450 1520 410 1420 396C1480 440 1530 480 1550 530Z" />
      </g>
    </svg>
  )
}

function ProduceBasket({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 340 280"
      className={cn("h-auto w-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="basket-wicker" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a96a" />
          <stop offset="0.5" stopColor="#c28f52" />
          <stop offset="1" stopColor="#94622f" />
        </linearGradient>
        <linearGradient id="basket-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6bd82" />
          <stop offset="1" stopColor="#b37f45" />
        </linearGradient>
        <linearGradient id="basket-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6cbf63" />
          <stop offset="1" stopColor="#2f8f4f" />
        </linearGradient>
        <linearGradient id="basket-tomato" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f07a63" />
          <stop offset="1" stopColor="#c23a34" />
        </linearGradient>
        <linearGradient id="basket-eggplant" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a6fb5" />
          <stop offset="1" stopColor="#5b3d7a" />
        </linearGradient>
        <linearGradient id="basket-carrot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5a54a" />
          <stop offset="1" stopColor="#d9772b" />
        </linearGradient>
        <clipPath id="basket-body-clip">
          <path d="M58 132H282L256 232Q250 248 232 248H108Q90 248 84 232Z" />
        </clipPath>
      </defs>

      <ellipse cx="170" cy="256" rx="118" ry="18" fill="#07130c" opacity="0.22" />

      {/* handle */}
      <path d="M92 136C96 52 244 52 248 136" stroke="#a9743d" strokeWidth="14" fill="none" strokeLinecap="round" />
      <path d="M96 132C102 64 238 64 244 132" stroke="#d9a96a" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.85" />

      {/* greens behind */}
      <g>
        <path d="M96 132C72 104 70 78 84 58C100 76 110 102 112 128Z" fill="url(#basket-leaf)" />
        <path d="M112 128C104 92 112 64 134 48C140 74 134 104 126 128Z" fill="#4faa58" />
        <path d="M120 126C128 94 148 74 172 68C168 96 152 116 132 128Z" fill="#3d9a50" />
        <path d="M86 128C64 120 48 104 44 84C64 90 80 104 90 122Z" fill="#5cb45f" />
      </g>

      {/* produce */}
      <g>
        <ellipse cx="196" cy="106" rx="26" ry="22" fill="url(#basket-eggplant)" transform="rotate(-18 196 106)" />
        <path d="M212 88C218 82 224 80 228 82C224 88 220 90 214 90Z" fill="#3f7d3f" />
        <circle cx="232" cy="124" r="20" fill="url(#basket-tomato)" />
        <circle cx="258" cy="132" r="16" fill="url(#basket-tomato)" />
        <circle cx="160" cy="120" r="18" fill="url(#basket-tomato)" />
        <circle cx="150" cy="112" r="7" fill="#ff9d86" opacity="0.55" />
        <path d="M62 128C58 106 64 92 78 84C82 104 78 118 72 130Z" fill="url(#basket-carrot)" />
        <path d="M74 128C78 104 90 92 106 88C102 108 94 120 84 130Z" fill="#e98b3a" />
        <path d="M86 126C92 108 106 98 122 96C114 112 104 122 92 128Z" fill="#f2c14e" />
        <circle cx="118" cy="126" r="14" fill="#7cc24f" />
        <circle cx="142" cy="130" r="11" fill="#f2c14e" />
        <path d="M100 112C108 100 122 94 136 96" stroke="#2f8f4f" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>

      {/* body */}
      <path d="M58 132H282L256 232Q250 248 232 248H108Q90 248 84 232Z" fill="url(#basket-wicker)" />
      <g clipPath="url(#basket-body-clip)" stroke="#7c4f26" strokeWidth="2" opacity="0.35">
        <path d="M40 152H300M40 174H300M40 196H300M40 218H300M40 240H300" />
        <path d="M78 130L92 250M118 130L126 250M158 130L160 250M198 130L194 250M238 130L228 250M274 130L260 250" />
      </g>
      <g clipPath="url(#basket-body-clip)" stroke="#f2d3a0" strokeWidth="1.2" opacity="0.25">
        <path d="M40 162H300M40 184H300M40 206H300M40 228H300" />
      </g>

      {/* rim */}
      <rect x="52" y="120" width="236" height="24" rx="12" fill="url(#basket-rim)" />
      <rect x="60" y="124" width="220" height="7" rx="3.5" fill="#f4d7a7" opacity="0.55" />
      <path d="M66 142H274" stroke="#8a5a30" strokeWidth="2" opacity="0.4" />

      {/* little details */}
      <path d="M206 246C212 240 220 238 228 240" stroke="#7c4f26" strokeWidth="3" opacity="0.4" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export { CtaLandscape, ProduceBasket }
