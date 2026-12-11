import type { CSSProperties } from "react"

/** Deterministic pseudo-random (same on server and client, so no hydration mismatch). */
const rand = (seed: number) => {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

/**
 * Translucent water drops that slowly rise and sway across a section.
 * Place inside a `relative overflow-hidden` parent. Pure CSS animation — cheap to run.
 */
export default function Drops({ count = 12, seed = 1, className = "" }: { count?: number; seed?: number; className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {Array.from({ length: count }).map((_, i) => {
        const r = (k: number) => rand(seed * 100 + i * 7 + k)
        const size = 2 + r(1) * 3.5 // px — very small droplets
        const style = {
          left: `${r(2) * 100}%`,
          width: size,
          height: size * 1.12,
          "--rise-duration": `${45 + r(3) * 35}s`,
          "--rise-delay": `${-r(4) * 80}s`,
          "--sway-duration": `${9 + r(5) * 7}s`,
          "--sway": `${3 + r(6) * 8}px`,
          "--drop-opacity": `${0.4 + r(7) * 0.45}`,
        } as CSSProperties
        return (
          <span key={i} className={i % 2 ? "drop-rise max-sm:hidden" : "drop-rise"} style={style}>
            <span className="drop-sway">
              <span className="drop" />
            </span>
          </span>
        )
      })}
    </div>
  )
}
