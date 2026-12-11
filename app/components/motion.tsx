"use client"

import { motion, type Variants } from "framer-motion"
import type React from "react"

/** Seconds until the preloader has lifted; hero animations start after this. */
export const INTRO = 0.15
export const EASE = [0.2, 0.8, 0.2, 1] as const

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}

export const rise: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

/** Numbered section heading: "01 — About" kicker, big title revealed line-by-line, rule that draws in. */
export function SectionHeading({ n, kicker, title, lede }: { n: string; kicker: string; title: string; lede?: string }) {
  return (
    <div className="mb-7 md:mb-12">
      <motion.div
        className="flex items-center gap-4 text-muted-foreground"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="mono text-primary">{n}</span>
        <motion.span
          className="h-px w-16 origin-left bg-current"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
        />
        <span className="font-script text-2xl leading-none text-primary">{kicker}</span>
      </motion.div>
      <h2 className="font-display mt-3 text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl lg:text-5xl">
        {title.split("\n").map((line, i) => (
          <span key={i} className="block overflow-hidden pb-1">
            <motion.span
              className="block"
              initial={{ y: "105%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.08 * i, ease: EASE }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>
      {lede && (
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-2xl text-muted-foreground">{lede}</p>
        </Reveal>
      )}
    </div>
  )
}
