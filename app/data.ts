/** Single source of truth for personal details used across the site, SEO and the email API. */
export const site = {
  name: "Umugwaneza Sandrine",
  shortName: "Sandrine",
  role: "Full-stack Software Engineer",
  email: "umusandrine020@gmail.com",
  phone: "+250 783 639 809",
  phoneHref: "tel:+250783639809",
  location: "Kicukiro, Kigali, Rwanda",
  github: "https://github.com/usandrine",
  linkedin: "https://linkedin.com/in/umugwaneza-sandrine",
  cv: "/Umugwaneza-Sandrine-CV.pdf",
  /** Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain so canonical URLs, sitemap and social cards are correct. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Umugwaneza Sandrine is a full-stack software engineer in Kigali, Rwanda, building web platforms, REST APIs and AI-powered tools with React, Next.js, TypeScript, Node.js and Spring Boot.",
}

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
]
