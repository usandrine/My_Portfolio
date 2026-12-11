"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Reveal, SectionHeading } from "./motion"

const details = [
  ["Role", "Software Engineer"],
  ["Company", "Ingata Technologies"],
  ["Based in", "Kicukiro, Kigali"],
  ["Degree", "B.Sc. Computer & Software Eng."],
  ["Languages", "English · Kinyarwanda"],
]

const principles = [
  {
    title: "Front to back",
    body: "Next.js screens, Node/Express, NestJS and Spring Boot APIs, and the PostgreSQL schemas behind them.",
  },
  {
    title: "Small teams, real ownership",
    body: "I like owning a piece of the product end-to-end — like the Flutterwave payments for iyawe.art.",
  },
  {
    title: "Practical AI",
    body: "From a spoilage-prediction model at 96% accuracy to Claude-powered exam generation.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-12 md:py-24">
      <div className="container-x">
        <SectionHeading n="01" kicker="About me" title={"A builder\nfrom Kigali"} />

        <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-4">
            <Reveal>
              <p className="text-xl leading-snug sm:text-2xl">
                I&apos;m a software engineer who enjoys turning ideas into{" "}
                <span className="text-primary">working software</span>{" "}
                that people rely on every day.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-muted-foreground">
                At Ingata Technologies I&apos;m part of the team building a multi-tenant HR management system, writing
                REST APIs in Node.js, Express and TypeScript on PostgreSQL — employee records, payroll and permissions —
                plus the matching Next.js screens. Before that I launched iyawe.art, one of Rwanda&apos;s first commercial
                art platforms, and trained in Spring Boot backends with SheCanCode.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-muted-foreground">
                I recently completed my B.Sc. in Computer &amp; Software Engineering at the University of Rwanda with
                Second Class Honours (Upper Division), and I&apos;m a member of the Women in Tech UR chapter.
              </p>
            </Reveal>
          </div>

          {/* ID card */}
          <motion.div
            initial={{ opacity: 0, rotate: -8, y: 40 }}
            whileInView={{ opacity: 1, rotate: -2, y: 0 }}
            whileHover={{ rotate: 0, y: -6 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="relative mx-auto w-full max-w-xs"
          >
            <div className="overflow-hidden rounded-2xl border bg-card text-sm shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
              <div className="flex items-center justify-between bg-primary px-4 py-2.5 text-primary-foreground">
                <span className="mono text-[0.62rem]">Profile</span>
                <span className="font-script text-xl leading-none">Sandrine</span>
              </div>
              <div className="flex items-center gap-3 border-b p-4">
                <Image
                  src="/sandrine-avatar.jpg"
                  alt="Portrait of Umugwaneza Sandrine"
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-full border-2 border-primary object-cover"
                />
                <div>
                  <p className="font-display font-bold leading-tight">Umugwaneza Sandrine</p>
                  <p className="text-xs text-muted-foreground">Full-stack Software Engineer</p>
                </div>
              </div>
              <dl className="divide-y">
                {details.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-4 py-2">
                    <dt className="mono text-[0.62rem] text-muted-foreground">{k}</dt>
                    <dd className="text-right text-xs font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="h-full">
              <div className="h-full bg-background p-5 sm:p-6 transition-colors hover:bg-card">
                <span className="mono text-primary">0{i + 1}</span>
                <h3 className="font-display mt-2 text-lg font-bold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
