@AGENTS.md

# Portfolio: Muhammad Waqas (Full Stack Developer, Islamabad)

## How to work

- Build ONE section at a time. Explain simply. Wait for my approval before the next.
- Mobile first, fully responsive. Question anything unprofessional or salesy.
- Copy: short, confident, human. No em dashes, no CV-style fact lists.

## Stack rules

- Next.js 16 App Router, src/ dir, TypeScript, Tailwind v4, Framer Motion 11.13.5
- Tailwind v4: use @import "tailwindcss/preflight" and @import "tailwindcss/utilities", NOT @tailwind base. No tailwind.config.ts.
- Framer Motion must stay at 11.13.5. Import from "framer-motion", NOT "motion/react".
- Particles: @tsparticles/react + @tsparticles/slim
- Tailwind classes for layout/spacing; inline styles only for CSS variable tokens (colors, fonts)

## Design system

- CSS variables in globals.css: --bg-primary, --bg-secondary, --bg-card, --text-primary, --text-muted, --text-dim, --accent-cyan, --accent-orange, --border, --border-accent
- Light default, toggle sets data-theme on <html> (ThemeContext)
- Fonts: Syne (--font-display), DM Sans (--font-body), JetBrains Mono (--font-mono)
- Section labels: "01 — About" in mono + accent color
- Theme is being changed to warm editorial (cream paper, ink, one orange accent). Treat my latest instructions as the source of truth for colors.

## Content rules

- No employer or university names anywhere. I present as a freelancer.
- No education section. No "Hire Me" button, use "Let's Talk".
- Professional, not over the top.

## Projects (for the Projects section)

1. Blue Moon Associates, real estate platform (Next.js 14, TS, Supabase, Groq AI), live at bluemoonassociates.com.pk (featured)
2. Cricket Net Booking System (React, Node.js): payments, real-time slots, admin dashboard
3. Snooker Club Management System (Next.js, MongoDB)
4. Electric Store Management System (React, Express, MongoDB)
5. Food Delivery Platform (Laravel, MySQL): restaurants, customers, riders
6. Online Live Transcription App (Next.js, OpenAI Whisper, WebSockets)

## Status

Done: setup, theme system, intro animation, navbar, hero (About in progress).
To build in order: About, Skills, Projects, Experience, Contact, final polish and deploy (Vercel, muhammadwaqas.site).
To do: favicon (icon only, or "MW"), real GitHub/LinkedIn URLs in constants.ts, public/photo.jpg and public/resume.pdf.
