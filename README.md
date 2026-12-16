# Sch1z0: Official Digital Headquarters

The multi-page website for **Sch1z0**, a student-led cybersecurity collective (CTFs, cryptic hunts, unconventional problem-solving).

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Three.js + React Three Fiber + Drei (custom GLSL) · GSAP + ScrollTrigger + SplitText · Motion (formerly Framer Motion) · React Bits · Astryx (HQ) · Hairline · Lenis · Lucide · cmdk (command palette, Ctrl/⌘ K) · Sonner (toasts) · NumberFlow (drop countdown) · Embla (level carousel) · sugar-high (code highlighting)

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
| `/` | Home (hero, what we do with Hairline figures, daily tracks, CTA) |
| `/about` | Identity, mission, the four principles (pinned horizontal scroll), approach |
| `/challenges` | Challenge HQ: both tracks with equal weight, comparison, difficulty tiers |
| `/challenges/ctf` | CTF HQ: interactive category console, progression, the daily loop |
| `/challenges/cryptic` | Cryptic HQ: **playable 3-stage demo hunt**, anatomy of a clue |
| `/members` | Filterable, searchable directory with profile modals (`?member=<id>` deep links) |
| `/community` | Discord feature (copy invite), what's inside, Instagram |
| `/hq` | Astryx dashboard: side nav sections (`?section=…`), tracks, quick links, resources, announcements, roadmap |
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

## Home page content

The warm-up terminal, the cryptic clue, the sample levels, the night timeline and the "overheard" lines all live in `src/data/lively.ts`. They are illustrative writing, not a live feed: edit them freely. `DROP_HOUR_IST` sets the hour the countdown counts down to.

## React Bits

Components from [React Bits](https://reactbits.dev) live in `src/components/reactbits/` (TypeScript + Tailwind source, copied as the library intends, with its licence alongside):

| Component | Where it's used |
|---|---|
| SplitText | Every headline's masked character reveal (via `animations/SplitText.tsx`) |
| DecryptedText | Cipher-scramble text across the site (via `animations/DecryptedText.tsx`) |
| ScrollReveal | Scroll-scrubbed paragraphs on Home and About (via `sections/ScrubText.tsx`) |

To add more, copy a component from the React Bits repo's `src/ts-tailwind/` into that folder.

## Design system

- **Hallmark** ([Nutlope/hallmark](https://github.com/Nutlope/hallmark)) sets the design rules: tokens only, no eyebrow labels, sentence case, a 2px focus ring, no sideways scroll. The stamp at the top of `src/styles/index.css` records the rules this site follows and any it waives. A baseline audit lives in `.hallmark/before.txt`.
- **unslop** ([heydamir/unslop](https://github.com/heydamir/unslop)) informs the quiet chrome: one bright element per screen, no glows, gradients, grain or looping motion, and 8 to 10px control radii.
- **Hairline** (`@lucasmarkes/hairline`) supplies the line-drawn figures on Home, Challenges, CTF, Cryptic, Community, HQ and 404. They take their colours from the `--hairline-*` variables in `:root`.
- **Astryx** (`@astryxdesign/core`) powers the `/hq` dashboard: SideNav, TabList, MetadataList and EmptyState. The theme is in `src/themes/sch1z0/sch1z0Theme.ts`. Astryx CSS loads only on the HQ route.

## Member photos from Discord

Set `discordId` on a member in `src/data/members.ts` to show their current Discord avatar. `api/discord-avatar.js` (a Vercel function) looks it up and redirects to Discord's CDN, cached for a day. It needs a bot token:

1. Create an application at discord.com/developers/applications, open **Bot** and click **Reset Token**. The bot does not need to join any server.
2. In Vercel, open the project's **Settings → Environment Variables** and add `DISCORD_BOT_TOKEN` with that token, then redeploy.

A `photo` always wins over the Discord avatar. Without a token or avatar the card shows initials.

## Architecture

```
src/
  components/
    three/        OrbitScene (R3F), custom shaders, ribbon geometry, per-route compositions, SVG fallback
    animations/   SplitText, Reveal, DecryptedText
    navigation/   Navbar (glass on scroll, active indicator, dropdown), MobileMenu
    layout/       RootLayout (Lenis, page transitions), Footer
    sections/     ChallengeTracks, ScrubText, FinalCTA, NextPage
    cards/        MemberCard
    ui/           Button, PageHero, Accordion, Icons, Logo
    reactbits/    React Bits components (see above)
  themes/         Astryx theme for HQ
  pages/          one folder per route (all lazy-loaded except Home)
  data/           all editable content
  hooks/          media queries, graphics tier detection, Lenis provider
  lib/            GSAP setup, shared scroll/pointer state, hashing, utils
```

### The 3D orbits

One persistent WebGL scene (`components/three/`) builds the logo in 3D: three red ribbon rings, each tapering along its length, orbiting a shared centre. When the rings lock into the logo pose, the view head-on is the mark. When they come apart they tumble on their own axes, and every ring keeps turning in its own plane with a highlight that travels along it. Every route defines a composition in `sceneConfig.ts` (how locked the rings are, how fast they tumble, position and scale); the scene eases between them on navigation. On the home page the rings start in the logo pose and come apart as you scroll.

Performance: three ribbon meshes sharing one shader, lazy-loaded scene chunk, adaptive DPR, a lighter tier on phones/low-memory devices, and a static SVG fallback when WebGL is unavailable or the visitor prefers reduced motion.

### Accessibility

Skip link, semantic landmarks, focus management on route change, keyboard-operable menus/tabs/accordions/modals (Escape closes), ARIA on interactive widgets, `prefers-reduced-motion` support (no smooth scroll, no WebGL, no text animations), and content that stays visible without JavaScript.

## Brand assets

`public/brand/` (`-light` files are for dark backgrounds, `-dark` for light):

- `sch1z0-mark.svg`: the mark, three red ribbon orbits woven over and under each other.
- `sch1z0-wordmark-*.svg`: sch1z0 set wide, with the 1 and 0 in red.
- `sch1z0-lockup-*.svg`: the mark beside the wordmark (used in the nav).
- `sch1z0-emblem-*.svg`: the mark stacked above the wordmark.
- Favicons (SVG, 32, 64, 180, 192, 512), a 512px Discord server icon and a 1200×630 social preview.

Every mark is drawn as vector paths, so it renders the same without the font installed. Palette: orbit red `#EA2A1F` (fills; ink text on it passes AA), `#FF4A3D` for red text on ink, deep red `#8C110C`, bone `#ECECEA`, ink `#080808`.

Type: Archivo (variable width axis: wide for headlines, condensed capitals for labels) and IBM Plex Mono for data, codes and numbers. Corners are square throughout, and the layout sits on a visible 12-column grid.
