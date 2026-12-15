# Sch1z0: Official Digital Headquarters

The multi-page website for **Sch1z0**, a student-led cybersecurity collective (CTFs, cryptic hunts, unconventional problem-solving).

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Three.js + React Three Fiber + Drei (custom GLSL) · GSAP + ScrollTrigger + SplitText · Motion (formerly Framer Motion) · React Bits · Lenis · Lucide

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check + production build → dist/
npm run preview   # serve the production build
```

Deploys to **Vercel** as-is (`vercel.json` adds the SPA rewrites so deep links like `/challenges/ctf` work on refresh).

## Routes

| Route | Page |
|---|---|
| `/` | Home (cinematic hero, intro, disciplines, daily tracks, members, community, CTA) |
| `/about` | Identity, mission, the four principles (pinned horizontal scroll), approach |
| `/challenges` | Challenge HQ: both tracks with equal weight, comparison, difficulty tiers |
| `/challenges/ctf` | CTF HQ: interactive category console, progression, the daily loop |
| `/challenges/cryptic` | Cryptic HQ: **playable 3-stage demo hunt**, anatomy of a clue |
| `/members` | Filterable, searchable directory with profile modals (`?member=<id>` deep links) |
| `/community` | Discord feature (copy invite), what's inside, Instagram |
| `/hq` | Dashboard: sidebar sections (`?section=…`), clock, tracks, socials, resources, announcements, roadmap |
| `/faq` | Animated accordion with FAQPage structured data |

## Editing content (no frontend knowledge needed)

All content lives in `src/data/`:

| File | What it controls |
|---|---|
| `site.ts` | Discord/Instagram links, description, logo paths, the four principles |
| `navigation.ts` | Nav bar + footer links |
| `members.ts` | **Members directory** (see below) |
| `challenges.ts` | Track copy, CTF categories (`active` flag), difficulty tiers, future `ChallengeSource` interface |
| `puzzle.ts` | The cryptic demo puzzle (answers stored as SHA-256 hashes) |
| `faq.ts` | FAQ questions and answers |
| `announcements.ts` | HQ announcements (empty until you add real ones) |
| `resources.ts` | HQ resources list + the "planned" roadmap |

### ⚠️ Content the team still needs to supply

- **Members.** No verified member info was provided, so `members.ts` contains clearly-labelled **placeholder slots** (`placeholder: true`). They render as "Profile pending" with no fake names, photos, bios or achievements. Replace them with real entries using the template in the file; put photos in `public/members/`. Set `SHOW_PLACEHOLDERS = false` to hide any leftover slots.
- **Announcements.** `announcements.ts` is empty; HQ shows an honest empty state.
- **CTF categories.** The five categories are configurable labels; set `active` to match what you actually run.
- **Production URL.** Set `SITE.url` in `site.ts` once the domain is final.

Nothing on the site fabricates member identities, stats, rankings, solve counts, member counts or live activity.

### Changing the demo puzzle answers

Answers are normalised (lowercase, letters and digits only) then hashed:

```bash
node -e "console.log(require('crypto').createHash('sha256').update('youranswer').digest('hex'))"
```

## React Bits

Components from [React Bits](https://reactbits.dev) live in `src/components/reactbits/` (TypeScript + Tailwind source, copied as the library intends, with its licence alongside):

| Component | Where it's used |
|---|---|
| SplitText | Every headline's masked character reveal (via `animations/SplitText.tsx`) |
| DecryptedText | Cipher-scramble text across the site (via `animations/DecryptedText.tsx`) |
| ScrollReveal | Scroll-scrubbed paragraphs on Home and About (via `sections/ScrubText.tsx`) |
| Magnet | Magnetic CTA buttons (via `animations/Magnetic.tsx`) |
| ScrollVelocity | Scroll-speed-reactive marquee on Home |
| RotatingText | Rotating discipline label in the Home hero |
| ShinyText | "Daily / Live on Discord" badges |
| ClickSpark | Red-orange sparks on click, site-wide |
| Noise | Animated film-grain overlay |
| SpotlightCard | HQ dashboard panels |
| DotGrid | Interactive dot field behind the CTF console |
| GlitchText | 404 page |

To add more, copy a component from the React Bits repo's `src/ts-tailwind/` into that folder.

## Architecture

```
src/
  components/
    three/        FilamentScene (R3F), custom shaders, geometry, per-route compositions, SVG fallback
    animations/   SplitText, Reveal, Parallax, DecryptedText, Magnetic, CustomCursor, Loader, Marquee
    navigation/   Navbar (glass on scroll, active indicator, dropdown), MobileMenu
    layout/       RootLayout (Lenis, page transitions, loader, cursor), Footer
    sections/     ChallengeTracks, StackedCards, ScrubText, FinalCTA
    cards/        MemberCard, SVG visuals (network, cipher wheel, daily clock)
    ui/           Button, PageHero, TiltCard, Accordion, Icons, Logo, SectionLabel
    reactbits/    React Bits components (see above)
  pages/          one folder per route (all lazy-loaded except Home)
  data/           all editable content
  hooks/          media queries, graphics tier detection, Lenis provider
  lib/            GSAP setup, shared scroll/pointer state, hashing, utils
```

### The 3D filament

One persistent WebGL scene (`components/three/`) renders the logo's red-orange scribble as interlinked 3D filaments: hand-drawn orbital loops, light pulses travelling along each strand, particle sparks and atmospheric dust. Each loop also carries an "ordered" polygonal twin, so the vertex shader can morph between **chaos** (the logo scribble) and **structure** (the CTF lattice). Every route defines a composition in `sceneConfig.ts`; the scene eases between them on navigation, reacts to scroll (it unravels on the home hero), and follows the cursor.

Performance: a single draw call for all filaments, lazy-loaded scene chunk, adaptive DPR, a lighter tier on phones/low-memory devices, and a static SVG fallback when WebGL is unavailable or the visitor prefers reduced motion.

### Accessibility

Skip link, semantic landmarks, focus management on route change, keyboard-operable menus/tabs/accordions/modals (Escape closes), ARIA on interactive widgets, `prefers-reduced-motion` support (no loader, no smooth scroll, no WebGL, no text animations), and a custom cursor only on fine pointers.

## Brand assets

`public/brand/`: the original logo (`sch1z0-logo-original.png`), a dark-mode colourway with identical form (off-white letters, original `#FF4328` scribble), favicons and a 1200×630 social preview image.
