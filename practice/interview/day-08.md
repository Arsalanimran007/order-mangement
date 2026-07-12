# Day 8 — React Hooks Deep (10 Questions)

---

## Questions

1. Hooks kyun introduce hue? Class components ki problem?

2. Rules of Hooks — 2 rules?

3. `useState` — state update functional form kab use? `setCount(c => c + 1)`

4. `useEffect` — 3 use cases batao.

5. `useEffect` dependency array — `[]`, no array, `[a,b]` farq?

6. Infinite loop in `useEffect` — common cause?

7. Cleanup function in `useEffect` kab chahiye?

8. `useRef` vs `useState` — kab ref use?

9. Custom hook kya hai? Naming rule?

10. `useEffect` vs `useLayoutEffect` — briefly?

---

## Answers

1. **Hooks** — logic reuse across components (classes mein HOC/render props heavy); simpler mental model, no `this`.

2. **Rules:** (1) Sirf top level — loops/conditions mein nahi (2) Sirf React functions / custom hooks mein.

3. **Functional update** — jab naya state purane state pe depend kare ya batching mein stale closure avoid karna ho.

4. **useEffect uses:** fetch data, subscriptions, DOM sync (document title), third-party libs init.

5. **`[]`** — mount + unmount only. **No array** — har render ke baad. **`[deps]`** — deps change pe run.

6. **Infinite loop** — effect mein setState without proper deps; ya object/array dep har render naya reference.

7. **Cleanup** — subscriptions, timers, listeners remove — return function se; re-run ya unmount pe.

8. **useRef** — value change pe re-render nahi; DOM reference; mutable value across renders. **useState** — UI update chahiye.

9. **Custom hook** — reusable stateful logic; **`use` prefix** required (`useFetch`, `useAuth`).

10. **useLayoutEffect** — DOM mutate ke baad, **paint se pehle** sync run; flicker avoid — measurements. Most cases → useEffect enough.
