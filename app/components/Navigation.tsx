"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { Download, Eye, Github, Linkedin, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { EASE, INTRO } from "./motion"
import { navItems, site } from "../data"

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [active, setActive] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const panelRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    ;["home", ...navItems.map((n) => n.id)].forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => {
      window.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [])

  // close the pop-up on outside click / Escape
  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (!panelRef.current?.contains(t) && !btnRef.current?.contains(t)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener("mousedown", onDown)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onDown)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled ? "border-b bg-background/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: INTRO - 0.2, ease: EASE }}
    >
      <div className="container-x flex h-14 items-center justify-between">
        <button onClick={() => go("home")} className="flex items-baseline gap-1" aria-label="Back to top">
          <span className="font-script text-3xl leading-none text-primary">Sandrine</span>
          <span className="mono hidden text-[0.6rem] text-muted-foreground sm:inline">/ software engineer</span>
        </button>

        <div className="relative flex items-center gap-2">
          <a
            href={site.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors hover:border-primary hover:text-primary sm:inline-flex"
          >
            <Eye className="h-3.5 w-3.5" /> View CV
          </a>
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="grid h-9 w-9 place-items-center rounded-full border transition-colors hover:bg-secondary"
            aria-label="Toggle dark mode"
          >
            {mounted && (resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />)}
          </button>

          {/* two-line menu button */}
          <button
            ref={btnRef}
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`group flex items-center gap-2.5 rounded-full border px-3.5 py-2 transition-colors ${
              open
                ? "border-primary bg-primary text-primary-foreground"
                : "border-transparent bg-[hsl(var(--ink))] text-[hsl(45_30%_93%)] hover:bg-primary hover:text-primary-foreground dark:border-border"
            }`}
          >
            <span className="mono text-[0.62rem]">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-2.5 w-5">
              <motion.i
                className="absolute left-0 top-0 block h-0.5 w-full rounded bg-current"
                animate={open ? { top: 4, rotate: 45 } : { top: 0, rotate: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
              <motion.i
                className="absolute left-0 block h-0.5 rounded bg-current transition-[width] group-hover:!w-full"
                animate={open ? { top: 4, rotate: -45, width: "100%" } : { top: 8, rotate: 0, width: "65%" }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </span>
          </button>

          {/* small pop-up menu on the right */}
          <AnimatePresence>
            {open && (
              <motion.div
                ref={panelRef}
                id="site-menu"
                className="absolute right-0 top-[calc(100%+10px)] w-64 origin-top-right overflow-hidden rounded-2xl border bg-card p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.35)]"
                initial={{ opacity: 0, scale: 0.92, y: -8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <nav aria-label="Main">
                  <ul>
                    {navItems.map((item, i) => (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.04 * i + 0.05, duration: 0.3, ease: EASE }}
                      >
                        <button
                          onClick={() => go(item.id)}
                          className={`group/item flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                            active === item.id ? "bg-accent text-accent-foreground" : "hover:bg-secondary"
                          }`}
                        >
                          <span className="mono text-[0.6rem] text-muted-foreground">0{i + 1}</span>
                          <span className="font-medium transition-transform group-hover/item:translate-x-1">
                            {item.label}
                          </span>
                          {active === item.id && (
                            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                          )}
                        </button>
                      </motion.li>
                    ))}
                  </ul>
                </nav>
                <div className="mt-2 flex items-center justify-between border-t px-3 pb-1 pt-3">
                  <div className="flex items-center gap-3 text-xs font-medium text-primary">
                    <a href={site.cv} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                      <Eye className="h-3.5 w-3.5" /> View CV
                    </a>
                    <a href={site.cv} download className="inline-flex items-center gap-1.5 hover:underline">
                      <Download className="h-3.5 w-3.5" /> Download
                    </a>
                  </div>
                  <div className="flex gap-3 text-muted-foreground">
                    <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-foreground">
                      <Github className="h-4 w-4" />
                    </a>
                    <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-foreground">
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <motion.div className="h-0.5 origin-left bg-primary" style={{ scaleX: progress }} />
    </motion.header>
  )
}
