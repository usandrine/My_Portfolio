import type React from "react"
import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Cookie, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "./components/theme-provider"
import Navigation from "./components/Navigation"
import Preloader from "./components/Preloader"
import MotionProvider from "./components/MotionProvider"
import { site } from "./data"

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-display" })
const body = Inter({ subsets: ["latin"], variable: "--font-body" })
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" })
const script = Cookie({ subsets: ["latin"], weight: "400", variable: "--font-script" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role} in Kigali, Rwanda`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} Portfolio`,
  keywords: [
    "Umugwaneza Sandrine",
    "Sandrine software engineer",
    "full-stack developer Rwanda",
    "software engineer Kigali",
    "Next.js developer",
    "React developer",
    "Node.js",
    "TypeScript",
    "Spring Boot",
    "PostgreSQL",
    "University of Rwanda",
    "portfolio",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: "Web platforms, REST APIs and AI-powered tools, built in Kigali.",
    locale: "en_US",
    firstName: "Sandrine",
    lastName: "Umugwaneza",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: "Web platforms, REST APIs and AI-powered tools, built in Kigali.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "technology",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5ef" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1210" },
  ],
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  image: `${site.url}/sandrine.jpg`,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: "Kigali", addressCountry: "RW" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Rwanda, College of Science and Technology" },
  worksFor: { "@type": "Organization", name: "Ingata Technologies Ltd" },
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Express", "Spring Boot", "PostgreSQL", "Django", "Flutter"],
  sameAs: [site.github, site.linkedin],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} ${script.variable}`}
    >
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[10000] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <MotionProvider>
            <Preloader />
            <Navigation />
            {children}
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
