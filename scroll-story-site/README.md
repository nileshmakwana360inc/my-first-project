# Scroll Story Site — Banner + Editorial + Feature Sections

The **welcome banner** is followed by two static editorial sections — **Corporate clients** and **Services** — then two full-bleed feature sections: **About Aurelia** and **Explore our work**. The banner uses the long pinned, film-scrubbed chapter. The feature sections use a short pin: the copy stays fixed and fully visible while the background picture scrolls, and the pin lasts exactly one image height instead of the banner's 3.6 viewports. Every colour and font comes from this site's ink / paper / sand palette, serif headings and small letterspaced sans labels.

## Stack

- Vite 8 + React 19 + TypeScript
- GSAP + ScrollTrigger (pinned stage, scrubbed timeline, scroll-scrubbed video)
- Lenis (smooth wheel scrolling, driven by GSAP's ticker)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run typecheck
npm run build
npm run preview
```

## What the banner does

- Shows the welcome line **"Welcome to Aurelia Estates"**, a serif title and a description. There is no side card; a light wash over the film keeps the words legible.
- The stage is pinned over an extended scroll; the film uses the reference walkthrough's follow model — the playhead eases toward the scroll position (`diff * 0.2`, snap when close), so scrolling down moves forward, scrolling up rewinds, and stopping holds still. The copy fades early and a gentle push-in lands on the final frame.
- The copy holds its exact `top: 140` position: scrolling down fades it out, scrolling back up fades it in. A thin progress line runs along the bottom. There is no chapter counter or scroll cue.

## What the feature sections do

- **About Aurelia** and **Explore our work** hold their copy fixed and at full opacity — it never moves and never fades. Only the background photograph scrolls (`yPercent: 12 → -12`), scrubbed to the wheel: scrolling up moves the picture upward, scrolling down moves it downward.
- The pin ends after exactly one image height (`+=stage.offsetHeight`), so there is no extra 3.6-viewport scroll. Copy blocks use a consistent 36px gap; About carries the quote and founder credit with the circular play link in a column beside the title (stacked on narrow screens), while Explore carries the pill action and three equal-sized category boxes in a column beside the title (stacked on narrow screens). The boxes reveal one by one with a `0.4s` stagger as the section arrives, then slide right with a sand wash on hover.

## Header

A responsive header carries the site mark (`public/logo.svg`) and offers **Home / About us / Project / Blog / Contact us**. On small screens it collapses into a hamburger menu. Home scrolls to the banner, About us to the About section, and Project to Explore our work; Blog shows a small "coming soon" notice; Contact us opens an email.

## Content

Banner copy and media live in `src/data/chapters.ts`. Corporate clients and Services copy is in `src/components/EditorialSections.tsx`; About and Explore copy is in `src/components/FeatureSections.tsx`. The two photographs are `public/media/about-space.jpg` and `public/media/work-banner.jpg`.

## Accessibility

- `prefers-reduced-motion: reduce` skips pinning, scrubbing, image movement and smooth scroll: every section becomes plain, readable content with its still image.
- The film is `muted`, `aria-hidden` and `tabIndex={-1}`; the still backdrop carries the descriptive `aria-label`.
