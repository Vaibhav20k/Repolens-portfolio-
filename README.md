# Vaibhav Kandpal · Portfolio

Live site: https://vaibhavos.indevs.in · React 18 + Vite 6 · deploys to Vercel.

This README is the handover document: what the site is, what was changed in the
redesign, what is **verified** and what is **not**, and a checklist of everything
still to do, with how to do each item.

---

## 1. Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # outputs dist/ (also writes llms.txt, sitemap.xml)
npm run preview    # serve dist/ locally
npm run lint
```

Node 22 (what CI uses). Optional env vars (Vercel → Project → Settings → Environment Variables):

| Variable | Used by | Notes |
|---|---|---|
| `OPENROUTER_API_KEY` | AI terminal, read by `api/chat.js` (server only, **no `VITE_` prefix**) | local: `.env.local`; Vercel: Project → Settings → Environment Variables |
| `OPENROUTER_MODEL` | AI terminal, server side | defaults to a free Nemotron model |
| `SITE_URL` | sent to OpenRouter as the referer | defaults to `https://vaibhavos.indevs.in` |
| `VITE_GITHUB_USERNAME` | repo list in the terminal | defaults to `Vaibhav20k` |

---

## 2. What changed in this redesign

**Landing ("who's asking?"):** the split / torn-edge landing is gone. The first screen is one terminal prompt:
`$ whoami`, your name and roles, then the big question **who's asking?** with two rows underneath: **[R] Recruiter**
(→ Quick view) and **[D] Developer** (→ full site). Below them is a text field: type a question, press Enter and the
AI terminal opens with it already asked (the landing itself makes no model call); two suggestion chips do the same in
one tap. A faint, static tile portrait sits behind the text as texture. The cat sits bottom-right and reacts: hover a
row, start typing, idle for 12 s, or choose. Keys: `R`, `D`, `/` or any other character focuses the field, `Esc`
clears it. Facts (roles, counts, wins) are read from `portfolioData.js`. `?view=quick` / `?view=site` still skip it,
and clicking the cat on the site returns to it. On a phone it is one column with the cat above the facts.
Known trade-off: `R` and `D` are single-key shortcuts, so typing a question that starts with r or d *before*
clicking the field triggers a path; click the field or press `/` first. Code: `src/components/landing/Landing.jsx`
(+ `.module.css`); the terminal receives the question through a `bootQuery` prop (`App` → `TerminalHost` →
`TerminalWindow`).
**Two landings, one per device.** Phones (viewport 720 px or narrower) get **"Ingress"** (concept A, 
`LandingStream.jsx`): a canvas stream of packets flows into a router node and out along `/quick` (**Q**) and
`/explore` (**E**); **T** opens the terminal; hovering or focusing a route steers the stream (quick turns the packets
paper-white). Everything wider gets the **"who's asking?" prompt** described above (concept B, `Landing.jsx`). The
choice follows the viewport live (desktop shows the split-face landing); `?landing=a`, `?landing=b` (the older prompt) or `?landing=split` forces one for previewing. Ingress is lazy-loaded.
The phone landing has no free-text field (use `T` or the link); the prompt landing's field is desktop-only now.

**About section (React Bits components, all local copies in `src/components/ui/`):**
`ProfileCard` (tilt + holo foil) is the default card; hovering it for ~0.45 s, clicking/tapping it or pressing Enter flips to
a `SpotlightCard profile (chips and numbers from `portfolioData.profile`). Experience is an accordion timeline
(`ExperienceList`). "Tools I use" is four `BounceCards` with inline SVG icons (`SkillCards`); clicking a card decodes
its tools below with `ScrambledText`. `gsap` is back **only** for `ScrambledText`: it is lazy-loaded (~37 kB gzipped,
its own chunk) once the section is within 400 px of the viewport. The résumé-only skills shrink to the four groups in
`portfolioData.skills` + `skillLabels`.
**All projects page:** `?view=works` (button under the project list): terminal-framed grid with a clean SVG cover per
project (`projectCovers.js` + `ProjectCover.jsx`), a `grep` filter and topic chips.

**Pets:** three original SVG pets (Ember the fox, Hoot the owl, Zap the bright cyan robot; `src/components/pets/`) wander the page. On
the landing they roam the whole screen, on the site they stay along the bottom edge. They walk, sit, blink, sleep when
idle, every so often follow the cursor for 4-5 s (Hoot the owl flies for longer trips: wings open and beat, the body banks about 20 degrees into the direction of travel, its shadow shrinks while it is high), jump (with a heart) when clicked, can be picked up with the mouse or a finger and dropped anywhere (they fall to the ground and hop), and talk through a speech bubble (the landing
sends its hints with a `pet-say` event). A random pet appears on each visit; "change pet" (bottom right) picks one and
remembers it in `localStorage` (`vk-pet`). Reduced motion: the pet stands still. The old static cat on the landings is gone;
the small top-left cat button that returns to the start screen is unchanged.
**Logo:** `public/favicon.svg` is a 16x16 Minecraft-tile style pixel face (black hood with strings, lime goggles, smirk). It is also the top-left button that returns to the start screen (`Logo.jsx`). The PNG icons (`favicon-32`, `apple-touch-icon`, `icon-192`, `icon-512`) are exported from the same grid with nearest-neighbour scaling.

**Fuller pages:** soft accent glows sit behind the whole site (`.site::before` in `globals.css`, no grid lines), and the Projects section shows four project covers with a "View all" button that opens a carousel of every project.

**Contact, scroll effect, voice, highlights:**
`ContactDock` (right edge: ask my AI, WhatsApp me, Call me) plus WhatsApp/phone icons in the nav and buttons in Contact; both are plain
an outline is drawn by a small "AI" cursor, then the content fades in (reduced motion: no effect; content stays in the DOM).
The terminal window has a Chat / Voice switch: `VoicePanel` + `Orb` use the browser's speech recognition (Chrome, Edge, Safari;
not Firefox) and speech synthesis, and ask through the same `/api/chat` proxy; typed questions still work everywhere.
`ParticleTitles` (React Bits ParticleText) shows four rotating highlights under the hero.

**Content source:** `portfolioData.js` was updated from the 2026 résumé (Machine Learning Engineer headline, Magppie
and Cimplifie internships, IIT Roorkee certificate, DualSentry and RCAI numbers, Roomform project, Elastic × Google
Cloud and NASA top-5-in-India wins). Projects may now omit `github` and `image` (Roomform does); `seoPlugin.js`,
`QuickView` and `Work` handle that.

**Hero:** "Hello! I'm VAIBHAV KANDPAL", three roles, one proof line, buttons (See my work / Résumé / ask me anything),
and the **tile portrait** on the right (see §4). Achievements tape underneath.

**Rest of the site:** top bar (email, nav, Quick view), About (statement, facts, experience, milestones, skills, all
visible, nothing hidden behind "click to expand"), Projects as a list with a hover preview and project modal, FAQ, Contact.
Palette is warm black + paper white + signal lime (`#c8f560`) instead of his purple. One font family (Space Grotesk) plus JetBrains Mono.

**Performance**

| | Before | After |
|---|---|---|
| Initial JS (gzip) | ~165 KB app + ~1.3 MB Spline/physics chunks | ~80 KB (+30 KB animation chunk loaded after first paint) |
| `public/` assets | 66 MB (8 project PNGs of 5–9 MB each, Spline scene, 3 unused images) | 1.9 MB (WebP) |
| Third-party fonts | Google Fonts request (render-blocking) | self-hosted, latin only |
| Mouse cursor | re-rendered the whole React tree on every mouse move | ref + one rAF loop, no re-renders |
| Terminal / Quick view | loaded up-front | lazy-loaded on first use |

Removed dependencies: `@splinetool/react-spline`, `three`, `@react-three/fiber`, `@react-three/drei`, `gsap`, `lenis`.
Deleted the Spline robot, coffee-cup/mouse 3D decorations, loader, and the old unused components.

**SEO / GEO / AEO** (all generated from `src/data/portfolioData.js` by `seo/seoPlugin.js`, so nothing drifts):
title/description/canonical, Open Graph + Twitter cards with a real `og-image.png`, JSON-LD (`WebSite`, `ProfilePage`,
`Person`, project `ItemList`, `FAQPage`), crawler-readable static HTML inside `#root` (React replaces it), `robots.txt`
that explicitly allows search and AI crawlers, `sitemap.xml` (home, résumé and one standalone page per project at `/projects/<id>/`, generated by `seo/seoPlugin.js`), `llms.txt` + `llms-full.txt`, a visible FAQ section, favicon set + manifest, cache headers in `vercel.json`.

---

## 3. Verified vs not verified (be honest with yourself here)

**Verified**
- `npm run build` and `npm run lint` pass.
- Desktop (1440×860, headless Chrome): landing, hero + portrait animation (start / mid / rest), About, Work list, FAQ all looked at and fixed.
- Lighthouse (mobile profile, local build, **before** the last contrast tweak): Performance 91, Accessibility 95, Best Practices 96, SEO 100; 195 KB total transferred, CLS 0. FCP/LCP 1.9 s, TBT 310 ms.
- No-JS view contains ~7,700 characters of real content (crawler view works).
- JSON-LD parses; `llms.txt` / `sitemap.xml` / `robots.txt` are emitted to `dist/`.

**Not verified: please check these**
- **Mobile layouts**: screenshots were captured but **not reviewed**. Open on a real phone.
- **Quick view overlay and the AI terminal after the restyle**: captured, **not reviewed**. The terminal CSS only had colours swapped (red/grey → orange); it was not redesigned.
- Lighthouse was **not re-run** after raising the muted-text contrast (`--color-text-muted` → `#857f75`). The first run flagged colour contrast; expect it to be fixed, confirm it.
- Safari / Firefox, and `prefers-reduced-motion` behaviour, were not tested.
- Deployment: nothing was deployed. The Vercel Analytics script 404s locally; that is expected and fine on Vercel.
- The AI terminal was not run against a live OpenRouter key.

---

## 4. The portrait (the ASCII/tile animation)

Component: `src/components/hero/AsciiPortrait.jsx`. Data: `src/data/portrait.js` (a 58×42 brightness grid, ~3 KB).

How it works: each cell becomes a square tile; **brightness controls tile size and colour** (bright = large near-white tile,
dark = small orange tile), like a halftone. On load the tiles start scattered at random depths and the camera swings round
until they snap into the face. At rest it is a crisp front-facing grid. The mouse only tilts it slightly. Click to replay.
Plain 2D canvas, no WebGL, pauses when off-screen, static for reduced-motion users.

To change the photo:
```bash
pip install "rembg[cpu]" pillow numpy
python3 tools/make-portrait.py path/to/photo.jpg
# then set aspect-ratio in AsciiPortrait.module.css (the script prints the value)
```
Best input: front-facing, even light, face centred, plain background. The current photo is a low-angle selfie with a hand
under the chin, so the cut-out is cropped to head + shoulders; a straighter photo will look noticeably better.
Tuning knobs: `GRID_W` in the script (more columns = finer), `REST_SPREAD`, tile size formula `0.3 + 0.64 * v`, and the colour `STOPS` in the component.

The landing reuses the same component as a faint, static backdrop (`play={false}`; the assemble animation only runs in the hero, because running it on the landing as well pushed Lighthouse TBT to ~2.1 s on mobile).

---

## 5. Checklist: what to do next

Order = priority. "How" says exactly what to do.

### Must do before you call it launched
- [~] **S1. OpenRouter key off the browser: code done, deploy steps left.** The terminal now calls `/api/chat` (`api/chat.js` + `api/_proxy.js`, same handler in `npm run dev` via `vite.config.js`). The server picks the model, caps request size, allows same-origin browser requests only and rate-limits per IP (best-effort, per instance). *Still to do:* on Vercel add `OPENROUTER_API_KEY`, **delete the old `VITE_OPENROUTER_API_KEY`**, and **rotate any key that was ever in a deployed build**. Remaining exposure: anyone can still use the endpoint as a small free-model chat within those caps.
- [ ] **S2. Decide whether your phone number should be public.** It appears in the Contact section (`Contact.jsx`) and is also fed to the AI terminal's prompt (`src/services/copilotClient.js`, line ~185), so the terminal can repeat it. It is **not** in the crawler HTML, JSON-LD, `llms.txt` or Quick view. Scrapers and spam harvest visible numbers. *How:* delete the Phone row in `Contact.jsx` and the phone line in `copilotClient.js`, and remove `contact.phone` from `portfolioData.js`; keep email + LinkedIn.
- [ ] **R1. Review on a real phone** (iPhone Safari + Android Chrome): landing stack, hero, portrait size, nav menu, project list, modal, FAQ, Quick view.
- [ ] **R2. Click through everything once:** both landing sides, `1`/`2`/`T` keys, mascot → back to landing, Quick view → Explore, project modal → "Know More" → terminal, Résumé link, mailto, all social links.
- [ ] **R3. Re-run Lighthouse** (`npx lighthouse https://vaibhavos.indevs.in --view`) on the deployed site and fix anything under 90. CI already enforces ≥0.75 perf / ≥0.9 others (`.lighthouserc.json`).
- [ ] **R4. Update `public/resume.pdf`** so it matches the site (it is the old file). Delete any stray `My_Resume.pdf` copies.
- [ ] **R5. Confirm the facts** in `src/data/portfolioData.js`, because the site, JSON-LD, FAQ and `llms.txt` all quote them: Cimplifie dates (Jun–Jul 2026), ADGIPS years, award wording, GitHub repo URLs, the OrbitAir live link.

### SEO (getting found)
- [ ] **E1. Google Search Console:** the verification file `public/google40cc44a834496da3.html` is kept; confirm the property for `vaibhavos.indevs.in`, **submit `https://vaibhavos.indevs.in/sitemap.xml`**, then "Request indexing" for `/`. Do the same in **Bing Webmaster Tools** (this also feeds ChatGPT/Copilot search).
- [ ] **E2. Validate structured data:** run the live URL through https://search.google.com/test/rich-results and https://validator.schema.org. Fix any warning.
- [ ] **E3. Check the share card:** paste the URL into LinkedIn Post Inspector and https://www.opengraph.xyz. The image is `public/og-image.png` (1200×630).
- [ ] **E4. Consider a real domain.** `indevs.in` is a free subdomain service; search engines treat a name-based `.in`/`.dev` domain you own as a stronger, more stable identity. If you move, update `siteUrl` in `portfolioData.js`, `public/robots.txt`, and add 301s.
- [ ] **E5. One URL per project (biggest remaining SEO/GEO win).** Today everything is one page. Give each project its own page (`/projects/dualsentry`) with its own title, description and `SoftwareSourceCode` JSON-LD, and list them in the sitemap. *How:* extend `seo/seoPlugin.js` to emit a static HTML file per project from `portfolioData.projects`, and add them to `sitemap()`; or move to a small prerender tool such as `vite-react-ssg`.
- [ ] **E6. Fix or drop `npm run build:blog`.** It points at `../../../Projects/blogs/quartz/...` on your old machine and will fail anywhere else. The nav links the blog at `vaibhav20k.github.io/blog/`; make sure that blog links back to the portfolio and add the blog URL to the sitemap if you want it indexed.

### GEO / AEO (being quoted by ChatGPT, Claude, Perplexity, Google AI Overviews)
- [ ] **A1. Make facts consistent everywhere.** AI answers are built from several sources. Use the same name, headline ("Data Scientist & ML Engineer"), city and award wording on LinkedIn, GitHub profile README, Devpost, Instagram bio and this site.
- [ ] **A2. Add a GitHub profile README** (`Vaibhav20k/Vaibhav20k` repo) that links to the portfolio and the 8 projects. Give each repo a clear description + topics + a README that states what it does in the first two sentences.
- [ ] **A3. Get third-party mentions** of the two big wins (Paytm Agent{A}thon, NASA Space Apps top 5): Devpost / NASA event page / LinkedIn posts / blog write-ups. AI systems trust claims that appear on independent sites.
- [ ] **A4. Grow the FAQ** with the questions people actually ask (`faq` array in `portfolioData.js`): "Is Vaibhav open to internships?", "What did he build for NASA Space Apps?", "What is DualSentry?". Keep answers 1–3 plain sentences. They flow to the page, JSON-LD and `llms.txt` automatically.
- [ ] **A5. Add dates.** Show "Last updated" on the page and keep `dateModified` current (it is set at build time).
- [ ] **A6. Write 2–3 case-study posts** on the blog (DualSentry, RACE, RCAI) and link them from the project pages. This is the strongest long-term signal.

### Design / polish
- [ ] **D1. Portrait quality:** re-shoot a front-facing, evenly lit photo and regenerate (§4). Optionally try `GRID_W = 64–70`.
- [ ] **D2. Redesign the terminal window** (`src/components/terminal/*`) to match the new look; right now it is the old layout with orange recoloured.
- [ ] **D3. Project modal** (`ProjectDetailsModal`) works but is the old layout recoloured; consider a simpler two-column card.
- [ ] **D4. Real project screenshots** instead of the current cover images (they are 2048² WebP renders). Keep each under ~150 KB.
- [ ] **D5. Tab icon:** `public/favicon.svg` is a simple "VK" mark I generated; replace if you have a logo.
- [ ] **D6. Reduced-motion and keyboard pass:** tab through the page; the landing is reachable by keyboard (`1`, `2`, `T`, and the buttons) but the two big panels are click targets only.

### Housekeeping
- [ ] **H1. `docs/*.md` describe the old design** (Spline robot, red palette, loader). Update or delete them so they don't mislead you or a future AI session.
- [x] **H2.** The old beige mock-up (`reference/landing-page-reference.png`) is not the landing page; it is left out of this zip. Delete the `reference/` folder from your repo.
- [ ] **H3. CI:** `.github/workflows/{build,deploy,lighthouse,security}.yml` were not changed. They run `npm ci`, so commit the updated `package-lock.json` from this zip.
- [ ] **H4. Commit in small steps** (`git add -A && git commit`) so you can roll back; the zip has no `.git` folder.

---

## 6. File map

```
index.html                  meta tags + placeholders the SEO plugin fills in
seo/seoPlugin.js            JSON-LD, static crawler HTML, llms.txt, sitemap (build-time)
vercel.json                 cache + security headers
public/                     og-image, icons, robots.txt, manifest, resume.pdf, projects/*.webp
src/data/portfolioData.js   ← single source of truth: edit content here
src/data/portrait.js        generated portrait grid (tools/make-portrait.py)
src/styles/variables.css    ← colours, fonts, spacing tokens (change the palette here)
src/App.jsx                 landing / quick view / site switching, lazy chunks
src/components/landing/     "who's asking?" prompt landing
src/components/hero/        hero + tile portrait
src/components/{about,work,contact,nav,mascot,cursor,quickview,terminal}/
tools/make-portrait.py      photo → portrait grid
```

Colour tokens: accent `#c8f560` (was orange `#ff5a1f`; the tile portrait, landing packets, skill icons and icons were re-rendered to match), background `#0b0a09`, paper `#f2eee7`, text `#f5f0e8`.

---

## 7. Continuing in a new Claude session / account

A new session will not remember this one, so give it this repo and say:

> Read README.md first. Continue from §5 "Checklist: what to do next". Start with S1 (move the OpenRouter key to a
> serverless function), then R1–R3. Content lives in `src/data/portfolioData.js`; do not hand-edit generated files
> (`src/data/portrait.js`, anything under `dist/`). Don't re-add Spline/three/lenis; gsap is allowed only for the lazy `ScrambledText` chunk.

Do **not** put secrets (`.env`, API keys, Vercel tokens) in the zip or in chat. Re-create them in Vercel on the new setup.
