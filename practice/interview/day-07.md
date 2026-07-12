# Day 7 — React Fundamentals (10 Questions)

---

## Questions

1. React kya hai? Library ya framework?

2. Virtual DOM kya hai aur kyun use hota hai?

3. JSX kya hai? Browser JSX samajhta hai?

4. Reconciliation kya hai?

5. `key` prop list mein kyun zaroori? Index as key kab problematic?

6. Props vs State — farq?

7. Controlled vs Uncontrolled component — form context mein?

8. React mein re-render kab hota hai?

9. Single source of truth kya matlab React mein?

10. React 19 / 18 mein Strict Mode dev mein kya karta hai? (double invoke)

---

## Answers

1. **Library** — UI layer ke liye; routing, data layer alag choose karte ho (React Router, Next.js, etc.).

2. **Virtual DOM** — JS object tree; state change pe diff (reconciliation), sirf changed parts real DOM mein update — performance.

3. **JSX** — syntax sugar for `React.createElement`. Babel/Next compile karta hai JS mein.

4. **Reconciliation** — React purani aur nayi VDOM compare karke minimal DOM updates karta hai.

5. **`key`** — stable identity for list items; reorder/delete pe sahi component reuse. **Index key** — reorder pe wrong state attach, performance issues.

6. **Props** — parent se read-only input. **State** — component ka internal mutable data (setState se update).

7. **Controlled** — React state form value control karta hai (`value` + `onChange`). **Uncontrolled** — DOM ref se value read karte ho.

8. **Re-render** — state change, parent re-render (children bhi), context change, `forceUpdate` rare cases.

9. **Single source of truth** — data ek jagah (state/store), derive UI — duplicate state avoid, bugs kam.

10. **Strict Mode (dev)** — components double mount/invoke — side effects expose karne ke liye; production mein nahi.
