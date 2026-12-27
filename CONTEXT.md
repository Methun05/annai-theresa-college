# Context: read this first
Last updated: 27 December 2026

## Where we are
**Stage: brand. No site code yet.** Font and colours are locked. The logo is next.
Do not start building the site until Methun says so.

## The project
A website for a small nursing-course college for girls in Kallakurichi, Tamil Nadu. Methun's uncle and aunt run it and teach most subjects; doctors visit to give training.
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
2. **Logo:** Methun wants Annai Theresa's face. Claude advises a simple mark instead: a face is hard to read when small, other institutions use it, and permission may be needed. Never use the blue-striped sari border (trademark)
3. **Tamil first?** Claude recommends it because many parents may not read English
4. **Certificate:** which one do students get, and who issues it? The state council registers ANM, GNM and BSc Nursing graduates. Until we see the document, do not write "registered nurse", "recognised" or "government approved"
5. **Bharathidasan University tie-up:** not confirmed. The board next door advertises a Bharathidasan study centre under another name. We need the letter. Keep it off the site until then

## Next steps
1. Logo
2. Collect content and photos: `content/NEEDED.md`
3. Page structure and wording
4. Mobile page designs, then desktop
5. Tamil font and text
6. Build (planned: Astro, static), test, domain, launch, add the site to Google Maps

**Planned pages:** Home, Courses (one page each), Our students, About, Admissions, Life here, Contact.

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
| `content/NEEDED.md` | What to collect from the college |
| `design/explorations/` | Old trials. Do not copy values from here |
| `design/references/` | Screenshots of other sites. Reference only, never publish |

## View on localhost
```
cd ~/annai-theresa-college
python3 -m http.server 5195 --bind 127.0.0.1
```
Then open http://localhost:5195/brand/brand-guide.html
