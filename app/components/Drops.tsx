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
        const size = 3 + r(1) * 9 // px — tiny droplets
        const style = {
          left: `${r(2) * 100}%`,
          width: size,
          height: size * 1.12,
          "--rise-duration": `${16 + r(3) * 18}s`,
          "--rise-delay": `${-r(4) * 30}s`,
          "--sway-duration": `${4 + r(5) * 5}s`,
          "--sway": `${6 + r(6) * 18}px`,
          "--drop-opacity": `${0.4 + r(7) * 0.45}`,
        } as CSSProperties
        return (
          <span key={i} className="drop-rise" style={style}>
            <span className="drop-sway">
              <span className="drop" />
            </span>
          </span>
        )
      })}
    </div>
  )
}
