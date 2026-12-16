# Personal profile site: design

## Intent
A minimal one-page profile to link from social accounts. A visitor should see who Coban is, what they work on, and where to find them, in a few seconds.

## Goals
- One page: name, one-line role, short bio, row of links, optional photo.
- The warm, slightly old-fashioned look of the MUCK "Covery" concept: navy text and red-orange accents.
- Fast and simple: static HTML, no JavaScript, good link previews when shared.

## Non-goals
- No blog, RSS, or extra pages (the template's blog is removed). Can be added later.
- No dark mode.

## Anti-goals
- Looking like a generic template or a corporate law-firm site.
- Work that lives only on one machine again (the earlier version was lost unpushed).

## Approaches considered
1. **Astro, cut down to one page** (chosen). The repo already uses Astro; easy to add pages later; builds to static files.
2. Plain single HTML file. Simplest, but throws away the existing setup and makes later pages harder.
3. Keep the Astro blog template. Would leave an empty blog section on a profile site.

## Decisions
- **Palette:** white background (changed from cream on 2026-12-16 at Coban's request); navy `#253650` body text; red-orange `#FF410C` (sampled from the Covery reference) for the name, headlines and buttons (about 3.2:1 on white, so large text only); links in the bio are navy with a red-orange underline for readability; green `#8FA061` for small details only (rule lines, link hover), since it is too light for text.
- **Font:** Rowan (Fontshare; free for commercial and web use), loaded from Fontshare's servers. Its licence allows self-hosting for your own site but forbids sharing the files through a public repository, so the files stay out of this repo. Chosen as a free stand-in for Grenette, the paid font in the reference.
- **Headline spacing,** fitted to the reference: letter-spacing +0.0175em, word-spacing −0.018em, line-height 1.33.
- **Layout:** name in large red-orange Rowan, left-aligned, on white. Built up from there one piece at a time. Links navy with a red-orange underline, green on hover.
- **Hosting:** GitHub Pages via GitHub Actions. The repo is private; Pages needs it public (or a paid plan). Nothing is pushed or published without asking.

## Left to the builder
- Exact sizes and responsive breakpoints; photo treatment if a photo is supplied.
- Open Graph / link-preview tags and a favicon.
- Real content: role, bio, links, photo (to come from Coban).
