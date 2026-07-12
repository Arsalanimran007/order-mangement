# Day 9 — Next.js & Server Components (10 Questions)

---

## Questions

1. Next.js kya add karta hai React ke upar?

2. App Router vs Pages Router — briefly?

3. Server Component vs Client Component — 3 differences?

4. `"use client"` kab lagana zaroori?

5. Server Component mein `useState` kyun nahi?

6. Server Actions kya hain?

7. SSR vs SSG vs ISR — ek line each?

8. `loading.tsx` aur `error.tsx` kya karte hain?

9. `middleware.ts` Next.js mein kya karta hai?

10. `fetch` Next.js Server Component mein caching default behavior (App Router)?

---

## Answers

1. **Next.js** — routing, SSR/SSG, API/routes, optimizations (image, font), full-stack conventions.

2. **App Router** — `app/` folder, layouts, RSC default, Server Actions. **Pages** — `pages/`, `getServerSideProps` era — legacy projects.

3. **Server:** server pe run, no client JS by default, direct DB/secrets. **Client:** browser, hooks, events. Server can import Client; not reverse directly.

4. **`"use client"`** — interactivity: onClick, useState, useEffect, browser APIs, most third-party UI libs.

5. **Server** — render server pe hota hai, no reactive client lifecycle — hooks client-only concept.

6. **Server Actions** — async functions `"use server"` — forms/mutations server pe, no manual API route sometimes.

7. **SSR** — har request pe render. **SSG** — build time static. **ISR** — static + periodic revalidate.

8. **`loading.tsx`** — Suspense fallback route segment. **`error.tsx`** — error boundary UI segment ke liye.

9. **Middleware** — request match pe run (auth redirect, headers, geo) — edge/server before route.

10. **fetch caching** — App Router mein default **cached** (static feel); `cache: 'no-store'` ya `{ next: { revalidate: 60 } }` se control.
