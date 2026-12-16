"use client"

import { useMemo, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight, Github } from "lucide-react"
import { SectionHeading } from "./motion"

type Category = "fullstack" | "frontend" | "backend" | "ai" | "mobile"

type Project = {
  title: string
  description: string
  technologies: string[]
  category: Category
  liveUrl?: string
  repos?: { label: string; url: string }[]
  /** shown on projects that are not deployed yet */
  status?: string
  featured?: boolean
}

/* Order matters: featured live projects first, other live projects next, not-yet-deployed last. */
const projects: Project[] = [
  {
    title: "HR Information Management System",
    description:
      "Multi-tenant enterprise HR platform with role-based dashboards for Admin, HR and Employees — recruitment, payroll, appraisals, leave, training, assets, contracts and real-time analytics.",
    technologies: ["Next.js", "TypeScript", "Node.js", "Express", "TypeORM", "PostgreSQL"],
    category: "fullstack",
    liveUrl: "https://hr-front-z0p6.onrender.com/login",
    featured: true,
  },
  {
    title: "Ingata E-commerce",
    description:
      "Online marketplace for verified Rwandan sellers — fashion, home and electronics in one cart and one checkout, with MTN MoMo and card payments and nationwide delivery.",
    technologies: ["Next.js", "MTN MoMo", "Card payments"],
    category: "fullstack",
    liveUrl: "https://ingata-ecommerce.com",
    featured: true,
  },
  {
    title: "Pizzeria",
    description: "A responsive pizzeria website built with React, presenting the menu and brand with interactive components.",
    technologies: ["React.js", "JavaScript", "CSS"],
    category: "frontend",
    liveUrl: "https://reactwebsite-taupe.vercel.app/",
    featured: true,
  },
  {
    title: "Live Sportz — Match Centre",
    description: "Real-time match centre where scores and commentary update instantly over WebSockets — no refresh needed.",
    technologies: ["React", "Node.js", "WebSockets"],
    category: "fullstack",
    liveUrl: "https://sportz-websockets-three.vercel.app/live",
    featured: true,
  },
  {
    title: "Gradedman — AI Exam Platform",
    description:
      "An AI-powered platform that generates exam questions from uploaded learning materials, enables students to take exams online, and automatically marks answers and returns results.",
    technologies: ["Next.js", "Node.js", "Express", "TypeORM", "PostgreSQL", "pgvector", "Claude API"],
    category: "ai",
    liveUrl: "https://gradedman.vercel.app",
  },
  {
    title: "FreshGuard — IoT-AI Food Preservation",
    description:
      "Final-year project: ESP32 sensors stream storage conditions to a React dashboard with live alerts, and a Random Forest model predicts spoilage with 96% accuracy.",
    technologies: ["ESP32", "Firebase", "React", "Flask", "scikit-learn"],
    category: "ai",
    liveUrl: "https://iot-ai-food-preservation-system.vercel.app/",
  },
  {
    title: "TaskFlow — Task Management",
    description:
      "Task manager with secure OTP-based auth: admins create users who sign in with temporary passwords. Filtering, pagination and progress analytics.",
    technologies: ["Next.js", "TypeScript", "Redux Toolkit", "Express", "TypeORM", "Neon Postgres"],
    category: "fullstack",
    liveUrl: "https://todo-with-otp.vercel.app/",
    repos: [{ label: "Code", url: "https://github.com/usandrine/TODO-WITH-OTP.git" }],
  },
  {
    title: "Student Management System",
    description: "Platform for managing student information, courses and performance, with secure role-based access.",
    technologies: ["Next.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    category: "fullstack",
    liveUrl: "https://full-basic-student-management-syste.vercel.app/",
  },
  // ---- not yet deployed ----
  {
    title: "Health Care Appointment System",
    description: "Appointment booking with patient registration, doctor scheduling and secured endpoints.",
    technologies: ["Spring Boot", "Spring Security", "Spring Data JPA"],
    category: "backend",
    repos: [{ label: "Code", url: "https://github.com/usandrine" }],
  },
  {
    title: "Blog Platform",
    description: "Blog with CRUD operations, user authentication and a comment system.",
    technologies: ["Spring Boot", "Spring Security", "Spring Data JPA"],
    category: "backend",
    repos: [{ label: "Code", url: "https://github.com/usandrine" }],
  },
  {
    title: "Baby Nourish App",
    description: "Mobile app with personalised feeding recommendations for babies and growth tracking.",
    technologies: ["Flutter", "Dart"],
    category: "mobile",
    repos: [{ label: "Code", url: "https://github.com/usandrine" }],
  },
  {
    title: "Crop Yield Tool",
    description: "Recommends the most suitable crop for a piece of land based on its characteristics.",
    technologies: ["Django", "Python", "Machine Learning"],
    category: "ai",
    repos: [{ label: "Code", url: "https://github.com/usandrine" }],
  },
  {
    title: "Exam Sitting Arrangement",
    description: "Java application that helps students find their assigned seats from faculty and registration number.",
    technologies: ["Java"],
    category: "backend",
    repos: [{ label: "Code", url: "https://github.com/usandrine" }],
  },
]

const categoryLabel: Record<Category, string> = {
  fullstack: "Full-stack",
  frontend: "Frontend",
  backend: "Backend",
  ai: "AI & IoT",
  mobile: "Mobile",
}

type Filter = "all" | "live" | Category
const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "live", label: "Live" },
  { id: "fullstack", label: "Full-stack" },
  { id: "backend", label: "Backend" },
  { id: "ai", label: "AI & IoT" },
  { id: "mobile", label: "Mobile" },
]

const matches = (p: Project, f: Filter) => f === "all" || (f === "live" ? !!p.liveUrl : p.category === f)

function ProjectCard({ project, n }: { project: Project; n: number }) {
  const primaryLink = project.liveUrl ?? project.repos?.[0]?.url
  const shown = project.technologies.slice(0, 4)
  const extra = project.technologies.length - shown.length

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      className="group relative flex flex-col rounded-xl border bg-card p-5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.4)]"
    >
      {/* animated top accent */}
      <span className="absolute inset-x-5 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

      <div className="flex items-center gap-2">
        <span className="mono text-[0.6rem] text-muted-foreground">{String(n).padStart(2, "0")}</span>
        <span className="mono text-[0.6rem] text-primary">{categoryLabel[project.category]}</span>
        <span className="ml-auto">
          {project.liveUrl ? (
            <span className="mono inline-flex items-center gap-1.5 rounded-full bg-accent px-2 py-0.5 text-[0.58rem] text-accent-foreground">
              <span className="pulse-dot relative h-1.5 w-1.5 rounded-full bg-primary" /> Live
            </span>
          ) : (
            <span className="mono rounded-full border px-2 py-0.5 text-[0.58rem] text-muted-foreground">
              {project.status ?? "Code only"}
            </span>
          )}
        </span>
      </div>

      <h3 className="font-display mt-3 text-lg font-bold leading-snug">
        {primaryLink ? (
          <a href={primaryLink} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0">
            {project.title}
          </a>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-1.5 line-clamp-3 text-sm text-muted-foreground">{project.description}</p>

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
        {shown.map((t) => (
          <li key={t} className="rounded-md bg-secondary px-2 py-0.5 text-[0.7rem]">
            {t}
          </li>
        ))}
        {extra > 0 && (
          <li className="rounded-md bg-secondary px-2 py-0.5 text-[0.7rem] text-muted-foreground" title={project.technologies.slice(4).join(", ")}>
            +{extra}
          </li>
        )}
      </ul>

      <div className="relative z-10 mt-auto flex flex-wrap items-center gap-3 pt-4 text-xs font-medium">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
            Visit site <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}
        {project.repos?.map((r) => (
          <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary">
            <Github className="h-3.5 w-3.5" /> {r.label}
          </a>
        ))}
        <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:rotate-45 group-hover:text-primary" />
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all")

  const filtered = useMemo(() => projects.filter((p) => matches(p, filter)), [filter])
  const visible = filtered
  const firstUndeployed = visible.findIndex((p) => !p.liveUrl)

  return (
    <section id="projects" className="py-12 md:py-24">
      <div className="container-x">
        <SectionHeading
          n="03"
          kicker="Selected work"
          title={"Things I've\nbuilt"}
          lede="Production platforms first, then projects in development and earlier builds."
        />

        <div className="mb-8 flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
          {filters.map((f) => {
            const count = projects.filter((p) => matches(p, f.id)).length
            if (!count) return null
            const on = filter === f.id
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  on ? "border-transparent text-background" : "hover:border-foreground"
                }`}
              >
                {on && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">
                  {f.label}
                  <sup className="mono ml-1 text-[0.55rem] opacity-60">{count}</sup>
                </span>
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => [
              i === firstUndeployed && i > 0 ? (
                <motion.div
                  layout
                  key="divider"
                  className="col-span-full flex items-center gap-4 pt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <span className="font-script text-2xl text-primary">Coming soon &amp; earlier builds</span>
                  <span className="h-px flex-1 bg-border" />
                </motion.div>
              ) : null,
              <ProjectCard key={p.title} project={p} n={projects.indexOf(p) + 1} />,
            ])}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}
