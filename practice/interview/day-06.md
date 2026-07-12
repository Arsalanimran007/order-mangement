# Day 6 — HTML, CSS & Accessibility (10 Questions)

---

## Questions

1. Semantic HTML kya hai? 5 semantic tags batao.

2. `<div>` vs `<button>` click handler ke liye — kyun button better?

3. `alt` attribute images pe kyun zaroori?

4. ARIA kya hai? Kab use karo, kab nahi?

5. Flexbox — `justify-content` vs `align-items`?

6. CSS Grid vs Flexbox — kab kaun?

7. CSS specificity order kya hai? (high to low briefly)

8. Mobile-first responsive approach kya hai?

9. `box-sizing: border-box` kyun common reset hai?

10. WCAG contrast ratio — kyun matter karta hai?

---

## Answers

1. **Semantic** — meaning wale tags: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`, `<button>`. SEO + screen readers ke liye.

2. **`<button>`** — keyboard accessible (Enter/Space), focusable, role built-in. `<div onClick>` — accessibility manually karni padti hai.

3. **`alt`** — screen readers + image fail pe text; SEO. Decorative images: `alt=""`.

4. **ARIA** — accessibility attributes jab native HTML kaafi na ho. **Pehle semantic HTML**, ARIA last resort — "no ARIA better than bad ARIA".

5. **Flex (row default):** `justify-content` — main axis. `align-items` — cross axis.

6. **Flex** — 1D layout (row OR column). **Grid** — 2D (rows + columns). Dashboard/grid layouts → Grid; nav bars → Flex.

7. **Specificity:** inline > ID > class/attribute/pseudo-class > element. `!important` sab beat (avoid overuse).

8. **Mobile-first** — base styles mobile, `min-width` media queries se bade screens — progressive enhancement.

9. **`border-box`** — width/height mein padding + border include — layout calculate karna easy.

10. **Contrast** — text readable for low vision; WCAG AA often 4.5:1 normal text.
