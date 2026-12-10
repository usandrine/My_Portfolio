"use client"

import { useState, type FormEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUp, ArrowUpRight, Check, CheckCircle2, Copy, Download, Eye, Loader2, Send } from "lucide-react"
import { EASE, Reveal, SectionHeading } from "./motion"
import { site } from "../data"
import Drops from "./Drops"

const links = [
  { label: "GitHub", value: "github.com/usandrine", href: site.github },
  { label: "LinkedIn", value: "in/umugwaneza-sandrine", href: site.linkedin },
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "Location", value: "Kicukiro, Kigali", href: null },
]

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string; fallback?: boolean }

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState<Status>({ state: "idle" })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus({ state: "sending" })
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus({ state: "error", message: json.error ?? "Something went wrong.", fallback: json.fallback })
        return
      }
      form.reset()
      setStatus({ state: "sent" })
    } catch {
      setStatus({ state: "error", message: "Network error — please try again.", fallback: true })
    }
  }

  const field =
    "w-full border-0 border-b-2 border-[hsl(45_14%_80%)] bg-transparent px-0 py-2 text-[0.95rem] outline-none transition-colors placeholder:text-[hsl(150_6%_38%)]/60 focus:border-[hsl(153_72%_32%)]"
  const label = "mono text-[0.6rem] text-[hsl(150_6%_38%)]"

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[hsl(var(--ink))] pt-16 text-[hsl(45_30%_93%)] [--muted-foreground:45_8%_62%] [--primary:151_62%_50%] md:pt-24"
    >
      <Drops count={20} seed={7} />
      <div className="container-x relative">
        <SectionHeading
          n="06"
          kicker="Say hello"
          title={"Let's build\nsomething"}
          lede="Open to opportunities, collaborations or a chat about software. Send a message below — it lands straight in my inbox."
        />

        <Reveal className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="font-display group relative break-all text-[clamp(1.3rem,4vw,2.75rem)] font-extrabold leading-none"
          >
            {site.email}
            <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-right scale-x-0 bg-[hsl(151_62%_50%)] transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
          </a>
          <button
            onClick={copy}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 transition-colors hover:border-[hsl(151_62%_50%)] hover:text-[hsl(151_62%_50%)]"
            aria-live="polite"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? "y" : "n"}
                className="mono inline-flex items-center gap-1.5 text-[0.62rem]"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </motion.span>
            </AnimatePresence>
          </button>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <ul className="divide-y divide-white/10 border-y border-white/10 text-sm">
              {links.map((l, i) => (
                <motion.li
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.5, ease: EASE }}
                >
                  {l.href ? (
                    <a
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3.5 transition-[padding] duration-300 hover:pl-2"
                    >
                      <span className="mono text-[0.62rem] opacity-60">{l.label}</span>
                      <span className="flex items-center gap-2">
                        {l.value}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45 group-hover:text-[hsl(151_62%_50%)]" />
                      </span>
                    </a>
                  ) : (
                    <div className="flex items-center justify-between py-3.5">
                      <span className="mono text-[0.62rem] opacity-60">{l.label}</span>
                      <span>{l.value}</span>
                    </div>
                  )}
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={site.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[hsl(151_62%_50%)] px-5 py-2.5 text-sm font-medium text-[hsl(150_18%_6%)] transition-transform hover:-translate-y-0.5"
              >
                <Eye className="h-4 w-4" /> View my CV
              </a>
              <a
                href={site.cv}
                download
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium transition-colors hover:border-[hsl(151_62%_50%)] hover:text-[hsl(151_62%_50%)]"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /> Download
              </a>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl bg-[hsl(45_30%_96%)] p-6 text-[hsl(150_18%_8%)] shadow-2xl sm:p-8">
              <AnimatePresence mode="wait">
                {status.state === "sent" ? (
                  <motion.div
                    key="sent"
                    className="flex min-h-[22rem] flex-col items-center justify-center text-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -45 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 14 }}
                    >
                      <CheckCircle2 className="h-14 w-14 text-[hsl(153_72%_32%)]" />
                    </motion.div>
                    <p className="font-display mt-4 text-2xl font-bold">Message sent!</p>
                    <p className="font-script mt-1 text-2xl text-[hsl(153_72%_32%)]">Thank you</p>
                    <p className="mt-2 max-w-xs text-sm text-[hsl(150_6%_38%)]">
                      I&apos;ll get back to you soon. A confirmation has been sent to your inbox.
                    </p>
                    <button
                      onClick={() => setStatus({ state: "idle" })}
                      className="mt-6 text-sm font-medium underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p className="font-display text-2xl font-bold">Leave a note</p>
                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      <label className="block">
                        <span className={label}>Your name</span>
                        <input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder="Jane Doe" className={field} />
                      </label>
                      <label className="block">
                        <span className={label}>Your email</span>
                        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="jane@company.com" className={field} />
                      </label>
                    </div>
                    <label className="mt-5 block">
                      <span className={label}>Subject</span>
                      <input name="subject" maxLength={150} placeholder="Job opportunity, project, collaboration…" className={field} />
                    </label>
                    <label className="mt-5 block">
                      <span className={label}>Message</span>
                      <textarea
                        name="message"
                        required
                        minLength={10}
                        maxLength={5000}
                        rows={4}
                        placeholder="Tell me about your project…"
                        className={`${field} resize-none`}
                      />
                    </label>
                    {/* honeypot for bots — hidden from people */}
                    <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

                    <AnimatePresence>
                      {status.state === "error" && (
                        <motion.p
                          className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          role="alert"
                        >
                          {status.message}
                          {status.fallback && (
                            <>
                              {" "}
                              You can also email me at{" "}
                              <a href={`mailto:${site.email}`} className="font-medium underline">
                                {site.email}
                              </a>
                              .
                            </>
                          )}
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <button
                      type="submit"
                      disabled={status.state === "sending"}
                      className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[hsl(150_18%_8%)] px-6 py-3 text-sm font-medium text-[hsl(45_30%_96%)] transition-colors hover:bg-[hsl(153_72%_32%)] disabled:opacity-70"
                    >
                      {status.state === "sending" ? (
                        <>
                          Sending <Loader2 className="h-4 w-4 animate-spin" />
                        </>
                      ) : (
                        <>
                          Send message
                          <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>

      <footer className="container-x relative mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 sm:flex-row">
        <p className="mono text-[0.62rem] opacity-60">© {new Date().getFullYear()} {site.name}</p>
        <p className="font-script text-xl opacity-80">Designed &amp; built in Kigali</p>
        <a href="#home" className="mono inline-flex items-center gap-1.5 text-[0.62rem] opacity-80 transition-opacity hover:opacity-100">
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </footer>
    </section>
  )
}
