"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { ArrowDown, Download, Eye, Github, Linkedin, Mail } from "lucide-react"
import Image from "next/image"
import Drops from "./Drops"
import { EASE, INTRO } from "./motion"
import { site } from "../data"

const words = ["web platforms", "REST APIs", "HR systems", "e-commerce", "AI-powered tools"]

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "NestJS",
  "PostgreSQL",
  "Spring Boot",
  "Django",
  "Flutter",
  "Docker",
  "WebSockets",
]

const socials = [
  { icon: Github, href: site.github, label: "GitHub" },
  { icon: Linkedin, href: site.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${site.email}`, label: "Email" },
]

const facts = [
  ["2+", "years building software"],
  ["13", "projects built"],
  ["5", "certifications"],
]

function Rotator() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="relative inline-flex h-[1.15em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[i]}
          className="font-script inline-block text-[1.45em] leading-[0.8] text-primary"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero() {
  const { scrollY } = useScroll()
  const cardY = useTransform(scrollY, [0, 600], [0, -60])
  const nameY = useTransform(scrollY, [0, 600], [0, 60])

  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-[92svh] flex-col overflow-hidden pt-20">
      <Drops count={26} seed={3} />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-3xl"
        animate={{ scale: [1, 1.15, 1], x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-x relative flex flex-1 flex-col justify-center py-8">
        <motion.div
          className="flex flex-wrap items-center gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: INTRO, duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2.5 rounded-full border bg-card/70 px-3.5 py-1.5 backdrop-blur">
            <span className="pulse-dot relative h-2 w-2 rounded-full bg-emerald-500" />
            <span className="mono text-[0.65rem]">Software Engineer @ Ingata Technologies</span>
          </span>
          <span className="mono hidden text-[0.65rem] text-muted-foreground sm:block">Kigali · Rwanda · UTC+2</span>
        </motion.div>

        <div className="mt-6 grid items-center gap-14 lg:grid-cols-[1fr_auto]">
          <div>
            <motion.h1
              style={{ y: nameY }}
              className="font-display text-[clamp(2.6rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.85] tracking-tight"
            >
              <span className="sr-only">{site.name}, {site.role}. </span>
              <span aria-hidden className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: INTRO, ease: EASE }}
                >
                  Umugwaneza
                </motion.span>
              </span>
              <span aria-hidden className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className="block pl-[5vw]"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: INTRO + 0.1, ease: EASE }}
                >
                  Sandrine<span className="text-primary">.</span>
                </motion.span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: INTRO + 0.35, duration: 0.8, ease: EASE }}
            >
              <p className="mt-7 text-xl leading-snug sm:text-2xl">
                Full-stack engineer. I build <Rotator />
              </p>
              <p className="mt-3 max-w-xl text-[0.95rem] text-muted-foreground">
                Two years building web applications — from enterprise HR software to e-commerce and AI-powered tools —
                with React, Next.js, TypeScript, Node.js and Spring Boot.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_10px_30px_-10px_hsl(var(--primary))] transition-transform hover:-translate-y-0.5"
                >
                  View my work
                  <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
                <div className="inline-flex items-stretch overflow-hidden rounded-full border text-sm font-medium">
                  <a
                    href={site.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-2.5 pl-5 pr-4 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <Eye className="h-4 w-4" />
                    View CV
                  </a>
                  <a
                    href={site.cv}
                    download
                    aria-label="Download CV"
                    title="Download CV"
                    className="group grid place-items-center border-l px-3.5 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  </a>
                </div>
                <div className="flex gap-1.5 sm:ml-2">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-10 w-10 place-items-center rounded-full border transition-all hover:-translate-y-1 hover:border-primary hover:text-primary"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              <dl className="mt-9 flex flex-wrap gap-x-10 gap-y-4">
                {facts.map(([n, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-3xl font-extrabold">{n}</dd>
                    <dd className="mono text-[0.62rem] text-muted-foreground">{l}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>

          {/* portrait */}
          <motion.div
            style={{ y: cardY }}
            className="relative mx-auto w-[13rem] sm:w-[15rem] lg:w-[17rem]"
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: INTRO + 0.25, duration: 1, ease: EASE }}
          >
            {/* soft rotating halo */}
            <motion.div
              aria-hidden
              className="absolute -inset-5 rounded-[2.5rem] bg-[conic-gradient(from_0deg,hsl(var(--primary)/0.35),transparent_40%,hsl(var(--primary)/0.25),transparent_80%)] blur-2xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="relative"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="overflow-hidden rounded-[2rem] border-4 border-card shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)]">
                <Image
                  src="/sandrine.jpg"
                  alt="Umugwaneza Sandrine in graduation cap and gown"
                  width={900}
                  height={900}
                  priority
                  sizes="(min-width: 1024px) 17rem, 15rem"
                  className="h-auto w-full transition-transform duration-700 hover:scale-105"
                />
              </div>
              <motion.div
                className="absolute -right-5 top-8 rounded-2xl border bg-card/90 px-3 py-2 text-center shadow-lg backdrop-blur"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: INTRO + 1.05, duration: 0.6, ease: EASE }}
              >
                <p className="font-display text-lg font-extrabold leading-none">B.Sc.</p>
                <p className="mono text-[0.55rem] text-muted-foreground">Software Eng.</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="marquee relative border-y bg-card/60 py-3 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: INTRO + 0.6, duration: 0.8 }}
        aria-hidden
      >
        <div className="flex w-max animate-marquee">
          {[...stack, ...stack].map((t, i) => (
            <span key={i} className="font-display flex items-center gap-6 px-3 text-lg font-bold uppercase">
              {t}
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
