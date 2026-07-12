# Day 10 — Auth, Storage & Performance (10 Questions)

---

## Questions

1. Session-based auth vs JWT — flow farq?

2. JWT kahan store karna safe hai? localStorage kyun risky?

3. httpOnly cookie kya hai?

4. localStorage vs sessionStorage vs cookie — farq?

5. XSS kya hai? Frontend pe kaise prevent?

6. CSRF kya hai? Cookie-based auth se relation?

7. Core Web Vitals — LCP, INP, CLS — briefly?

8. Code splitting React mein kaise hota hai?

9. `React.lazy` + `Suspense` kya karte hain?

10. Debouncing vs Throttling — search input example?

---

## Answers

1. **Session** — server session ID store, client cookie mein ID. **JWT** — self-contained token, server stateless verify signature — payload mein claims.

2. **JWT storage** — **httpOnly secure cookie** best (JS access nahi). **localStorage** — XSS se token chori easy.

3. **httpOnly** — JavaScript `document.cookie` se read nahi — XSS se token steal harder.

4. **localStorage** — persistent, ~5MB, same origin. **sessionStorage** — tab close = gone. **Cookie** — server ko bhejta hai har request, size limit, httpOnly/secure flags.

5. **XSS** — inject malicious script. Prevent: escape output, CSP, sanitize HTML, avoid `dangerouslySetInnerHTML`, httpOnly cookies for auth.

6. **CSRF** — attacker site se user ke cookies ke saath unwanted request. Mitigate: SameSite cookies, CSRF tokens, verify Origin.

7. **LCP** — largest content paint load. **INP** — interaction responsiveness. **CLS** — layout shift visual stability.

8. **Code splitting** — dynamic `import()`, route-based (Next.js automatic), `React.lazy` — bundle chunks kam initial load.

9. **`React.lazy`** — dynamic component import. **`Suspense`** — loading fallback jab chunk load ho raha ho.

10. **Debounce** — user rukne ke baad fire (search API). **Throttle** — max once per X ms (scroll handler).
