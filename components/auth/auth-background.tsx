"use client"

import { Leaf } from "lucide-react"
import { MotionConfig, motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

type LeafSpec = {
  left: string
  top: string
  size: number
  rotate: number
  delay: number
  duration: number
  drift: number
  tone: 1 | 2 | 3
  mobile: boolean
}

const leafTones: Record<LeafSpec["tone"], string> = {
  1: "text-[#4f9f4f] dark:text-[#86d47f]",
  2: "text-[#3c8b44] dark:text-[#6fc477]",
  3: "text-[#82c26a] dark:text-[#a8e38f]",
}

const leaves: LeafSpec[] = [
  {
    left: "6%",
    top: "15%",
    size: 34,
    rotate: -24,
    delay: 0,
    duration: 9,
    drift: 12,
    tone: 2,
    mobile: true,
  },
  {
    left: "84%",
    top: "16%",
    size: 30,
    rotate: 30,
    delay: 1.2,
    duration: 10,
    drift: 10,
    tone: 2,
    mobile: true,
  },
  {
    left: "3%",
    top: "74%",
    size: 38,
    rotate: -42,
    delay: 2.1,
    duration: 9.5,
    drift: 10,
    tone: 2,
    mobile: true,
  },
  {
    left: "93%",
    top: "70%",
    size: 34,
    rotate: 22,
    delay: 0.6,
    duration: 10.5,
    drift: 11,
    tone: 1,
    mobile: true,
  },
  {
    left: "13%",
    top: "34%",
    size: 22,
    rotate: 18,
    delay: 1.7,
    duration: 8.5,
    drift: 9,
    tone: 1,
    mobile: false,
  },
  {
    left: "22%",
    top: "46%",
    size: 16,
    rotate: -12,
    delay: 0.9,
    duration: 11,
    drift: 8,
    tone: 3,
    mobile: false,
  },
  {
    left: "29%",
    top: "17%",
    size: 16,
    rotate: 28,
    delay: 2.6,
    duration: 9,
    drift: 7,
    tone: 3,
    mobile: false,
  },
  {
    left: "77%",
    top: "29%",
    size: 20,
    rotate: 38,
    delay: 0.4,
    duration: 10,
    drift: 9,
    tone: 3,
    mobile: false,
  },
  {
    left: "78%",
    top: "48%",
    size: 42,
    rotate: -38,
    delay: 1.4,
    duration: 8.8,
    drift: 12,
    tone: 1,
    mobile: false,
  },
  {
    left: "71%",
    top: "59%",
    size: 18,
    rotate: 12,
    delay: 2.3,
    duration: 10.5,
    drift: 8,
    tone: 2,
    mobile: false,
  },
]

const rightFurrows = Array.from({ length: 17 }, (_, index) => {
  const t = index / 16
  const startX = 1260 + (t - 0.5) * 140
  const controlX = 1180 + (t - 0.5) * 460
  const endX = 640 + t * 1160

  return {
    path: `M ${startX} 640 Q ${controlX} 762 ${endX} 908`,
    width: 2 + (1 - Math.abs(t - 0.45)) * 4,
    dashed: index % 4 === 0,
  }
})

function LandscapeTree({
  x,
  y,
  scale = 1,
  opacity = 1,
}: {
  x: number
  y: number
  scale?: number
  opacity?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M -5 0 L -3 -34 L -12 -44 L -7 -47 L 0 -38 L 7 -48 L 12 -44 L 3 -34 L 5 0 Z"
        fill="var(--al-trunk)"
      />
      <circle cx="-21" cy="-48" r="24" fill="var(--al-tree-mid)" />
      <circle cx="20" cy="-52" r="27" fill="var(--al-tree-mid)" />
      <circle cx="0" cy="-74" r="29" fill="var(--al-tree-mid)" />
      <circle cx="-12" cy="-60" r="20" fill="var(--al-tree-near)" opacity="0.5" />
      <circle cx="15" cy="-42" r="20" fill="var(--al-tree-near)" opacity="0.4" />
    </g>
  )
}

function LandscapeSvg() {
  return (
    <div className="auth-landscape absolute inset-0">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 aspect-[16/10] h-auto w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="al-glow" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              style={{ stopColor: "var(--al-sun)", stopOpacity: 0.85 }}
            />
            <stop
              offset="100%"
              style={{ stopColor: "var(--al-sun)", stopOpacity: 0 }}
            />
          </radialGradient>
          <linearGradient id="al-field" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--al-field-top)" }} />
            <stop offset="100%" style={{ stopColor: "var(--al-field-bottom)" }} />
          </linearGradient>
          <clipPath id="al-field-clip">
            <path d="M 0 688 C 220 634 430 662 680 678 C 900 692 1080 672 1260 632 C 1330 616 1390 604 1440 596 L 1440 900 L 0 900 Z" />
          </clipPath>
        </defs>

        {/* Sky glow */}
        <ellipse cx="390" cy="180" rx="470" ry="290" fill="url(#al-glow)" />

        {/* Soft clouds */}
        <g fill="var(--al-cloud)" opacity="0.45">
          <ellipse cx="185" cy="300" rx="185" ry="38" />
          <ellipse cx="315" cy="278" rx="120" ry="30" />
          <ellipse cx="1045" cy="258" rx="210" ry="36" />
          <ellipse cx="915" cy="282" rx="110" ry="26" />
        </g>

        {/* Decorative dot grid */}
        <g fill="var(--al-dots)" opacity="0.55">
          {Array.from({ length: 5 }, (_, row) =>
            Array.from({ length: 5 }, (_, col) => (
              <circle
                key={`${row}-${col}`}
                cx={1254 + col * 23}
                cy={146 + row * 23}
                r="2.4"
              />
            )),
          )}
        </g>

        {/* Far hills */}
        <path
          d="M 0 420 C 160 380 320 392 480 425 C 650 460 790 410 960 398 C 1130 386 1290 425 1440 396 L 1440 720 L 0 720 Z"
          fill="var(--al-hill-far)"
        />
        <path
          d="M 740 466 C 900 420 1070 452 1220 430 C 1310 417 1380 438 1440 420 L 1440 720 L 620 720 Z"
          fill="var(--al-hill-far-2)"
        />

        {/* Mid hills */}
        <path
          d="M 0 520 C 140 470 300 480 460 525 C 600 565 760 556 920 592 L 920 780 L 0 780 Z"
          fill="var(--al-hill-mid)"
        />
        <path
          d="M 860 610 C 1000 568 1160 570 1300 598 C 1360 610 1410 606 1440 600 L 1440 780 L 800 780 Z"
          fill="var(--al-hill-mid-2)"
        />

        {/* Distant trees on the left ridge */}
        <g opacity="0.85">
          <LandscapeTree x={86} y={612} scale={0.54} />
          <LandscapeTree x={150} y={600} scale={0.72} />
          <LandscapeTree x={226} y={608} scale={0.5} />
          <LandscapeTree x={300} y={620} scale={0.42} />
          <LandscapeTree x={382} y={628} scale={0.34} />
        </g>

        {/* Near hill and crop field base */}
        <path
          d="M 0 610 C 160 560 340 580 520 640 C 660 686 800 700 960 720 L 960 900 L 0 900 Z"
          fill="var(--al-hill-near)"
        />
        <path
          d="M 0 688 C 220 634 430 662 680 678 C 900 692 1080 672 1260 632 C 1330 616 1390 604 1440 596 L 1440 900 L 0 900 Z"
          fill="url(#al-field)"
        />

        {/* Crop rows sweeping across the field */}
        <g clipPath="url(#al-field-clip)">
          <g
            fill="none"
            stroke="var(--al-field-stripe-dark)"
            strokeLinecap="round"
            opacity="0.22"
          >
            {rightFurrows.map((furrow, index) => (
              <path
                key={index}
                d={furrow.path}
                strokeWidth={furrow.width}
                strokeDasharray={furrow.dashed ? "3 13" : undefined}
              />
            ))}
          </g>
          <g
            fill="none"
            stroke="var(--al-field-stripe-light)"
            strokeLinecap="round"
            opacity="0.34"
          >
            {rightFurrows
              .filter((_, index) => index % 2 === 0)
              .map((furrow, index) => (
                <path
                  key={index}
                  d={furrow.path}
                  strokeWidth={furrow.width * 0.55}
                  transform="translate(0 -10)"
                  strokeDasharray={furrow.dashed ? "2 16" : undefined}
                />
              ))}
          </g>
        </g>

        {/* Trees around the farmhouse */}
        <LandscapeTree x={1326} y={640} scale={1.55} />
        <LandscapeTree x={1082} y={630} scale={0.82} />
        <LandscapeTree x={1028} y={636} scale={0.55} opacity={0.9} />

        {/* Farmhouse */}
        <g>
          <ellipse
            cx="1204"
            cy="630"
            rx="102"
            ry="13"
            fill="var(--al-tree-near)"
            opacity="0.28"
          />
          <rect
            x="1226"
            y="518"
            width="11"
            height="28"
            fill="var(--al-roof-dark)"
          />
          <rect
            x="1140"
            y="558"
            width="128"
            height="72"
            rx="2"
            fill="var(--al-house)"
          />
          <rect
            x="1240"
            y="558"
            width="28"
            height="72"
            rx="2"
            fill="var(--al-house-shade)"
          />
          <polygon points="1120,560 1204,510 1288,560" fill="var(--al-roof)" />
          <polygon
            points="1204,510 1288,560 1262,560 1204,522"
            fill="var(--al-roof-dark)"
            opacity="0.6"
          />
          <rect
            x="1158"
            y="580"
            width="20"
            height="18"
            rx="2"
            fill="var(--al-window)"
          />
          <path
            d="M 1168 580 V 598 M 1158 589 H 1178"
            stroke="var(--al-house)"
            strokeWidth="2"
          />
          <rect
            x="1226"
            y="580"
            width="20"
            height="18"
            rx="2"
            fill="var(--al-window)"
            opacity="0.85"
          />
          <path
            d="M 1236 580 V 598 M 1226 589 H 1246"
            stroke="var(--al-house)"
            strokeWidth="2"
          />
          <rect
            x="1190"
            y="594"
            width="22"
            height="36"
            rx="2"
            fill="var(--al-window)"
          />
          <circle cx="1206" cy="613" r="1.8" fill="var(--al-house)" />
          <ellipse
            cx="1134"
            cy="626"
            rx="24"
            ry="12"
            fill="var(--al-tree-mid)"
          />
          <ellipse
            cx="1274"
            cy="630"
            rx="28"
            ry="12"
            fill="var(--al-tree-mid)"
          />
        </g>

        {/* Layered foreground fields */}
        <path
          d="M 0 762 C 200 702 420 712 640 772 C 720 795 800 807 900 812 L 900 900 L 0 900 Z"
          fill="var(--al-foreground)"
          opacity="0.9"
        />
        <path
          d="M 0 822 C 190 782 380 792 560 842 C 620 859 680 868 760 874 L 760 900 L 0 900 Z"
          fill="var(--al-foreground-2)"
        />
        <path
          d="M 0 872 C 130 846 270 852 420 900 L 0 900 Z"
          fill="var(--al-foreground-3)"
          opacity="0.9"
        />
        <path
          d="M 980 900 C 1120 838 1280 806 1440 790 L 1440 900 Z"
          fill="var(--al-foreground-3)"
          opacity="0.95"
        />
        <path
          d="M 1120 900 C 1230 862 1340 844 1440 834 L 1440 900 Z"
          fill="var(--al-foreground-2)"
          opacity="0.7"
        />
      </svg>
    </div>
  )
}

function AuthBackground() {
  const prefersReducedMotion = useReducedMotion()
  const shouldAnimate = !prefersReducedMotion

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
      >
        <LandscapeSvg />

        {/* Floating leaves */}
        {leaves.map((leaf) => (
          <span
            key={`${leaf.left}-${leaf.top}`}
            className={cn(
              "absolute block",
              leafTones[leaf.tone],
              leaf.mobile ? "block" : "hidden md:block",
            )}
            style={{
              left: leaf.left,
              top: leaf.top,
              width: leaf.size,
              height: leaf.size,
              transform: `rotate(${leaf.rotate}deg)`,
            }}
          >
            <motion.span
              className="block size-full"
              animate={
                shouldAnimate
                  ? {
                      x: [0, leaf.drift, -leaf.drift * 0.45, 0],
                      y: [0, -16, -6, 0],
                      rotate: [0, 13, -9, 6, 0],
                    }
                  : undefined
              }
              transition={
                shouldAnimate
                  ? {
                      duration: leaf.duration,
                      delay: leaf.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : undefined
              }
            >
              <Leaf
                className="size-full drop-shadow-[0_2px_3px_rgba(20,83,45,0.12)]"
                strokeWidth={1.2}
                fill="currentColor"
                aria-hidden="true"
              />
            </motion.span>
          </span>
        ))}
      </div>
    </MotionConfig>
  )
}

export { AuthBackground }
