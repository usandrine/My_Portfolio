"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"
import { EASE } from "./motion"

const WORD = "SANDRINE."

export default function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    document.documentElement.style.overflow = "hidden"
    const t = setTimeout(() => {
      setVisible(false)
      document.documentElement.style.overflow = ""
    }, 1100)
    return () => {
      clearTimeout(t)
      document.documentElement.style.overflow = ""
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[9999] grid place-content-center justify-items-center gap-5 bg-[hsl(var(--ink))] text-[hsl(45_30%_93%)]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
          aria-hidden
        >
          <div className="font-display flex overflow-hidden pb-2 text-[clamp(3.5rem,14vw,11rem)] font-extrabold leading-[0.85]">
            {WORD.split("").map((ch, i) => (
              <motion.span
                key={i}
                className={ch === "." ? "text-[hsl(151_62%_50%)]" : ""}
                initial={{ y: "110%", rotate: 6 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 0.7, delay: 0.04 * i, ease: EASE }}
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <motion.p
            className="mono opacity-60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            Full-stack engineer · Kigali, Rwanda
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
