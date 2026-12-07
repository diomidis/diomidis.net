# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Engineering leaders and hiring managers evaluating Diomidis Anadiotis for Senior or Staff Software Engineer roles. They arrive with limited time, scanning for real architectural depth, systems ownership, technical breadth, and an easy way to reach out or review the CV.

## Product Purpose

diomidis.net is the personal engineering portfolio and professional home page of Diomidis Anadiotis (Senior Software Engineer based in London, UK). Its purpose is to establish senior/staff engineering credibility quickly on the home page (`/`) and provide a dedicated, printable Curriculum Vitae and Technical Expertise page (`/cv`).

## Positioning

A hands-on senior systems and backend-leaning fullstack engineer specializing in event-driven microservices, C#/.NET Core, CQRS, and Azure cloud architectures, with a track record of modernizing legacy enterprise platforms, maintaining mission-critical customer applications, and mentoring teams.

## Operating Context

Visitors open the site from a resume, LinkedIn profile, GitHub profile, or recruiter link on desktop or mobile. They get an immediate overview and contact path on `/`, and click through to `/cv` for full Experience and Technical Expertise, or onward to LinkedIn, GitHub, and Email (`info@diomidis.net`).

## Capabilities and Constraints

- Static web application built with Vite, React 19, TypeScript, and Tailwind CSS v4, deployed to GitHub Pages (with static `/cv/index.html` and `404.html` emitted at build time).
- Two routes:
  - `/` — Overview: name, role, location, direct email action, tightened engineering bio, and index links (`CV`, `LinkedIn`, `GitHub`, `Email`).
  - `/cv` — Curriculum Vitae: printable Experience and Technical Expertise specification.
- Factual content preserved without fabrication:
  - Name & title: Diomidis Anadiotis — Senior Software Engineer
  - Location: London, UK
  - Links: CV (`/cv`), LinkedIn (`https://linkedin.com/in/diomidis-anadiotis`), GitHub (`https://github.com/diomidis`), Email (`mailto:info@diomidis.net`)
  - Excluded by user decision: Notes, Library, and blog links are not included.
- Preserved capability: Refined light/dark mode toggle respecting system preference and manual switching.

## Brand Commitments

- **Committed visual world:** Swiss Technical Exhibition Grid (Müller-Brockmann & Vignelli architectural modular grid, warm exhibition stock / deep graphite dark mode, self-hosted Schibsted Grotesk, decisive cobalt architectural block).
- **Copy register:** Tightened, direct first-person senior-engineer prose.

## Evidence on Hand

- Confirmed copy and links in `src/content.ts`.
- Absences that must not be fabricated: company names, employment dates, client logos, metrics/percentages, testimonials, headshots, or project case studies.

## Product Principles

- **Earn credibility through restraint and craft:** The page itself is evidence of engineering judgment; generic boilerplate undermines senior/staff positioning.
- **Respect the reader's time:** Separate the crisp executive overview (`/`) from the detailed CV & Technical Expertise (`/cv`).
- **Stay strictly factual:** Never invent employers, dates, metrics, or claims beyond what is on hand.
- **Keep contact one click away:** Direct email, CV, GitHub, and LinkedIn are immediately reachable from every page.
