import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import { site } from "../../data"

export const runtime = "nodejs"

/*
 * Sends contact-form messages to your inbox through Gmail SMTP.
 * Required environment variables (in .env.local locally, and in Vercel → Settings → Environment Variables):
 *   GMAIL_USER          the Gmail address that sends the mail (e.g. umusandrine020@gmail.com)
 *   GMAIL_APP_PASSWORD  a 16-character Google "App password" (NOT your normal Gmail password)
 *   CONTACT_TO          optional — where messages are delivered; defaults to the site email
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Basic in-memory rate limit: 5 messages per IP per 10 minutes (per server instance).
const hits = new Map<string, number[]>()
function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > 5
}

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const name = String(body.name ?? "").trim().slice(0, 100)
  const email = String(body.email ?? "").trim().slice(0, 200)
  const subject = String(body.subject ?? "").trim().slice(0, 150)
  const message = String(body.message ?? "").trim().slice(0, 5000)

  // Honeypot: real visitors never fill the hidden "company" field.
  if (body.company) return NextResponse.json({ ok: true })

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Please enter your name, a valid email and a message of at least 10 characters." },
      { status: 400 },
    )
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many messages — please try again in a few minutes." }, { status: 429 })
  }

  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "")
  if (!user || !pass) {
    console.error("[contact] GMAIL_USER / GMAIL_APP_PASSWORD are not set")
    return NextResponse.json({ error: "Email is not configured yet.", fallback: true }, { status: 503 })
  }

  const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } })
  const to = process.env.CONTACT_TO || site.email
  const title = subject || `New message from ${name}`

  try {
    await transporter.sendMail({
      from: `"Portfolio contact" <${user}>`,
      to,
      replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
      subject: `[Portfolio] ${title}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:560px">
          <p style="color:#666;font-size:12px;letter-spacing:.08em;text-transform:uppercase">New portfolio message</p>
          <h2 style="margin:4px 0 16px">${escape(title)}</h2>
          <p><strong>${escape(name)}</strong> &lt;<a href="mailto:${escape(email)}">${escape(email)}</a>&gt;</p>
          <div style="white-space:pre-wrap;border-left:3px solid #1a9e63;padding:8px 14px;background:#f6f6f2">${escape(message)}</div>
          <p style="color:#888;font-size:12px">Reply to this email to answer ${escape(name)} directly.</p>
        </div>`,
    })

    // Friendly auto-reply to the visitor (failure here should not fail the request).
    transporter
      .sendMail({
        from: `"${site.name}" <${user}>`,
        to: email,
        subject: "Thanks for reaching out!",
        text: `Hi ${name},\n\nThanks for your message — I've received it and will get back to you soon.\n\nBest,\n${site.name}\n${site.url}`,
      })
      .catch((e) => console.error("[contact] auto-reply failed", e))

    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error("[contact] send failed", e)
    return NextResponse.json({ error: "Message could not be sent. Please email me directly.", fallback: true }, { status: 502 })
  }
}
