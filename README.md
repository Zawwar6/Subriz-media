# Subriz Media Production — Premium Agency Website

A cinematic, Awwwards-tier one-page site for **Subriz Media Production**, built with React + Vite, Tailwind CSS, Framer Motion, GSAP, Lenis smooth scroll, Swiper, CountUp, and SplitType.

## Tech Stack

- **React 19 + Vite** — build tooling
- **Tailwind CSS v4** — styling, via `@theme` tokens in `src/index.css`
- **Framer Motion** — scroll reveals, page transitions, layout animation
- **GSAP** — text reveal, custom cursor, magnetic buttons (paired with `ScrollTrigger`)
- **Lenis** — buttery smooth scroll, synced to GSAP's ticker
- **Swiper** — auto-sliding testimonials
- **react-countup** — animated statistics
- **split-type** — hero headline split-text reveal
- **react-icons** — iconography (Feather set)

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build      # production build -> /dist
npm run preview    # preview the production build
```

## Folder Structure

```
src/
  components/
    Loader.jsx           # logo splash screen with progress
    Cursor.jsx            # custom animated cursor (dot + lagging ring)
    Navbar.jsx            # sticky nav, scroll progress bar, active-link highlight
    Hero.jsx               # cinematic hero: split-text reveal, parallax mockups, blobs, particles
    Marquee.jsx           # infinite scrolling keyword strip
    About.jsx              # split layout, image collage, animated counters
    Services.jsx          # 8 interactive hover-lift service cards
    WhyChooseUs.jsx       # scroll-driven timeline with animated progress line
    Portfolio.jsx          # filterable showcase grid + lightbox
    Process.jsx            # horizontal 6-step process timeline
    Testimonials.jsx      # Swiper auto-sliding glass cards
    CTA.jsx                # glowing pulse CTA section
    Footer.jsx             # minimal footer w/ socials
    FloatingSocial.jsx    # fixed floating social rail
  hooks/
    useLenis.js            # Lenis + GSAP ScrollTrigger sync
    useMagnetic.js         # magnetic button cursor-follow effect
  utils/
    content.js              # single source of truth for all copy/data
  index.css                 # Tailwind v4 theme tokens, cursor, grain, marquee CSS
  App.jsx                    # composes the full page
  main.jsx                   # entry point
```

## Design Tokens

| Token | Value |
|---|---|
| Primary (accent only) | `#FFD400` |
| Secondary | `#000000` |
| Background | `#FFFFFF` |
| Text | `#111111` |
| Light Gray | `#F5F5F5` |
| Dark Sections | `#050505` |
| Headings | Bricolage Grotesque |
| Body | Inter |

Yellow is intentionally used sparingly — as an accent on buttons, icons, dots, and hover states only.

## Notes for Production

- Replace the Unsplash placeholder imagery in `src/utils/content.js` with real brand/client photography before launch.
- The custom cursor auto-disables below `1024px` in favor of the native cursor.
- All sections are fully responsive; the timeline components (`WhyChooseUs`, `Process`) simplify gracefully to a single column on mobile.
- SEO meta tags (title, description, Open Graph) are set in `index.html` — update with final copy/domain before deploy.
