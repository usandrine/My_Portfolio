"use client"

import { motion } from "framer-motion"
import { Code, Database, Globe, Smartphone, Wrench, BrainCircuit } from "lucide-react"
import { SectionHeading, rise, stagger } from "./motion"
import Drops from "./Drops"

const groups = [
  { icon: Globe, title: "Frontend", skills: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Tailwind CSS"] },
  {
    icon: Database,
    title: "Backend & data",
    skills: ["Node.js", "Express", "NestJS", "Spring Boot", "Django", "PostgreSQL", "MySQL", "MongoDB"],
  },
  { icon: Code, title: "Languages", skills: ["TypeScript", "JavaScript", "Java", "Python", "C++", "PHP", "Dart"] },
  { icon: BrainCircuit, title: "AI & IoT", skills: ["scikit-learn", "pgvector", "Claude API", "Firebase", "ESP32"] },
  { icon: Wrench, title: "Tools", skills: ["Git", "Docker", "Postman", "Swagger", "TypeORM", "WebSockets"] },
  { icon: Smartphone, title: "Mobile", skills: ["Flutter", "Dart"] },
]

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden border-y bg-card/50 py-16 md:py-24">
      <Drops count={16} seed={5} />
      <div className="container-x relative">
        <SectionHeading
          n="02"
          kicker="Toolbox"
          title={"Skills &\nexpertise"}
          lede="The tools I reach for to take a product from a blank repo to something people actually use."
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, gi) => (
            <motion.div
              key={g.title}
              className="group relative overflow-hidden rounded-xl border bg-background p-5"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: gi * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 transition-transform duration-500 group-hover:scale-[2.4]" />
              <div className="relative flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-foreground transition-transform duration-500 group-hover:rotate-[-8deg]">
                  <g.icon className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold">{g.title}</h3>
                <span className="mono ml-auto text-[0.6rem] text-muted-foreground">
                  {String(g.skills.length).padStart(2, "0")}
                </span>
              </div>
              <motion.ul
                className="relative mt-4 flex flex-wrap gap-1.5"
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                {g.skills.map((s) => (
                  <motion.li
                    key={s}
                    variants={rise}
                    className="rounded-full border bg-card px-2.5 py-0.5 text-xs transition-colors hover:border-primary hover:text-primary"
                  >
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
