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
| Font | Archivo, weights 400 and 500. Never heavier than 500 (Methun, 29 Dec) |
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
- `/privacy` and `/terms`: text in `src/content-legal/*.md`, layout `Legal.astro`. Approved by the college (Methun, 28 Dec). Remove `noindex` at launch.

## START HERE next session (after 27 Dec 2026)
Saved as Version 0.1. Done: opener, desktop nav, dots section, life gallery (grey boxes), WhatsApp button, footer (Footer 3 in use), draft legal pages.
1. **Logo** (suggested next): Surrey style, one solid one-colour symbol + strong name. Keep every idea as a numbered variation.
2. **Hero:** needs a real photo from the college and a reference from Methun.
3. Later: Courses, About and Admissions pages, phone menu, real reviews, Tamil.
- **Needed from the college:** opening hours, 6 to 9 photos with permission, approval letters, legal text check.
- **Open questions:** remove the unused SmoothUI helper files? Same underline effect on the nav links?

## Logo work, 28 Dec 2026
- Shortlist: `/logos` (delete before launch), drawings in `src/components/logos/marks.ts`. Mother Teresa 1 to 8; symbols 10, 11, 12. Numbers are fixed. Never overwrite one; new ideas start at 13.
- **Work only from these.** Rejected drafts and the logo research are on the GitHub branch `archive/logo-drafts`. Methun does not want AI to use them: do not open or copy from that branch unless he asks.
- **Methun wants:** simple, medical or nursing feel, our own style. A calm, neutral or gently smiling face, never a smirk.
- Before using her face: ask the Missionaries of Charity. Logos 1 to 8 closely follow a CC BY 4.0 photo (source in `marks.ts`), so they need a credit.
- **Footer 4 is in use on the homepage:** layout and 500 weight after the CareMetric footer Methun sent (pinui.xyz), in our own CSS. 14px text at every size (his choice), no curved top. The one place that uses weight 500.
- **Spacing is mathematical (Methun wants this):** Fibonacci x 8 = 8, 16, 24, 40, 64, 104, 168, `--s1` to `--s7` in `brand/tokens.css`. The footer follows it fully. Older sections still have a few other values (72, 112, 12, 20).
- Footer 3 shows only Logo 1, no name beside it, at Methun's request. The nav shows Logo 1 in blue beside the name.
- `ReviewsSection.astro` (after the life gallery): five portraits around a quote card, after a reference Methun sent (saved.design, Oğuz B). Everything in it is a placeholder. **Needs five real reviews with photos and permission before launch**; if they do not come, take the section off the page.

## Hospital logos (28 Dec 2026, evening)
`HospitalsSection.astro`, right under the hero. Methun gave the list: 13 hospitals, real colours. He named Apollo, SIMS, Kauvery, Sai (Raja Nagar) and Sri Sanjeevi (Kallakurichi) himself and said the rest are fine. Removed: Aravind, KMCH, MIOT, Yashoda.

## Full website, first version (28 Dec 2026)
Methun asked for the whole site in one go, with our own research instead of waiting for his reference per section.
- **Pages:** `/`, `/courses` (all five, `#slug` links), `/about`, `/admissions`. Shell: `src/layouts/Page.astro`. All `noindex` until launch.
- **Main idea: the hospital cut open.** Five drawn rooms, one per course (`src/lib/rooms.ts`, `Room.astro`), in the footer people's style. Plain SVG made at build time. Home shows the building; `/courses` keeps each room beside its text. Keep them true to the work: scrubs, not doctor's coats; the X-ray operator behind a screen.
- **Look:** full-width flat colour bands that touch, ruled lists, big type. No icon cards, no counters, no capsule labels. Why: `design/SITE-SURVEY.md`.
- **Words:** all in `src/copy/*.ts`. `[NEEDED: ...]` in the copy shows highlighted on the page (`T.astro`). Fill it in there.
- **Course facts:** `content/COURSE-RESEARCH.md`, with sources. General knowledge, not this college's syllabus.
- **Phone menu:** native popover in `Nav.astro`. "Your own question" at the end of the FAQ opens WhatsApp with what she typed; idea from Gustavo's "Ask the FAQ" on Marked/Bencho.
- **Before launch:** fill every `[NEEDED]`, remove placeholder reviews and grey photos, delete `/logos` `/footers` `/motion`, remove `noindex`.

## Legal pages, 28 Dec 2026
- `/terms` and `/privacy` rewritten from Methun's answers: fees, refunds, admission, certificates and free items are handled only by the college office. No fee or refund rule on these pages, on purpose. Approved by the college on 28 Dec; draft note removed. Home, Courses and Admissions now say the same: ask the college office.
- **Approval wording:** VCVRT's site lists TN/CC/24883 (Kallakurichi) and calls VCVRT private and non-governmental. Do not add "approved by the Government of India".
- **Analytics (not installed yet):** the privacy policy says PostHog runs with `cookieless_mode: "always"`, so no cookie banner (Methun agreed, 28 Dec). If he later wants full tracking, use `on_reject` plus `vanilla-cookieconsent` (MIT) and change the policy first.
- The terms carry the CC BY credit for the logo photo. Remove it if the final logo is not one of 1 to 8.

**Methun's reaction, 28 Dec evening:** locked for now, but it still feels like a kids' website, not a college or university, and partly like AI slop. He dislikes some sections and doubts "Five courses. Pick one." is needed (keep it for now). Redesign slowly, section by section. Do not call this design approved.

## Homepage layouts, 28 Dec 2026 (latest, start here)
- Methun found version 1 childish, with irregular font sizes. Now: one type scale (`brand/BRAND.md`) and homepage layouts 1, 2, 3 in `src/homes/`, viewed at `/home/1`, `/home/2`, `/home/3` with the tab bar (localhost only). A new `Home4.astro` appears in the tabs by itself. Never overwrite a layout.
- **He chose Homepage 3 to work on.** All headings and titles there are regular, not bold. `/` still shows Homepage 2.
- "Five courses. Pick one." moved to `/drafts`, to look at later.
- Courses are a photo grid (`CoursesGrid.astro`) after his "Ways to Study" reference. Photos are samples: `public/sample/SOURCES.md`.
- Courses, About and Admissions still have the old drawings and colour bands. Bring them in line with Homepage 3 once he is happy with it.
- Before launch delete `/home`, `/drafts`, `/logos`, `/footers`, `/motion`.

## Homepage 4, 28 Dec 2026 (newest, work on this one)
- Methun said Homepage 3 still looks like a kids' site. `Home4.astro`: real people, navy `#0B1F5A`, bright blue mainly for buttons, no cartoons (the footer hides the walkers and the big name on this layout only).
- Courses are tall cards with a cut-out person (`CourseCards.astro`), after the Programs row on manipal.edu, which he loves. Our own colours and photos, never theirs.
- All people are samples: `public/sample/SOURCES.md`. He allowed free photos from anywhere, India first.

## STOPPED HERE, 28 Dec 2026 night. START HERE next session. Replaces every "start here" and "work on this one" above
Methun: we are "moving here and there" and "going nowhere". He wants to **replan everything and start fresh**, and will bring references and say how to proceed.
- **Do not build, restyle or suggest a Homepage 5 first.** Wait for his references, then discuss.
- **Agree the basics before any page:** font sizes and weights, colours, spacing, photo style. He sees the type as undecided: it changed several times in one day (bold, then regular on Homepage 3 and 4 only). Show type on one page, get his yes, then use it everywhere.
- Then the list of sections, then one section at a time, each approved before the next.
- Homepages 1 to 4 are trials, none is approved. What he said he loves: the course cards on manipal.edu. What he rejected: cartoon look, bold headings, irregular font sizes.
- Nothing since Version 0.1 is committed. He has not answered the commit question.

## Scroll line trial, 29 Dec 2026
Methun asked to try Skiper UI skiper19 (a line that draws as you scroll). Trial only, not on any homepage: `/line/1` = their looping shape (needs a visible Skiper UI credit if published), `/line/2` = our own calm line around the text (no credit needed). **Methun likes Line 1 ("looks great"). Keep it as a planning idea only:** do not put it on any page until the replan says where it goes. Keep both versions. To settle then: which section, keeping text readable where the line runs behind it on phones, and the Skiper UI credit. Delete the `/line` trial page before launch.

## Logo review link for the college, 29 Dec 2026
- https://annai-theresa-logos.vercel.app shows only the logo page (`src/pages/logos-phone.astro`), so Methun's uncle can choose. Public link, `noindex`. Vercel project `annai-theresa-logos`, separate from the website, which is NOT deployed.
- To update: run `npx astro build --outDir /tmp/atcc_build`, copy `logos-phone/index.html` and the `_astro` CSS and fonts it uses into an empty folder, then `vercel deploy --prod` there, linked to that project. Never deploy the whole build: it holds sample photos and hospital logos.
- **Methun: 99% of visits are on phones. Design phone first and show him the phone view first.** Delete the page and the Vercel project after the logo is chosen.

## LOGO CHOSEN: Logo 4 (29 Dec 2026)
- The college picked **Logo 4** (Mother Teresa, small smile, open eyes, in a shield). It replaces Logo 1 in the nav, Footer 3, Footer 4 and About. This replaces every older note that says Logo 1.
- Keep the other logos in `marks.ts`. Keep the CC BY 4.0 photo credit on the Terms page.
- **Still to do:** ask the Missionaries of Charity before launch; make the browser tab icon; (the old `annai-theresa-logos` Vercel project is now the live website, renamed `annai-theresa`: do NOT delete it).

## Replan under way, 29 Dec 2026 (newest, START HERE)
- **Order Methun chose:** nav bar first, then the homepage one section at a time. Phone view first.
- **Permission confirmed by Methun (29 Dec):** hospital logos and student reviews can both be used. The real review words, names and photos are still needed.
- **FAQ:** two or three questions at most, then send people to WhatsApp. WhatsApp is the main goal of the whole site.
- **Proposed, not approved yet:** homepage order = opening, hospital logos, courses, who can join, training and teachers, what is free, reviews, 3 questions, visit or message us. Four text styles instead of six.
- **Desktop first (Methun, 29 Dec),** phone view after. This replaces "phone view first" above.
- **Nav bar must feel seamless with the homepage.** Built for him to choose, at `/nav/1`, `/nav/2`, `/nav/3` (delete before launch): 1 = old bar, 2 = on top of the photo, 3 = same white as the page, no line. Both turn into a solid bar on scroll. Code: `Nav2.astro`. The opening on those pages is a stand-in, not a design. Not used on the real pages yet.
- **"Kallakurichi" for Google:** in the page title, opening, contact section and footer, in natural sentences. Not in the nav bar.
- **How we work now (Methun, 29 Dec):** he sends screenshots of Framer template sections; we rebuild the layout in our own code, text styles, colours and words. Do not copy the template's code, photos or icons.
- **Footer 5** = Footer 4 plus a live Google map (free embed, no key), at `/footers#f5`. Awaiting his yes; Footer 4 is still in use. Keep the map 280px high: at 320px Google swaps the small "Open in Maps" button for a big card. If Footer 5 is chosen, the privacy page must say that Google loads a map on our pages (the text now only mentions links); the college approved that page, so show them the change.
- **Footer 6** (`/footers#f6`): after https://eduvera.framer.website/about, which Methun loves. White, big blue name, no walking people. `TheresaLine.astro`: Annai Theresa drawn by one thick running line (draws, rests, runs out, repeats; still for people who turn motion off). No live map in it, only "Get directions". Awaiting his choice between 5 and 6. Asking the Missionaries of Charity covers this drawing too.
- **Font changed to Archivo on every page (29 Dec), nothing heavier than 500.** `brand/tokens.css` also stops the browser's own bold.
- **Uncle's answers:** `content/FROM-UNCLE.md`. Not yet put into the page words; several answers are still missing.
- **Hospitals 2** (`/work/2`, old one at `/work/1`): eight local hospitals in two rows, logo in an equal box, name and street in our text. The list came from Google Maps, so **the college must confirm students work at each one before launch**. Awaiting Methun's reaction.

## STOPPED HERE, 29 Dec 2026 night. START HERE on 30 Dec (replaces every older "start here")
- **Hospitals 2: Methun likes it** ("this is what I was expecting"). The college must still confirm the eight names.
- **First task tomorrow, his request:** things are scattered over separate pages. Put everything on ONE homepage page, in order, where each section has its own small tabs (1, 2, 3...) to switch between its variations in place, like the tabs on `/work/2`. Nav 1 to 3, hospitals 1 and 2, footers 1 to 6, heroes, courses, reviews and so on. Keep every variation; never overwrite one.
- **He will also share a Framer template** that he feels fits our use case very well, but he is not sure how it works. Wait for it, explain it, then agree how to use it before rebuilding sections.
- **Waiting for his answer:** Nav 2 or 3 (Claude suggests 3); Footer 5 or 6 (Claude suggests 6, with the map in the visit section above it); does the Theresa drawing repeat or stay once drawn; the open questions for his uncle in `content/FROM-UNCLE.md`.
- **Nothing since Version 0.1 is committed.** He was asked about a backup branch and has not answered.

## One homepage with version tabs, 30 Dec 2026. START HERE
- **http://localhost:5196/ now shows every section in order, with all its versions.** The control at the bottom left has the nav bar tabs, plus tabs for the section in view. "Off" leaves a section out; the list jumps to a section. Choices are kept in the browser.
- **Add a version:** make the numbered component, then add `<div data-v="next" hidden>` in `src/pages/index.astro`. Never overwrite one. Code: `Versions.astro`, `VersionPicker.astro`. Work here from now on, not on the older trial pages (`/nav`, `/work`, `/footers`, `/home`, `/line`, `/drafts`).
- Nav 2 only works on the photo of opening 5, so the control picks them together.
- Openings 5 and 6 are the stand-ins from the nav trial. "How to join" (scroll line) starts off, because the replan has not placed it.
- The blue opener ("Learn to care. Start your career.") is no longer on `/`, because it replayed on every reload. `Intro.astro` is kept; put it back before launch if he still wants it.
- Before launch: keep only the chosen versions and delete the control.
- **Next:** he shares the Framer template.

## Clean-up, 30 Dec 2026 (newest, START HERE)
- **Chosen by Methun: Nav 2 and Hospitals 2.** All other nav bars and the old hospital logos are deleted.
- **Deleted from the homepage at his request:** can I join, teachers, how you learn, life at the college, reviews, questions, come and see us. We will work on each section one at a time. "Can I join", questions and visit still exist on the Courses, About and Admissions pages.
- **The homepage now:** Nav 2, opening (6 versions), Hospitals 2, courses (3), how to join (2, off), footer (6). The control at the bottom left covers the ones still open.
- The old trial pages (`/nav`, `/work`, `/home`, `/line`, `/drafts`, `/footers`) are deleted.
- **Full copy from before the clean-up:** `~/annai-theresa-college-archive/2026-12-30-before-cleanup`. Use it if he wants something back.
- Nav 2 has white words over the photo of opening 5, and dark words over the others. **Nav 2 has no phone menu yet;** the old one is in the archive (`Nav.astro`). "Contact" jumps to the footer.
- **Tabs (changed 30 Dec):** Methun does not want one control with a dropdown. Each section now has its own tabs in its top left corner (`Versions.astro`; `VersionPicker.astro` is gone). A new version also needs `count` raised by one.
- **How we work:** he sends inspiration for one section; we build it as the next number in that section; he chooses; then the next section.

## NEW WEBSITE, 30 Dec 2026. START HERE. Replaces every design note above
- Methun: discard everything we have, keep it as a draft, make the website entirely new.
- **New site:** folder `site/`, `cd site && npm run dev`, http://localhost:5197/. It is an empty page. Only the font came along (Archivo, never above 500).
- **Draft:** the old site, still in `src/`, http://localhost:5196/. Do not work on it, and do not copy its designs into the new site unless he asks.
- **Still true:** the facts in `content/` (with `FROM-UNCLE.md` newest), Logo 4 chosen by the college, WhatsApp as the main goal, desktop first, few questions, no cartoons, never invent facts.
- **How we work:** he sends inspiration for one section, we build that section, he approves, then the next. Each section with several versions gets its own small tabs on it, never a dropdown.
- **In the new site so far:** the nav bar (`site/src/components/Nav.astro`, Nav 2 from the draft) with Logo 4 (`Logo.astro`). Dark words on white for now; use tone "photo" if the opening becomes a photo. Links go nowhere until the sections exist. No phone menu yet.
- **Nav, 30 Dec:** short name "Annai Theresa College" on one line (Methun: two lines felt odd). The full name, Annai Theresa Community College, Kallakurichi, stays in the page title, footer and legal text, because a college in Madurai is called Annai Theresa College. A phone icon button sits beside WhatsApp, after his Gozy reference.
- **Order now:** nav, empty hero space (nav and hero together fill the screen), hospital logos (`Hospitals.astro`, from the draft). The college must still confirm the eight hospitals. Hero comes later.
- **Writing (Methun, 30 Dec): keep it short.** One heading that says it all; add a second line only if it says something new. No street names under the hospitals. The heading there is now "Our students work in Kallakurichi".
- **Hospital logos rotate (30 Dec),** like methun.com: two sets of eight. Elite Scans, Durugam Road, is confirmed by Methun; every other name still needs the college to confirm it. Mahalakshmi may be in Ulundurpet, not Kallakurichi town: check.
- **Hospitals confirmed (30 Dec):** Methun says students work at all 16 shown. The Apollo, SIMS and Kauvery line is removed.
- **Methun wants me to lead** like a senior designer: decide layout, words and motion myself, show one finished section at a time, no small questions.
- **REJECTED by Methun (30 Dec): the blue line idea and line drawings.** "It's a college website, not a kids' site. Village girls and parents need to gain confidence." Do not bring back drawings anywhere. Kept in `design/set-aside/blue-line/`.
- **Direction now:** real photos of hospital work, clear facts, normal sections. Reference: https://gozy.framer.website/ (its course cards; Archivo too).
- **Courses, second try, awaiting his reaction:** `Courses.astro`, five photo cards (3 + 2) on light grey. Sample photos, listed in `content/PHOTOS.md`.
- **Courses:** Methun does not like the ARRANGEMENT of the cards (30 Dec); he will come back to it later. Do not copy that 3 + 2 layout into other sections.
- **Teachers (30 Dec), second version, awaiting his reaction:** `Teachers.astro`, four portrait cards in 2 x 2 (Methun's choice; heading on the left) after the "Seniora" team section he sent (the plain blue list was replaced). Photos are SAMPLES with a visible label; must be replaced before launch.
- **Homepage list given to Methun:** nav, hero, hospitals, courses, teachers, how you learn, free for every student, student reviews, how to join, three questions, visit us, footer. Next: how you learn. Fees: no facts yet.
- **Highlights added (30 Dec), awaiting his reaction:** `Highlights.astro`, six big facts on solid blue, after his Gozy screenshot. Only provable numbers; sources are noted in the file. It sits after Teachers. How you learn (classroom, lab, hospital; three photos) comes next, plan agreed.
- **Free items added (30 Dec), awaiting his reaction:** `Free.astro`, six cards (2 x 3) after his second Gozy screenshot: uniform, books, computer training, spoken English, ID card (college flyer), and a blue fee card with WhatsApp. How you learn will go between Highlights and Free. Stipend left out until we know if 3000 is per month or in total, and who gets it.
- **GOZY SYSTEM (30 Dec), Methun's order: "copy the layout, text font size, spacing entirely" from gozy.framer.website.** All sizes measured from it live in `src/styles/base.css`; every new section must use those classes (`sec`, `head`, `tag`, `mid`, `btn`, `on-blue`) and no other sizes. Our own words, colours (white, blue) and photos stay. The design before this: `design/set-aside/site-before-gozy-2026-12-30/`.
- Changed with it: nav is Gozy's rounded bar and now has a phone menu; courses are 3 equal cards per row, the sixth is "Not sure which course?"; each course also has "Call us".
- **Highlights, second try (30 Dec):** Methun found the centred version odd and badly aligned. Now left-aligned on the same three columns as the course cards, one-line labels, numbers only. Hospital logos no longer pause under the mouse (they looked frozen).
- **Why section, third try (30 Dec), awaiting his reaction:** `Why.astro` replaces Highlights (he found the blue number panel hard and ugly twice; kept in `design/set-aside/highlights-blue/`). One large photo with "Study and work close to home", plus three light cards. Lesson: few facts, real people, light background; no big solid colour panels full of numbers.
- **Why section liked by Methun (30 Dec).** Lab technician card is now first, with a "Most popular" tag.
- **How you learn built, awaiting his reaction:** `Learn.astro`, three photos plus a timings bar (days, hours, June batch, WhatsApp). Sits between Why and Free.
- **How you learn REMOVED for now (Methun, 30 Dec).** Kept with its photos in `design/set-aside/learn/`. Class days, hours and the June batch are now nowhere on the page: put them in How to join.
- **Free section rebuilt as a bill (30 Dec), awaiting his reaction:** five items, total ₹3,299 crossed out, ₹0 (his idea and his number; the total is for the five items only, never the course fee). Below it: ₹3,000 a month for eligible students, 3 months, Naan Mudhalvan, and the fee question. The six-card version is in `design/set-aside/free-six-cards/`. To confirm with the college: how ₹3,299 adds up, who is eligible, 3 months.
- **Lab technician tag is a sticker (30 Dec):** Methun said the blue pill looked like a button. Now a yellow, tilted seal over the card's top edge. Yellow is only for this.
- **Free bill version REJECTED (30 Dec): "placement doesn't make sense, looks yucks"** (giant numbers far apart, empty middle on his wide screen). Kept in `design/set-aside/free-bill/`. Now the old centred cards are back: the blue sixth card shows ₹3,299 crossed out and ₹0 side by side, and a wide card below has the ₹3,000 a month. Awaiting his reaction. Lesson: keep related things close; always check at 2560 wide.
- **Yellow scalloped sticker REJECTED (30 Dec): "feels like a kids' website".** Kept in `design/set-aside/sticker-yellow/`. Now a dark blue certificate-style seal, same place. No yellow, no bubbly shapes. Awaiting his reaction.
- **Dark blue seal REJECTED too (30 Dec): "AI slop".** Kept in `design/set-aside/seal-blue/`. Methun's idea: a stethoscope. Now a real photo of one, tube in our blue, hangs over the card's top edge with "Most popular" on its round end and swings once. Files in `design/stethoscope/`. Awaiting his reaction. Lesson: use real medical objects, not badge shapes.
- **"Most popular" tag REMOVED for now (Methun, 30 Dec: "we will work on that later").** Lab technician stays first. The stethoscope version, with its image and source, is in `design/set-aside/stethoscope/`.
- **Numbers section (Gozy "What Makes Gozy Different") goes on the ABOUT page, not the homepage (Methun, 30 Dec).** Needs real numbers from the college: girls finished since 2021, how many work now, how many in Kallakurichi hospitals.
- **How to join: Methun doubts we need it (30 Dec).** My advice: drop it, and put days, hours, June batch and papers into one "Visit us with your parents" section with the map. Waiting for his answer.
- **Who we are built (30 Dec), awaiting his reaction:** `Who.astro`, after Gozy's statement section he sent, between hospital logos and Courses. One statement, two buttons, then days, hours and June batch (they had left with How you learn). Light background, not black.

## Four pages, 30 Dec 2026 night. START HERE
- **Pages:** `/`, `/about`, `/doctors`, `/correspondent`. All use `site/src/layouts/Page.astro` (head, Google data, nav, visit section, footer, movement). The site before this: `design/set-aside/home-before-about-2026-12-30/`.
- **Every page ends with `Ending.astro`:** "Come and see the college with your parents" (replaces How to join), live Google map, then the footer. One blue line draws on scroll and becomes the drawing of Annai Theresa (`Theresa.astro`, from the draft's Footer 6). Methun asked for this himself. The line must never cross text: test with ten widths.
- **Teachers:** E. Periyanayakam removed (uncle). Four small cards like the course cards (`People.astro`); the fourth is Visiting doctors, linking to `/doctors`. Methun: the old ones were too big and names did not line up with photos.
- **About:** three stages (`Learn.astro`), dot pictures that change on scroll (`Story.astro`, the draft's Course 3), numbers (`Numbers.astro`), quote from K. Mutharasi.
- **Correspondent note:** words drafted by Claude from what she told Methun. She must approve them. Signature (1 Jan 2027) = her REAL one, traced from her photo and written stroke by stroke (`Signature.astro`, `lib/signature.json`: ink + pen strokes). Edges smoothed and 2.6 s at Methun's request; exact rougher trace in `design/set-aside/signature-exact-trace/`. Old font version: `design/set-aside/signature-font/` (main copy). ASK: it reads "R." but the site says "K. Mutharasi"; and get her OK before a real signature goes public.
- **Movement:** items rise once on scroll, numbers count up, the Who sentence darkens word by word, pages fade into each other. All off for reduced motion.
- **Before launch:** real doctors (name, hospital, photo, permission), real photos everywhere, privacy line for the Google map, Missionaries of Charity permission covers the drawing too, medical camps confirmed.
- **Awaiting his reaction to all of this.** Still to do: hero, three questions, student reviews.
- **Teachers back to 2 x 2 (Methun, 30 Dec night: "I loved the old variation, the scroll was so good").** Heading stays still while photos scroll. Names, roles and buttons now start on the photo's left edge. The four-card row is in `design/set-aside/teachers-four-cards/`; do not bring it back on the homepage.
- **The line now starts as a stethoscope** and its tube curls down into Annai Theresa (his idea; loose thick feel of the draft's How to join 1, our own drawing, so no Skiper UI credit needed). Plain line kept in `design/set-aside/ending-plain-line/`. Awaiting his reaction.
- **Kalaimani's note (1 Jan 2027):** its own page `/principal` (Methun: separate address, not on her page; shared styles in `styles/note.css`), real photo and real signature (`lib/signature-kalaimani.json`). Words drafted by Claude at Methun's request from known facts only; he must approve them (especially "I do not look only at her marks" and his "three things"). "Read his note" on his teacher card.
- **PUBLISHED for review, 30 Dec night, Version 0.2:** https://annai-theresa.vercel.app (Methun: "same domain"; it replaced the logo page the uncle used). Still `noindex`. To update: in `site/` run `npx astro build --outDir /tmp/atcc_live`, link that folder to the Vercel project `annai-theresa` and run `vercel deploy --prod` there. Pushing to GitHub does not deploy by itself. Address changed the same night: Vercel project renamed `annai-theresa`; the old annai-theresa-logos.vercel.app forwards to it.
- **START HERE on 31 Dec:** the hero (homepage has a simple stand-in opening), then patch-ups from the review. Also waiting: Kalaimani's words, real photos, doctors' details, Mutharasi's approval of her note.

## New reference and lab drawing, 1 Jan 2027. START HERE
- **Reference Methun found:** https://verity-clinical.framer.website/ (he loves the six department cards). We recreate the idea in our own way: our own drawings, white and blue, Archivo. Real photos stay for teachers and the hero (Claude's advice, not yet decided by Methun).
- **Courses: all five cards now have our own moving drawings** (Methun loved the first one): centrifuge, ward bed, operating table, wheelchair, X-ray. `Machine.astro`, `lib/machines.ts` (drawings), `lib/solid.ts` (3D kit), `styles/drawing.css`. They always play, but only while on screen; still for reduced motion. This technical kind of drawing is Methun's own request; the older "no drawings" rule is about the blue line and cartoons. Photo version and its photos: `design/set-aside/courses-photos/`.
- **Ending: the stethoscope is REJECTED ("nah", no proper flow).** Now a drip stand (`lib/stand.ts`), his idea: liquid runs down one thin tube as you scroll, the bag empties, and it becomes Annai Theresa. No curls. **It is blood red and the footer is full black (Methun, 1 Jan);** inside the black the line turns white, so Annai Theresa is never drawn in blood (Claude's advice). Awaiting his reaction. Old one: `design/set-aside/ending-stethoscope/`. The line must never cross text: clear at eleven widths.
- **Course facts:** tiny icons looked odd to him. Now "Course length" and "You work in" with a large icon in a white tile; the second icon differs per course. He asked for the icons to stay.
- **Tamil version** in a separate copy: `~/annai-theresa-college-tamil`, local branch `design/tamil`, http://localhost:5198/ta/. Uncommitted, not merged, but it already has today's drawings, drip stand, black footer and facts: make every later change in both. Font = Noto Sans Tamil, letters very tight (headings -.075em, text -.035em). **A narrow font (Anek Tamil) was REJECTED: he had asked only for less letter spacing.** Spacing options at /fonts (temporary page). The family must check the Tamil words.
- **"Your two years here" (`Years.astro`), a TRIAL after the Dentora section he liked:** after Courses on the homepage; four photos and sentences change as you scroll, a ring fills. Awaiting his reaction. To remove: delete the `<Years />` line in `index.astro`. Needs four real photos.
- **Link underline is back** in the nav and footer: draws in from the left, leaves to the right (from the draft's Footer 3). In `base.css`.
- **Tamil font still open:** he likes Noto Sans Tamil "very tight" (-.075em, in use) but says something is weird. Government sites (Kallakurichi, Chennai, CM helpline) load no Tamil font, so devices show their own; Tamil Virtual Academy uses TAU Marutham (licence not checked). Claude's suggestion: Meera Inimai. Compare at :5198/fonts.
- **1 Jan 2027, 7 pm:** note pages have no tag above the title, tighter spacing, name under the title. Course facts: icons without white tiles. Her drawing in the footer now starts when its top comes into view. Doctors page: only Dr. Kumaresan for now; student CAMP PHOTOS go on that same page when Methun sends them. "Who we are" removed from the homepage (`design/set-aside/who-we-are/`). Nav says "Next batch in May". NEXT: hero, with a real photo.
- **One opening for every page** (`.top` in base.css): no tag, title 36/56px (Tamil 28/44), one grey line, same spaces. Nishanthini's real photo in. Only the "Visiting doctors" card still has a sample photo.
- **Camp photos in** (`Camps.astro`, Doctors page). 22 real college photos are in ~/Downloads/clg: use them next for the hero and to replace the sample photos (Years, Why, Learn).

### Real photos everywhere (1 Jan 2027, evening)
- Doctors page, `Camps.astro`: "Life at our college", all 22 pictures from Methun's `Downloads/clg` (one near-duplicate left out), sharpened, cropped, NO captions (Methun).
- "Your two years here" (`Years.astro`), "Study and work close to home" (`Why.astro`) and two of three photos in `Learn.astro` now show our own students. Still samples: `learn/lab`, the Visiting doctors card.
- Step 2 of the two years says "real equipment", not "lab equipment": there is no lab photo yet.
- Step 3's photo was taken at PIMS, Puducherry (sign visible), while the text says Kallakurichi: the college has no local one (1 Jan), so the sentence is now "Train in real hospitals."
- Faces in group photos are kept close to the originals on purpose: the sharpening tool distorts small faces.
- All students gave permission to be shown (Methun, 1 Jan 2027). Doctors page gallery APPROVED, no more changes.
- HERO built (`Hero.astro`): the group photo nearly full screen, words along the bottom. Awaiting Methun's reaction. The old text-only opening is in `design/set-aside/home-opening-text-only/` (main copy). Step 4 of the two years now shows the walk through the town.
- Hospital logos: names removed, big boxes 4 x 2 kept (one slim row of 8 was tried and rejected by Methun). Homepage doctor card: Dr. Kumaresan instead of the sample stranger, his permission still needed. Old versions in `design/set-aside/hospitals-with-names/` (main copy).
- HEADINGS SMALLER (Methun, 1 Jan 2027): sections 40 / 28 phone, cards 24 / 20, hero and page titles unchanged. Tamil 32 / 23 and 20 / 18. Courses heading is now "Choose your course". Old sizes in `design/set-aside/big-headings/` (main copy). Awaiting reaction.
- PHONE VERSION (1 Jan 2027, night): same pages, designed for phones. `#quick` bar in `Nav.astro` (call + WhatsApp at the bottom, hidden over the hero, two years, visit and footer); short course cards; gaps 96; facts 2 across; 44px footer links. Desktop untouched. Before: `design/set-aside/phone-before/` (main copy). Awaiting reaction. Open question to Methun: rename "Doctors" in the nav to "College life" and put the photos first.
- NAV (Methun, 1 Jan 2027, night): Courses, Teachers, College life, About, Contact. `/teachers` = new page, Kalaimani and Mutharasi in two tabs (`#principal`, `#correspondent`); the old `/principal` and `/correspondent` only redirect there (old pages in `design/set-aside/notes-own-pages/`, main copy). "College life" opens `/doctors`, whose title still says doctors: photos-first version offered, not decided.
- **PUBLISHED 1 Jan 2027, 8 pm** (Methun asked): English site to https://annai-theresa.vercel.app, still `noindex`, code not committed. Tamil is NOT published. Previous version for a rollback: annai-theresa-logos-3ggaynadm-methun05s-projects.vercel.app.
- Phone course cards: the small drawing beside the title was REJECTED by Methun (1 Jan 2027). Big drawing under the buttons is back; do not shrink the drawings.
- **ENGLISH ONLY for now** (Methun, 1 Jan 2027, 8 pm): share and publish only the English site. Tamil stays on the local branch `design/tamil`, uncommitted, not pushed. Sharing first with the uncle and aunt for checking.
- **LAUNCH CEREMONY** (Methun, 1 Jan 2027): `/launch`, localhost only. Blue screen + red ribbon + "Launch website" button, ribbon falls, "Launched!", confetti, halves open onto the homepage (`<slot />` in `index.astro`). Nothing links to it. Awaiting reaction, not published.
- Launch ribbon: flat gradient bar REJECTED as not realistic; now satin cloth in WebGL (`lib/ribbon.ts`, hangs, is cut, falls). Flat version in `design/set-aside/launch-flat-ribbon/`.
- `/launch` PUBLISHED 1 Jan 2027, 8:25 pm (Methun asked), with the satin ribbon. Code not committed yet.
- **LAUNCHED by the family.** `/launch` removed from the live site on 2 Jan 2027 (Methun asked); files kept in `design/set-aside/launch-ceremony/`.
- Gallery on phones (2 Jan 2027): the small mosaic was REJECTED as cramped and the swipe rows were REJECTED too ("no swipe"). Now two columns with 1x1, 2x1 and 2x2 photos (`phone` list in `Camps.astro`: order, size, what stays in view). Desktop mosaic unchanged. Old versions in `design/set-aside/gallery-phone-mosaic/` and `gallery-phone-swipe/`.
  Methun liked the grid; PUBLISHED to annai-theresa.vercel.app 2 Jan 2027.
- Footer icons (2 Jan 2027): trial on localhost, one line icon per row (`lib/icons.ts`; course icons shared with the course cards). Awaiting reaction, not published. Version without icons in `design/set-aside/footer-no-icons/`.
- 2 Jan 2027, afternoon (localhost, awaiting reaction, not published or committed): next batch is JUNE everywhere (also in the principal's note); blue bar above the menu on every page, "Next batch starts in June / Join now", opens WhatsApp (after Scaler's bar and Masai's date chip); batch text removed from the menu. "Study and work close to home" has four photos taking turns, 5 seconds each. K. Nishanthini is BSc, MSc. Footer icons redrawn so each fits its word. Before: `design/set-aside/before-june-bar/`.
- SHORTER WORDS (2 Jan 2027, localhost, awaiting reaction): Methun does not want the site "texty". Never longer than one short line under a heading; no line at all when the heading or icon already says it. Both notes untouched. Longer version: `design/set-aside/longer-words/`. Still open: College life title, certificate, fee, Patient care compared with General duty, 12th Science rule.
- VISITOR TEST (2 Jan 2027; two AI readers, seven roles each, one saw only the longer words, one only the shorter; not real people): a tie (clear 25/24, trust 25/25, contact 22/22 of 35), so the SHORTER words stay. Fixed after it: class hours under "Choose your course", "These five items" above Rs 0, "Eligible students get Rs 3,000 a month" (Methun wants "eligible" kept), "Guest lectures" (doctors do not "teach here"), About's stranger in the lab replaced by our blood pressure photo. College life now opens with the photos, doctors below (`#doctors`); before: `design/set-aside/college-life-doctors-first/`.
- Both readers still missed, WAITING FOR THE COLLEGE: certificate and who gives it, course fee, whether "our students work in" means finished students, pay, who recognises the college, hostel/bus, Patient care compared with General duty. Localhost only.
- 2 Jan 2027: the FREE section keeps its older, longer words (Methun). Fee never on the site. Everything else from today approved, published and pushed as Version 0.4. Still missing: the certificate and who gives it.
