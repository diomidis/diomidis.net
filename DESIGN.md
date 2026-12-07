---
name: diomidis.net — Quiet Personal
description: Intimate, text-first personal website for Diomidis Anadiotis with self-hosted Schibsted Grotesk, restrained cobalt link underlines, light/dark theming, and full HTML + LaTeX PDF CV.
colors:
  quiet-ground: "#FAF9F7"
  quiet-ink: "#18181B"
  quiet-secondary: "#46464C"
  quiet-muted: "#64646C"
  quiet-rule: "#E7E5E0"
  quiet-accent: "#1D4ED8"
  quiet-ground-dark: "#111113"
  quiet-ink-dark: "#EDEDEF"
  quiet-secondary-dark: "#A1A1AA"
  quiet-muted-dark: "#82828C"
  quiet-rule-dark: "#232327"
  quiet-accent-dark: "#60A5FA"
typography:
  headline:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.72
    letterSpacing: "0em"
  section-label:
    fontFamily: "Schibsted Grotesk, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.06em"
rounded:
  sm: "4px"
spacing:
  container-x: "1.5rem"
  section-y: "3rem"
components:
  quiet-link:
    textColor: "{colors.quiet-ink}"
    typography: "{typography.body}"
  theme-toggle:
    textColor: "{colors.quiet-muted}"
    rounded: "{rounded.sm}"
    size: "32px"
---

## Overview

diomidis.net uses a **Quiet Personal** text-first design inspired by handcrafted engineer home pages (`paco.me`, `mitchellh.com`). It rejects boxed cards, loud color blocks, and poster templates in favor of warm paper surfaces, a comfortable single reading column, and restrained cobalt link underlines.

## Colors

- **Light:** Warm off-white `#FAF9F7` (`--quiet-ground`), deep charcoal ink `#18181B` (`--quiet-ink`), body secondary `#46464C`, muted metadata `#64646C`, 1px hairline `#E7E5E0`, and cobalt accent `#1D4ED8`.
- **Dark:** Calm charcoal `#111113`, warm off-white `#EDEDEF` ink, `#A1A1AA` secondary, `#82828C` muted, `#232327` hairline, and `#60A5FA` accent.

## Typography

- **Primary typeface:** Self-hosted variable `Schibsted Grotesk` (`400 900` in `public/fonts/schibsted-grotesk-*.woff2`).
- **Reading measure:** Narrow `580px` single column on `/` and `660px` on `/cv`, with `text-wrap: balance` on headings, `text-wrap: pretty` on body copy and list items, and `tabular-nums`.

## Layout

- **Home (`/`):** Vertically poised `580px` column containing name, role + location, quiet theme toggle, two short human intro paragraphs, and a hairline-separated row of links (`CV`, `GitHub`, `LinkedIn`, `Email`).
- **CV (`/cv`):** Single `660px` column with back link, direct `PDF ↗` link to the LaTeX-compiled `/Diomidis-Anadiotis-CV.pdf` (from `diomidis/cv`), Summary, 5 Experience roles, 9 Skill groups, Research + *Heliyon* DOI, Education, and Volunteering.

## Elevation & Depth

Completely flat reading surface separated only by generous whitespace and subtle 1px hairlines.

## Do's and Don'ts

- **Do** keep wording grounded, concise, and free of AI buzzwords or slogans.
- **Do** keep the LaTeX PDF (`public/Diomidis-Anadiotis-CV.pdf`) in sync with `diomidis/cv`.
- **Don't** add boxed cards, drop shadows, heavy color blocks, or unrequested blog/notes links.
