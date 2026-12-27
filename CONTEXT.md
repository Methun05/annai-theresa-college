# Context: read this first
Last updated: 27 December 2026

## Where we are
**Stage: tech stack.** The Astro project is set up with a motion test page only; no real pages yet. Methun approved the homepage sections and the pages (About is optional but likely). Font and colours are locked. The logo is parked for later.
Methun will give a reference for each section before it is designed. Do not design or build a section without it.

## The project
A website for a small healthcare-course college for girls in Kallakurichi, Tamil Nadu. Methun's uncle and aunt run it and teach most subjects; doctors visit to give training.
- **Place:** rented 2nd and 3rd floor rooms, 73 Raja Nagar, opposite SBI Bank, Kallakurichi 606202. Google Maps: 4.9 stars, opens 9:30 AM Monday, closed Sunday, no website linked
- **Students:** mostly girls from nearby villages and government schools. About 98% of visits will be on mobile
- **Strength:** one or two small batches, taught and followed up personally. Internship, then a hospital job for those selected
- **Goal:** be found on Google, build trust, get WhatsApp enquiries

## Decided
| Topic | Decision |
|---|---|
| Font | Inter, weights 400 and 600 |
| Colours | Blue #1D4DD3, black #111111, white, WhatsApp green #25D366, yellow #FFD166 only if needed |
| Contact | WhatsApp and calls: 97875 82482. Floating WhatsApp button, bottom left |
| Language | English first, Tamil switch later. Tamil font not chosen |
| Not included | CMS, student login, online payment |
| Hosting | Vercel. Methun buys the domain at the end |
| Approval | Methun approves everything |

Full rules: `brand/BRAND.md`. Values for code: `brand/tokens.css`.

## Still open
1. **Opening screen:** A (blue) or B (white, photo first). Claude recommends B if there is a good photo. See `brand/india-research.html`
2. **Logo:** the college already has a badge: two hands holding a heart with a heartbeat line. Claude recommends redrawing that simply in our colours. Methun first wanted Annai Theresa's face, but a face is hard to read when small, other institutions use it, and permission may be needed. Never use the blue-striped sari border (trademark)
3. **Tamil first?** Claude recommends it because many parents may not read English
4. **Certificate and wording:** the flyer lists 5 two-year courses (patient care, lab, operation theatre, general duty, X-ray), approved by VCVRT, a private council. None is a nursing course the state council registers, so "nursing college" and the headline need rethinking. Methun says he has all the approval letters (27 Dec); Claude has not seen them yet. Match the site wording to what they say. The state council registers ANM, GNM and BSc Nursing graduates. Until we see the document, do not write "registered nurse", "recognised" or "government approved"
5. **Bharathidasan University tie-up:** not confirmed. The board next door advertises a Bharathidasan study centre under another name. We need the letter. Keep it off the site until then

## Next steps
1. Methun shares a reference for each section, one step at a time
2. Collect missing facts and photos: `content/NEEDED.md`
3. Write the homepage words
4. Mobile homepage design, then the other pages, then desktop
5. Logo rework
6. Tamil font and text
7. Build (planned: Astro, static), test, domain, launch, add the site to Google Maps

**Pages for version 1 (proposed):** Home, Courses, About, Admissions and contact.

## Research so far
- **Similar name:** Annai Theresa College in Madurai also teaches nursing, so always show "Kallakurichi"
- **Local competitors:** London College of Nursing (BSc), Dr. R.K. Shanmugam (ANM), Kalam Community College, Sri Lakshmi School of Nursing. The four college or directory sites read were in English, with no exact fees or nursing placement numbers
- **Indian hospitals and medical colleges:** 18 sites measured, 11 lead with blue, clean sans-serif fonts dominate

## Working with Methun
- Think like a product designer: research, references and reasons before screens
- Give a real opinion and disagree when needed. Do not just accept everything
- Premium, elegant, confident. No quirky fonts, no dull colours
- Show work on localhost
- Never invent fees, numbers, names or placements. Mark gaps as `[NEEDED]`
- Commits are in Methun's name only

## Files
| Path | What it is |
|---|---|
| `brand/BRAND.md` | Brand rules, the source of truth |
| `brand/brand-guide.html` | The same rules, shown visually |
| `brand/india-research.html` | Saved research on Indian hospitals, with openings A and B |
| `brand/colours.html` | Every colour tried |
| `content/COLLEGE.md` | Translated flyer, facts by page, and claims we must not publish yet |
| `src/` | Site code. Only the motion test so far |
| `TECH-STACK.md` | Stack, chosen motion, useful references, rules against AI slop |
| `content/SECTIONS.md` | Homepage sections and page plan |
| `content/source/` | Flyer and current logo. Shows students, keep private |
| `content/NEEDED.md` | What to collect from the college |
| `design/explorations/` | Old trials. Do not copy values from here |
| `design/references/` | Screenshots of other sites. Reference only, never publish |

## View on localhost
Site code: `npm install`, then `npm run dev`, then http://localhost:5196/motion (stop with `npx astro dev stop`)

Brand pages:
```
cd ~/annai-theresa-college
python3 -m http.server 5195 --bind 127.0.0.1
```
Then open http://localhost:5195/brand/brand-guide.html

## Update, 27 Dec 2026: opening trial and footer
- React is now in the project (Astro islands). SmoothUI `short-slide-right` and `drift-pool` were added with its CLI, in `src/components/smoothui/`.
- `Intro.astro`: preloader on our blue, the whole sentence at once ("Learn to care. Start your career."), then lifts with a curved edge, about 2 s in total. Our own code, no React (skiper8 is paid). Once per visit, any tap skips, every reload in dev. It is NOT the hero.
- **Methun, same day: the falling stickers made the site feel toyish. "We are creating a college website."** No toys, physics, spinning or sticker piles. Calm and credible; real photos lead. The 3D items (`public/stickers/`, source in `brand/medical-icons/own/`) and `drift-pool` are unused.
- `/` has a placeholder hero and `Footer.astro` (plain links, white on black). Hero design and all UX writing: later.
- Footer links to /courses, /about and /admissions, which are not built yet.
- `WhatsApp.astro`: floating button, bottom right everywhere (Methun's choice). Desktop pill (`WhatsAppPill.tsx`) adapted by hand from uselayouts "get-in-touch", no spinning; phones get a plain round link.
- `ApparatusSection.astro`: the one playful section. SmoothUI `particle-atlas`, edited (do not overwrite): dots form one apparatus per course from `public/apparatus.bin`, made by `brand/medical-icons/own/cloud.js`.
- Opinions given, not built: no `prism-beam` (spinning rainbow rim) on phones; `bokeh-flight` for event photos, not reviews.
- Reviews section: waiting for real reviews from Methun (later). Never make any up.
- Versions: add a new entry at the TOP of `CHANGELOG.md` for every release (`## Version X, date`, plain words, it is public). The footer shows the latest one on the live build only and links to `/versions`. Launch = Version 1.0.
- `LifeSection.astro`: "Life at the college" photo stack that opens into a grid (adapted from uselayouts expandable-gallery, tilt reduced). Grey boxes only: needs 6 to 9 real photos with permission BEFORE launch. Reviews stay a separate, simple section.
- **Buttons (Methun approved): semi-rounded, 10px.** One shared `.btn` (56px) and `.btn-small` (44px) in `brand/tokens.css`. Only the floating WhatsApp button is fully round.
- `Nav.astro`: name left, Courses / About / Admissions centre, "Apply now" right (opens WhatsApp: "Hi, I want to apply for admission."). Sticky, solid white. Phones show name + Apply now; phone menu not designed yet.
- Blue stays #1D4DD3 (Methun compared it with the University of Surrey blue). Methun likes Surrey's logo style: one solid one-colour symbol + strong name on two lines. Use that for the logo work.
- Footer layout (after the ObsidianUI footer Methun sent): small name, copyright and legal links on the left, link columns on the right, link text 14px desktop / 15px phone, big faint "Annai Theresa" behind the walkers.
- **Footer variations: never overwrite one.** Each lives in `src/components/footers/`: Footer 1 = big name + links, no people; Footer 2 = Footer 1 + walkers; Footer 3 = small name left, small links, faint big name behind the walkers (in use). A new idea becomes Footer 4. `Footer.astro` picks the one in use; `/footers` shows all (delete before launch).
- **Walkers.** `Walkers.astro` inside the black footer, at the very bottom: our own drawn doctors, nurses, a saree teacher and students, in two depths (front walks right, back is smaller and darker and walks left). Methun rejected the first try: pale strip, slow, all one way.
- `/privacy` and `/terms` are DRAFTS (`src/content-legal/*.md`, layout `Legal.astro`). The college must confirm every line before launch, then remove the draft note and noindex.

## START HERE next session (after 27 Dec 2026)
Saved as Version 0.1. Done: opener, desktop nav, dots section, life gallery (grey boxes), WhatsApp button, footer (Footer 3 in use), draft legal pages.
1. **Logo** (suggested next): Surrey style, one solid one-colour symbol + strong name. Keep every idea as a numbered variation.
2. **Hero:** needs a real photo from the college and a reference from Methun.
3. Later: Courses, About and Admissions pages, phone menu, real reviews, Tamil.
- **Needed from the college:** opening hours, 6 to 9 photos with permission, approval letters, legal text check.
- **Open questions:** remove the unused SmoothUI helper files? Same underline effect on the nav links?
