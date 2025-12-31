"use client"

import type React from "react"
import { useMemo } from "react"

/**
 * AnimatedTrianglePattern.tsx
 * React component providing a fullscreen animated SVG triangle pattern.
 * Designed to be drop-in for a React + Node (CRA / Vite / Next) app.
 * Uses inline SVG and CSS animations (no external deps).
 *
 * Props:
 * width (number|string) - SVG width (default: '100%')
 * height (number|string) - SVG height (default: '100%')
 * triangleSize (number) - size (side length) of each equilateral triangle in px (default: 80)
 * gap (number) - gap between triangles in px to avoid edge overlap (default: 6)
 * slowFactor (number) - multiplier for animation durations (default: 1.8)
 * color (string) - base color for triangles (CSS color) or gradient id
 *
 * Integration:
 * Save this file in your React project (e.g. src/components/AnimatedTrianglePattern.tsx)
 * Import and use: import AnimatedTrianglePattern from './components/AnimatedTrianglePattern';
 * <AnimatedTrianglePattern />
 *
 * Notes about changes requested by user:
 * 1. "popraw nachodzenie" (fix overlapping edges): this implementation adds a gap between
 *    triangles and arranges the grid with that extra spacing so polygon edges do not visibly touch.
 * 2. "zwolnij animacje" (slow down animation): default animation durations were increased and
 *    the `slowFactor` prop lets you slow/accelerate further.
 */

interface AnimatedTrianglePatternProps {
  width?: number | string
  height?: number | string
  triangleSize?: number
  gap?: number
  slowFactor?: number
  color?: string
}

const AnimatedTrianglePattern: React.FC<AnimatedTrianglePatternProps> = ({
  width = "100%",
  height = "100%",
  triangleSize = 80,
  gap = 6,
  slowFactor = 1.8,
  color = "#0ea5e9",
}) => {
  // Precompute layout values
  const { cols, rows, points } = useMemo(() => {
    const size = triangleSize
    const spacingX = size * 0.75 + gap // horizontal step between triangle origins
    const triHeight = (Math.sqrt(3) / 2) * size // height of equilateral triangle
    const spacingY = triHeight + gap // vertical step

    // Estimate how many cols/rows are needed for a responsive full-screen SVG.
    // We'll generate a generous grid so edges don't appear when scaling.
    const colsEstimate = Math.ceil(1400 / spacingX) + 6 // extra buffer
    const rowsEstimate = Math.ceil(900 / spacingY) + 6

    const pts = []
    for (let r = -3; r < rowsEstimate; r++) {
      for (let c = -3; c < colsEstimate; c++) {
        // stagger every other row to make triangular tiling
        const offsetX = r % 2 === 0 ? 0 : spacingX / 2
        const x = c * spacingX + offsetX
        const y = r * spacingY
        const pointingUp = (c + r) % 2 === 0
        pts.push({ x, y, pointingUp, key: `t-${r}-${c}` })
      }
    }

    return { cols: colsEstimate, rows: rowsEstimate, points: pts }
  }, [triangleSize, gap])

  // Helper to compute triangle points around origin (x,y)
  const triPoints = (x: number, y: number, size: number, pointingUp: boolean) => {
    const h = (Math.sqrt(3) / 2) * size
    if (pointingUp) {
      const p1 = `${x.toFixed(2)},${(y - (2 / 3) * h).toFixed(2)}` // top
      const p2 = `${(x - size / 2).toFixed(2)},${(y + (1 / 3) * h).toFixed(2)}` // bottom-left
      const p3 = `${(x + size / 2).toFixed(2)},${(y + (1 / 3) * h).toFixed(2)}` // bottom-right
      return `${p1} ${p2} ${p3}`
    } else {
      // pointing down
      const p1 = `${x.toFixed(2)},${(y + (2 / 3) * h).toFixed(2)}` // bottom
      const p2 = `${(x - size / 2).toFixed(2)},${(y - (1 / 3) * h).toFixed(2)}` // top-left
      const p3 = `${(x + size / 2).toFixed(2)},${(y - (1 / 3) * h).toFixed(2)}` // top-right
      return `${p1} ${p2} ${p3}`
    }
  }

  // Animation timing helpers
  const baseDur = 20 * slowFactor // seconds
  const baseDur2 = 32 * slowFactor

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ width: "100%", height: "100%" }}>
      <svg
        width={width}
        height={height}
        viewBox="-200 -200 1600 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        className="block w-full h-full"
        aria-hidden
      >
        <defs>
          <linearGradient id="gradMain" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.14" />
            <stop offset="50%" stopColor="#7c3aed" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.10" />
          </linearGradient>
          <filter id="softBlur">
            <feGaussianBlur stdDeviation="0.4" />
          </filter>
          {/* make a subtle mask so the pattern fades near edges */}
          <radialGradient id="fade" cx="50%" cy="40%">
            <stop offset="40%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x="-1000" y="-1000" width="4000" height="3000" fill="url(#gradMain)" opacity="0.06" />

        <g style={{ transformOrigin: "50% 50%" }}>
          {points.map((p, idx) => {
            // vary animation delays so motion is organic
            const delay = ((p.x + p.y) % 7) * 0.6 + (idx % 5) * 0.1
            const dur = baseDur + (idx % 3) * 6
            const dur2 = baseDur2 + (idx % 4) * 5
            const opacity = 0.08 + (idx % 4) * 0.02

            // small subtle transform so triangles don't overlap visually
            const jitterX = ((idx % 13) - 6) * 0.15
            const jitterY = ((idx % 11) - 5) * 0.12

            return (
              <g
                key={p.key}
                transform={`translate(${p.x + jitterX}, ${p.y + jitterY})`}
                style={{ mixBlendMode: "screen" }}
              >
                <polygon
                  points={triPoints(0, 0, triangleSize, p.pointingUp)}
                  fill={typeof color === "string" && color.startsWith("#") ? color : "url(#gradMain)"}
                  opacity={opacity}
                  filter="url(#softBlur)"
                >
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={`0 0; 0 ${+((p.pointingUp ? -1 : 1) * 10)}; 0 0`}
                    dur={`${dur}s`}
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values={`${(opacity * 0.6).toFixed(3)}; ${(opacity * 1.2).toFixed(3)}; ${(opacity * 0.6).toFixed(3)}`}
                    dur={`${dur2}s`}
                    begin={`${delay / 1.7}s`}
                    repeatCount="indefinite"
                  />
                </polygon>
              </g>
            )
          })}
        </g>

        {/* A soft white overlay that fades edges to mask leftover overlap if any */}
        <rect x="-1000" y="-1000" width="4000" height="3000" fill="url(#fade)" opacity="0.08" />
      </svg>

      {/* minimal inline styles to tweak performance and pointer events */}
      <style>
        {`
        /* keep GPU happy: will-change on transform and opacity only */
        svg polygon { will-change: transform, opacity; }
        `}
      </style>
    </div>
  )
}

export default AnimatedTrianglePattern
