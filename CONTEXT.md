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
