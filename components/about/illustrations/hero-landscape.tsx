import { cn } from "@/lib/utils"

type ArtProps = { className?: string }

const farTrees = [
  { x: 60, y: 344, s: 1.2 },
  { x: 150, y: 340, s: 1.5 },
  { x: 250, y: 346, s: 1.05 },
  { x: 330, y: 342, s: 1.35 },
  { x: 440, y: 346, s: 1.1 },
  { x: 530, y: 340, s: 1.5 },
  { x: 640, y: 344, s: 1.2 },
  { x: 730, y: 342, s: 1.45 },
  { x: 820, y: 346, s: 1.1 },
  { x: 900, y: 340, s: 1.3 },
  { x: 1010, y: 344, s: 1.55 },
  { x: 1090, y: 346, s: 1.05 },
  { x: 1360, y: 342, s: 1.3 },
  { x: 1450, y: 344, s: 1.6 },
  { x: 1550, y: 340, s: 1.35 },
]

const paddyFar = [
  { x: 40, y: 384 },
  { x: 120, y: 392 },
  { x: 200, y: 380 },
  { x: 285, y: 396 },
  { x: 370, y: 386 },
  { x: 455, y: 398 },
  { x: 545, y: 382 },
  { x: 630, y: 394 },
  { x: 720, y: 386 },
  { x: 810, y: 400 },
  { x: 900, y: 384 },
  { x: 990, y: 396 },
  { x: 1080, y: 388 },
  { x: 1170, y: 398 },
  { x: 1260, y: 384 },
  { x: 1350, y: 396 },
  { x: 1440, y: 388 },
  { x: 1530, y: 398 },
]

const paddyMid = [
  { x: 20, y: 448, s: 0.85 },
  { x: 120, y: 466, s: 0.95 },
  { x: 230, y: 444, s: 0.8 },
  { x: 340, y: 470, s: 1 },
  { x: 450, y: 450, s: 0.85 },
  { x: 560, y: 474, s: 0.95 },
  { x: 670, y: 448, s: 0.8 },
  { x: 780, y: 472, s: 1 },
  { x: 890, y: 452, s: 0.9 },
  { x: 1000, y: 476, s: 1 },
  { x: 1110, y: 452, s: 0.85 },
  { x: 1220, y: 470, s: 0.95 },
  { x: 1330, y: 450, s: 0.85 },
  { x: 1450, y: 474, s: 1 },
  { x: 1560, y: 452, s: 0.9 },
  { x: 70, y: 520, s: 1.1 },
  { x: 210, y: 534, s: 1.2 },
  { x: 360, y: 514, s: 1.05 },
  { x: 500, y: 538, s: 1.2 },
  { x: 650, y: 518, s: 1.1 },
  { x: 800, y: 540, s: 1.25 },
  { x: 950, y: 520, s: 1.1 },
  { x: 1100, y: 536, s: 1.2 },
  { x: 1260, y: 518, s: 1.05 },
  { x: 1410, y: 538, s: 1.2 },
  { x: 1550, y: 516, s: 1.1 },
]

const paddyNear = [
  { x: 60, y: 620, s: 1.5 },
  { x: 230, y: 664, s: 1.7 },
  { x: 420, y: 632, s: 1.6 },
  { x: 590, y: 676, s: 1.8 },
  { x: 760, y: 642, s: 1.65 },
  { x: 930, y: 684, s: 1.85 },
  { x: 1090, y: 646, s: 1.6 },
  { x: 1260, y: 690, s: 1.9 },
  { x: 1430, y: 652, s: 1.7 },
  { x: 1560, y: 696, s: 1.85 },
]

function PaddyClump({
  x,
  y,
  scale = 1,
  tone = "#4f8a3f",
  opacity = 1,
}: {
  x: number
  y: number
  scale?: number
  tone?: string
  opacity?: number
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      opacity={opacity}
      fill={tone}
    >
      <path d="M0 0C-1 -12 -7 -22 -16 -30C-6 -22 -3 -10 1 0Z" />
      <path d="M0 0C0 -14 -3 -26 -8 -38C2 -26 4 -12 2 0Z" />
      <path d="M0 0C1 -13 5 -24 12 -32C8 -21 5 -10 3 0Z" />
      <path d="M0 0C2 -10 9 -18 18 -22C10 -14 6 -6 4 0Z" opacity="0.85" />
      <path d="M0 0C-2 -9 -8 -15 -17 -18C-8 -13 -4 -6 -2 0Z" opacity="0.85" />
    </g>
  )
}

function Tree({
  x,
  y,
  scale = 1,
  tone = "#6f9257",
  highlight = "#8fae70",
}: {
  x: number
  y: number
  scale?: number
  tone?: string
  highlight?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-2.5" y="-8" width="5" height="20" rx="2.5" fill="#5f4a2e" />
      <circle cx="0" cy="-26" r="18" fill={tone} />
      <circle cx="-15" cy="-17" r="13" fill={tone} />
      <circle cx="15" cy="-18" r="13" fill={tone} />
      <circle cx="-4" cy="-34" r="10" fill={highlight} opacity="0.5" />
      <circle cx="11" cy="-27" r="6" fill={highlight} opacity="0.35" />
    </g>
  )
}

function Palm({ x, y, scale = 1, tone = "#4f7846" }: { x: number; y: number; scale?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0C2 -40 -2 -74 6 -110" stroke="#6b5536" strokeWidth="6" fill="none" strokeLinecap="round" />
      <g fill={tone}>
        <path d="M6 -110C-12 -128 -34 -132 -52 -122C-30 -118 -12 -112 6 -110Z" />
        <path d="M6 -110C22 -132 46 -136 64 -124C42 -120 22 -114 6 -110Z" />
        <path d="M6 -110C-4 -134 -4 -154 6 -170C14 -150 14 -130 6 -110Z" />
        <path d="M6 -110C-18 -108 -38 -96 -48 -78C-28 -92 -10 -102 6 -110Z" opacity="0.85" />
        <path d="M6 -110C28 -106 46 -92 56 -74C38 -90 20 -100 6 -110Z" opacity="0.85" />
      </g>
      <circle cx="6" cy="-108" r="5" fill="#3d6038" />
    </g>
  )
}

function HeroFarmer() {
  return (
    <g transform="translate(1205 292) scale(1.06)">
      <ellipse cx="88" cy="350" rx="76" ry="14" fill="#14301e" opacity="0.32" />
      {/* feet */}
      <ellipse cx="62" cy="342" rx="19" ry="8" fill="#5a3f28" />
      <ellipse cx="112" cy="344" rx="19" ry="8" fill="#5a3f28" />
      <path d="M52 326h20v16h-20zM102 328h20v16h-20z" fill="#b57c4f" />

      {/* lungi */}
      <path d="M42 186Q88 200 134 186L142 300Q120 330 88 332Q56 330 34 300Z" fill="url(#hero-lungi)" />
      <path d="M42 186Q88 200 134 186L142 300Q120 330 88 332Q56 330 34 300Z" fill="url(#hero-plaid)" />
      <path d="M60 204C58 244 62 286 70 322" stroke="#1e3a2c" strokeWidth="2" opacity="0.35" fill="none" />
      <path d="M114 204C116 244 112 286 104 322" stroke="#1e3a2c" strokeWidth="2" opacity="0.35" fill="none" />

      {/* left arm */}
      <path d="M52 118C40 132 32 148 30 162" stroke="url(#hero-shirt)" strokeWidth="19" strokeLinecap="round" fill="none" />
      <circle cx="30" cy="168" r="9" fill="url(#hero-skin)" />

      {/* torso */}
      <path d="M46 116Q58 92 88 90Q118 92 130 116L136 196Q88 212 42 196Z" fill="url(#hero-shirt)" />
      <path d="M66 96C64 126 64 160 68 198" stroke="#bfb294" strokeWidth="2" opacity="0.5" fill="none" />
      <path d="M110 96C114 128 114 164 108 200" stroke="#bfb294" strokeWidth="2" opacity="0.45" fill="none" />
      <path d="M88 92V200" stroke="#c9bda0" strokeWidth="1.6" opacity="0.35" fill="none" />

      {/* neck + head */}
      <rect x="78" y="72" width="20" height="20" rx="8" fill="#b57c4f" />
      <ellipse cx="88" cy="62" rx="21" ry="23" fill="url(#hero-skin)" />
      <path d="M68 66C68 80 78 86 88 86C98 86 108 80 108 66C102 74 76 74 68 66Z" fill="#3a2a20" opacity="0.85" />
      <ellipse cx="108" cy="66" rx="5" ry="7" fill="#c08a5c" />

      {/* hat */}
      <ellipse cx="88" cy="44" rx="48" ry="12" fill="url(#hero-straw)" stroke="#b98a3f" strokeWidth="1.5" />
      <path d="M62 42Q64 10 88 10Q112 10 114 42Z" fill="url(#hero-straw)" />
      <path d="M63 36Q88 44 113 36L114 43Q88 51 62 43Z" fill="#a86a34" />
      <path d="M72 22Q84 14 100 18" stroke="#fff3cf" strokeWidth="2.5" opacity="0.5" fill="none" strokeLinecap="round" />

      {/* hoe */}
      <path d="M150 102L264 -4" stroke="#7c5531" strokeWidth="7" strokeLinecap="round" />
      <path d="M152 99L262 -4" stroke="#b08356" strokeWidth="2" opacity="0.6" strokeLinecap="round" />
      <path d="M252 -16Q278 -26 292 -4Q280 14 254 6Z" fill="#9aa3a0" stroke="#6b7472" strokeWidth="2" />
      <path d="M262 -12Q278 -16 286 -4" stroke="#d6dddb" strokeWidth="2" opacity="0.6" fill="none" />

      {/* right arm over shoulder */}
      <path d="M126 118C140 112 152 100 160 84" stroke="url(#hero-shirt)" strokeWidth="19" strokeLinecap="round" fill="none" />
      <path d="M158 88C165 85 169 83 170 80" stroke="url(#hero-skin)" strokeWidth="14" strokeLinecap="round" fill="none" />
      <circle cx="171" cy="79" r="9" fill="url(#hero-skin)" />
      <path d="M160 112Q156 96 164 84" stroke="#bfb294" strokeWidth="2" opacity="0.45" fill="none" />
    </g>
  )
}

function HeroLandscape({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 1600 760"
      preserveAspectRatio="xMaxYMid slice"
      className={cn("size-full", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d9a4" />
          <stop offset="0.4" stopColor="#f1eac6" />
          <stop offset="0.72" stopColor="#dfe7bd" />
          <stop offset="1" stopColor="#c9dca6" />
        </linearGradient>
        <radialGradient id="hero-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe8" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffeab2" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffeab2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-hills" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bdcf95" />
          <stop offset="1" stopColor="#9db57c" />
        </linearGradient>
        <linearGradient id="hero-field-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#96b46e" />
          <stop offset="1" stopColor="#759958" />
        </linearGradient>
        <linearGradient id="hero-field-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#699b4c" />
          <stop offset="1" stopColor="#48793a" />
        </linearGradient>
        <linearGradient id="hero-field-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#457f37" />
          <stop offset="1" stopColor="#25562d" />
        </linearGradient>
        <linearGradient id="hero-blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6fae4e" />
          <stop offset="1" stopColor="#285f30" />
        </linearGradient>
        <linearGradient id="hero-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f0dc" />
          <stop offset="1" stopColor="#d6cbb0" />
        </linearGradient>
        <linearGradient id="hero-lungi" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4d7859" />
          <stop offset="1" stopColor="#294c3a" />
        </linearGradient>
        <linearGradient id="hero-straw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d592" />
          <stop offset="1" stopColor="#d3a457" />
        </linearGradient>
        <linearGradient id="hero-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dba676" />
          <stop offset="1" stopColor="#b47b4e" />
        </linearGradient>
        <pattern id="hero-plaid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 0H16M0 0V16" stroke="#9dbf99" strokeWidth="1.6" opacity="0.5" />
          <path d="M8 0V16M0 8H16" stroke="#b45f45" strokeWidth="1.1" opacity="0.35" />
        </pattern>
        <linearGradient id="hero-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f0d6" stopOpacity="0.85" />
          <stop offset="1" stopColor="#f7f0d6" stopOpacity="0" />
        </linearGradient>
        <filter id="hero-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* sky */}
      <rect width="1600" height="470" fill="url(#hero-sky)" />
      <g fill="#fff6d6" opacity="0.14">
        <path d="M1180 170L900 0H1050Z" />
        <path d="M1180 170L1310 0H1460Z" />
        <path d="M1180 170L690 40L730 0Z" />
      </g>
      <circle cx="1180" cy="168" r="210" fill="url(#hero-sun)" />
      <circle cx="1180" cy="168" r="54" fill="#fff8dd" opacity="0.92" />

      {/* clouds */}
      <g fill="#fffdf3" filter="url(#hero-soft)">
        <ellipse cx="270" cy="128" rx="160" ry="36" opacity="0.55" />
        <ellipse cx="440" cy="150" rx="120" ry="28" opacity="0.42" />
        <ellipse cx="960" cy="108" rx="140" ry="30" opacity="0.38" />
        <ellipse cx="1430" cy="132" rx="170" ry="32" opacity="0.3" />
      </g>

      {/* birds */}
      <g stroke="#5c6b4a" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.55">
        <path d="M330 210q9-8 18 0q9-8 18 0" />
        <path d="M386 188q7-6 14 0q7-6 14 0" />
        <path d="M940 198q8-7 16 0q8-7 16 0" />
      </g>

      {/* hills */}
      <path
        d="M0 340C170 300 320 322 470 306C620 290 760 326 930 310C1090 296 1230 322 1390 300C1470 288 1545 302 1600 294V420H0Z"
        fill="url(#hero-hills)"
      />

      {/* tree line */}
      <g opacity="0.9">
        {farTrees.map((tree, index) => (
          <Tree key={index} {...tree} tone={index % 3 === 0 ? "#6b8f56" : "#7c9c62"} highlight="#a9c285" />
        ))}
      </g>

      {/* village */}
      <g transform="translate(880 296)">
        <path d="M-10 32L36 6L82 32Z" fill="#8b6a4a" />
        <rect x="0" y="30" width="72" height="44" fill="#e9dfc6" />
        <rect x="8" y="40" width="14" height="16" rx="2" fill="#6e5b42" />
        <rect x="48" y="40" width="14" height="16" rx="2" fill="#6e5b42" />
        <rect x="30" y="46" width="12" height="28" rx="2" fill="#5a4a37" />
        <path d="M-14 32L36 2L86 32" stroke="#6f5339" strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(1030 306) scale(0.8)">
        <path d="M-10 32L36 6L82 32Z" fill="#94724f" />
        <rect x="0" y="30" width="72" height="40" fill="#e3d7bc" />
        <rect x="14" y="40" width="12" height="14" rx="2" fill="#6e5b42" />
        <rect x="44" y="40" width="12" height="14" rx="2" fill="#6e5b42" />
      </g>
      <Palm x={1222} y={344} scale={1} />
      <Palm x={1468} y={340} scale={1.15} />
      <Palm x={1560} y={346} scale={0.85} />

      {/* fields */}
      <path
        d="M0 362C250 344 520 362 800 350C1080 338 1340 356 1600 342V760H0Z"
        fill="url(#hero-field-far)"
      />
      <path
        d="M0 430C280 410 560 438 840 420C1120 402 1360 430 1600 412V760H0Z"
        fill="url(#hero-field-mid)"
      />
      <g stroke="#3c6b38" strokeWidth="2" opacity="0.18" fill="none">
        <path d="M-60 400C320 380 700 420 1660 392" />
        <path d="M-60 432C340 410 720 450 1660 420" />
        <path d="M-60 470C360 446 760 486 1660 452" />
        <path d="M-60 514C380 488 800 530 1660 492" />
        <path d="M-60 566C400 538 840 582 1660 540" />
      </g>
      <g stroke="#b7d48a" strokeWidth="1.6" opacity="0.16" fill="none">
        <path d="M-60 396C320 376 700 416 1660 388" />
        <path d="M-60 428C340 406 720 446 1660 416" />
        <path d="M-60 466C360 442 760 482 1660 448" />
      </g>

      {/* field texture */}
      <g>
        {paddyFar.map((clump, index) => (
          <PaddyClump key={`f${index}`} {...clump} scale={0.5} tone="#7ea55c" opacity={0.85} />
        ))}
        {paddyMid.map((clump, index) => (
          <PaddyClump
            key={`m${index}`}
            {...clump}
            scale={clump.s}
            tone={index % 2 === 0 ? "#4f8a3f" : "#5b9646"}
            opacity={0.95}
          />
        ))}
      </g>

      <path
        d="M0 560C260 538 540 566 820 548C1100 530 1360 558 1600 540V760H0Z"
        fill="url(#hero-field-near)"
      />

      {/* horizon haze */}
      <rect x="0" y="300" width="1600" height="110" fill="url(#hero-haze)" opacity="0.45" />

      {/* farmer */}
      <HeroFarmer />

      {/* near texture */}
      <g>
        {paddyNear.map((clump, index) => (
          <PaddyClump
            key={`n${index}`}
            {...clump}
            scale={clump.s}
            tone={index % 2 === 0 ? "#2f6b34" : "#27602f"}
          />
        ))}
      </g>

      {/* foreground blades */}
      <g fill="url(#hero-blade)">
        <path d="M-30 780C20 690 70 620 180 580C110 660 70 720 40 790Z" opacity="0.95" />
        <path d="M60 780C90 690 140 640 250 620C190 680 150 730 130 790Z" opacity="0.85" />
        <path d="M170 790C200 730 260 690 340 680C290 720 250 760 230 800Z" opacity="0.7" />
        <path d="M1630 760C1570 690 1500 640 1390 620C1460 680 1510 730 1540 780Z" opacity="0.9" />
        <path d="M1520 790C1480 720 1420 690 1330 680C1390 720 1430 760 1450 800Z" opacity="0.75" />
      </g>
    </svg>
  )
}

export { HeroLandscape }
export type { ArtProps }
