# Tech stack, v1 (proposed 27 Dec 2026, waiting for Methun)
Nothing is installed yet. Methun has more references to add.

## What decides it
About 98% of visitors are on phones, many probably on slow data. Four pages, few updates, no login. So: send very little code, and spend the effort on photos, type and words.

## The stack
| Job | Choice | Why |
|---|---|---|
| Framework | Astro 7 | Builds plain HTML pages. JavaScript loads only where we add it |
| Styling | Plain CSS with `brand/tokens.css` | Our own rules, no ready-made look. No Tailwind or shadcn theme |
| Font | Inter, hosted with the site (`@fontsource-variable/inter`) | No call to Google |
| Photos | Astro's built-in image tool | Small, right-sized files for each phone |
| Content | Text and data files in the repo | No CMS. Fees or reviews change in one place |
| Motion | CSS first. Motion library only if one idea truly needs it | Smooth on cheap phones |
| Contact | WhatsApp and phone links | No form, no database |
| Google | Sitemap, page titles, college details as structured data | Helps local search |
| Hosting | GitHub to Vercel | Preview for every change |
| Testing | Desktop Chrome at phone sizes, Lighthouse | Speed, reading, contrast |

**Not using:** Next.js, React by default, Tailwind, component kits, a CMS, a database, smooth-scroll libraries.

## From Methun's reference list
Source: Obsidian, Design/Website reference.md. Sixteen sites opened on 27 Dec.

**Use for ideas**
| Site | For |
|---|---|
| recent.design/websites | Real sites. Has Health and Education filters |
| loadmo.re | Mobile layouts that don't look like templates |
| navbar.gallery | Mobile menu ideas |
| vibrant.design | Single sections: testimonials, FAQ, footer |
| styles.refero.design | How strong brands set type, colour and space |
| marked.dev | Methun's saved references. Check before each design. Nothing for this project yet |

**Borrow one small detail, rebuilt in our own CSS**
| Site | Note |
|---|---|
| fancycomponents.dev | Free, MIT |
| smoothui.dev | Free, MIT |
| componentry.dev | Says open source |
| uselayouts.com | Says free; check the licence before using code |
| rareui.com | Check the licence before using code |

These are React components. We take the idea, not the package.

**Skip here:** crypto sites, dashboards, 3D templates, AI website makers, iOS app galleries. kitbitz.art has free CC0 drawings, but real photos suit us better.

**Checks, already installed:** Taste Skill (new page design), Impeccable (finds AI-looking design), Emil's motion skills (only if we animate).

## Rules against AI slop
1. Real photos of real students, rooms and teachers. No stock or AI people
2. No three-card icon rows, gradients, glow, glass, or badges above headings
3. Not everything in a rounded box. Use space, type and photos
4. No section fades up on scroll. At most one memorable moment on the site
5. Every line must be true only of this college. If another college could say it, rewrite it
6. Two or three references chosen by Methun before each page is designed
7. Every page reviewed at 360 px before desktop
