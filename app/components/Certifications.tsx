"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Award, BadgeCheck, ExternalLink, FileText, X } from "lucide-react"
import { SectionHeading } from "./motion"

type Cert = {
  title: string
  issuer: string
  date: string
  description: string
  pdf: string
  image?: string
  verify?: string
}

const certifications: Cert[] = [
  {
    title: "Back-End Web Development",
    issuer: "ALX Software Engineering",
    date: "Jan 2026",
    description: "4-month ALX Software Engineering programme specialising in back-end web development.",
    pdf: "/certificates/alx-backend.pdf",
    image: "/certificates/alx-backend-sm.jpg",
    verify: "https://savanna.alxafrica.com/certificates/z2pPXJCG3h",
  },
  {
    title: "Professional Foundations",
    issuer: "ALX",
    date: "Aug 2025",
    description: "Professional development skills for the digital age.",
    pdf: "/certificates/alx-professional-development.pdf",
    image: "/certificates/alx-professional-development-sm.jpg",
    verify: "https://savanna.alxafrica.com/certificates/Ehf2mXCNT9",
  },
  {
    title: "Advanced Backend Web Development",
    issuer: "SheCanCode — Igire Rwanda",
    date: "2025",
    description: "16-week bootcamp: Java, Spring Boot, SQL database management and DevOps (DSE programme).",
    pdf: "/certificates/shecancode-igire-rwanda.pdf",
    image: "/certificates/shecancode-sm.jpg",
  },
  {
    title: "Software Development",
    issuer: "Power Learn Project",
    date: "Dec 2024",
    description: "Software development programme covering modern programming practices and frameworks.",
    pdf: "/certificates/plp-software-development.pdf",
  },
  {
    title: "AI Career Essentials",
    issuer: "ALX",
    date: "Jul 2024",
    description: "8-week programme in AI-augmented professional development skills.",
    pdf: "/certificates/alx-ai.pdf",
    image: "/certificates/alx-ai-sm.jpg",
    verify: "https://intranet.alxswe.com/certificates/GTmphPJLYH",
  },
]

function Thumb({ cert }: { cert: Cert }) {
  if (cert.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={cert.image}
        alt={`${cert.title} certificate — ${cert.issuer}`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    )
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[hsl(var(--ink))] text-[hsl(45_30%_93%)]">
      <Award className="h-7 w-7 text-[hsl(151_62%_55%)]" />
      <span className="mono text-[0.58rem] opacity-70">Certificate of achievement</span>
      <span className="font-script text-2xl leading-none">{cert.issuer}</span>
    </div>
  )
}

export default function Certifications() {
  const [open, setOpen] = useState<Cert | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null)
    document.addEventListener("keydown", onKey)
    document.documentElement.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = ""
    }
  }, [open])

  return (
    <section id="certifications" className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading n="05" kicker="Credentials" title={"Certifications"} lede="Click any certificate to view it." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c, i) => (
            <motion.button
              key={c.pdf}
              onClick={() => setOpen(c)}
              className="group flex flex-col overflow-hidden rounded-xl border bg-card text-left transition-[border-color,box-shadow] hover:border-primary/50 hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.4)]"
              initial={{ opacity: 0, y: 24, rotate: i % 2 ? 1.5 : -1.5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 140, damping: 18, delay: (i % 3) * 0.06 }}
              aria-label={`View ${c.title} certificate`}
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b">
                <Thumb cert={c} />
                <span className="mono absolute bottom-2 right-2 rounded-full bg-background/85 px-2 py-0.5 text-[0.55rem] opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  View
                </span>
              </div>
              <div className="p-4">
                <p className="mono text-[0.6rem] text-muted-foreground">
                  {c.issuer} · {c.date}
                </p>
                <h3 className="font-display mt-1 font-bold leading-snug">{c.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{c.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-black/70 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${open.title} certificate`}
          >
            <motion.div
              className="w-full max-w-3xl overflow-hidden rounded-2xl border bg-card shadow-2xl"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b px-5 py-3">
                <div>
                  <p className="font-display font-bold leading-tight">{open.title}</p>
                  <p className="mono text-[0.6rem] text-muted-foreground">
                    {open.issuer} · {open.date}
                  </p>
                </div>
                <button
                  onClick={() => setOpen(null)}
                  className="grid h-8 w-8 place-items-center rounded-full border hover:bg-secondary"
                  aria-label="Close"
                  autoFocus
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="aspect-[16/10] bg-secondary">
                {open.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={open.image} alt={`${open.title} certificate`} className="h-full w-full object-contain" />
                ) : (
                  <object data={open.pdf} type="application/pdf" className="h-full w-full">
                    <Thumb cert={open} />
                  </object>
                )}
              </div>
              <div className="flex flex-wrap gap-2 px-5 py-3 text-sm">
                <a
                  href={open.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 font-medium text-primary-foreground"
                >
                  <FileText className="h-4 w-4" /> Open PDF
                </a>
                {open.verify && (
                  <a
                    href={open.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-medium hover:border-primary hover:text-primary"
                  >
                    <BadgeCheck className="h-4 w-4" /> Verify <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
