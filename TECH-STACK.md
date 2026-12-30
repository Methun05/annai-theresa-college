# Tech stack, v2 (started 27 Dec 2026)
Installed: Astro, Archivo, Torph. Methun is adding references one at a time.

## What decides it
About 98% of visitors are on phones, many probably on slow data. Four pages, few updates, no login. So: send very little code, and spend the effort on photos, type and words.

## The stack
| Job | Choice | Why |
|---|---|---|
| Framework | Astro 7 | Builds plain HTML pages. JavaScript loads only where we add it |
| Styling | Plain CSS with `brand/tokens.css` | Our own rules, no ready-made look. No Tailwind or shadcn theme |
| Font | Archivo, hosted with the site (`@fontsource-variable/archivo`) | No call to Google |
| Photos | Astro's built-in image tool | Small, right-sized files for each phone |
| Content | Text and data files in the repo | No CMS. Fees or reviews change in one place |
| Motion | CSS first, plus Torph for text that changes | Smooth on cheap phones |
| Contact | WhatsApp and phone links | No form, no database |
| Google | Sitemap, page titles, college details as structured data | Helps local search |
| Hosting | GitHub to Vercel | Preview for every change |
| Testing | Desktop Chrome at phone sizes, Lighthouse | Speed, reading, contrast |

**Not using:** Next.js, React by default, Tailwind, component kits, a CMS, a database, smooth-scroll libraries.

## Motion chosen by Methun
| Motion | Use | How | Extra code (compressed) |
|---|---|---|---|
| Short slide right (SmoothUI) | Page headline, once when the page opens | `src/components/SlideIn.astro`, our CSS version with the same distance, timing and easing | Almost none |
| Torph | Text that changes after a tap, such as the WhatsApp button naming the chosen course | `torph` package, plain JavaScript version | About 20 KB |

We did not run `npx smoothui-cli add short-slide-right`. It brings in React and Motion: about 138 KB for one text slide, measured 27 Dec.
Both stop when the phone is set to reduce motion. Try them at `/motion`. Delete that page before launch.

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
| smoothui.dev | Free, MIT. Using its short slide right |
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
4. No section fades up on scroll. Headline slide on page open, Torph only where text changes
5. Every line must be true only of this college. If another college could say it, rewrite it
6. Two or three references chosen by Methun before each page is designed
7. Every page reviewed at 360 px before desktop
