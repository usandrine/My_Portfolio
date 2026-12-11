"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { Briefcase, GraduationCap } from "lucide-react"
import { SectionHeading } from "./motion"

type Entry = {
  kind: "work" | "edu"
  title: string
  org: string
  period: string
  points: string[]
  current?: boolean
  tags?: string[]
}

const timeline: Entry[] = [
  {
    kind: "work",
    title: "Software Engineer",
    org: "Ingata Technologies Ltd",
    period: "Aug 2025 — Present",
    current: true,
    points: [
      "Part of the team building a multi-tenant HR management system, now live at ingata-hrms.com.",
      "REST APIs in Node.js, Express and TypeScript on PostgreSQL for employee records, payroll and permissions, plus the matching Next.js screens.",
    ],
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Next.js"],
  },
  {
    kind: "edu",
    title: "B.Sc. Computer & Software Engineering",
    org: "University of Rwanda — College of Science and Technology",
    period: "2022 — 2026",
    points: ["Completed with Second Class Honours (Upper Division).", "Member of the Women in Tech UR chapter."],
  },
  {
    kind: "work",
    title: "Backend Development Trainee",
    org: "SheCanCode — Igire Rwanda",
    period: "Mar 2025 — Jul 2025",
    points: ["Built secure REST APIs with Spring Boot and PostgreSQL in team projects using Git, pull requests and code reviews."],
    tags: ["Spring Boot", "PostgreSQL", "Git"],
  },
  {
    kind: "work",
    title: "Full Stack Software Engineer",
    org: "IYAWE Art Collection",
    period: "Jan 2025 — Feb 2025",
    points: [
      "Team of four that launched iyawe.art, one of Rwanda's first commercial art platforms, onboarding its first 10 artists.",
      "Owned payments: Flutterwave checkout and donations with NestJS and Next.js; added EN/FR/RW support (3,600+ keys).",
    ],
    tags: ["NestJS", "Next.js", "Flutterwave"],
  },
  {
    kind: "work",
    title: "Software Development Trainee",
    org: "Power Learn Project",
    period: "Jun 2024 — Dec 2024",
    points: ["Built practical web applications with Python and Django under mentor guidance."],
    tags: ["Python", "Django"],
  },
  {
    kind: "edu",
    title: "Advanced Level — Mathematics, Physics & Computer Science",
    org: "FAWE Girls School",
    period: "2018 — 2021",
    points: ["Strong foundation in analytical thinking and problem-solving."],
  },
]

export default function Education() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] })
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 24 })

  return (
    <section id="experience" className="border-y bg-card/50 py-12 md:py-24">
      <div className="container-x">
        <SectionHeading n="04" kicker="Journey" title={"Experience &\neducation"} />

        <div ref={ref} className="relative pl-9 md:pl-0">
          <div className="absolute bottom-0 left-3 top-0 w-px bg-border md:left-1/2" />
          <motion.div className="absolute bottom-0 left-3 top-0 w-px origin-top bg-primary md:left-1/2" style={{ scaleY: line }} />

          <ol className="space-y-8">
            {timeline.map((e, i) => {
              const right = i % 2 === 1
              const Icon = e.kind === "work" ? Briefcase : GraduationCap
              return (
                <li key={e.title + e.org} className="relative md:grid md:grid-cols-2 md:gap-12">
                  <motion.span
                    className={`absolute -left-[2.15rem] top-1 grid h-7 w-7 place-items-center rounded-full border-4 border-background md:left-1/2 md:-translate-x-1/2 ${
                      e.current ? "bg-primary text-primary-foreground" : "bg-foreground text-background"
                    }`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <Icon className="h-3 w-3" />
                  </motion.span>

                  <motion.div
                    className={`rounded-xl border bg-background p-5 transition-shadow hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.4)] ${
                      right ? "md:col-start-2" : ""
                    }`}
                    initial={{ opacity: 0, x: right ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mono text-[0.62rem] text-primary">{e.period}</span>
                      {e.current && (
                        <span className="mono rounded-full bg-accent px-2 py-0.5 text-[0.55rem] text-accent-foreground">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="font-display mt-1.5 text-lg font-bold leading-snug">{e.title}</h3>
                    <p className="text-sm font-medium text-muted-foreground">{e.org}</p>
                    <ul className="mt-2.5 space-y-1 text-sm text-muted-foreground">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    {e.tags && (
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {e.tags.map((t) => (
                          <li key={t} className="rounded-md bg-secondary px-2 py-0.5 text-[0.68rem]">
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
