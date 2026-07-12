# Day 5 — DOM, Events & Browser (10 Questions)

---

## Questions

1. DOM kya hai?

2. `getElementById` vs `querySelector` — preference?

3. Event bubbling aur capturing — order kya hai?

4. `event.stopPropagation()` vs `event.preventDefault()` — farq?

5. Event delegation kya hai aur kyun useful?

6. `addEventListener` mein `{ capture: true }` kya karta hai?

7. Reflow vs repaint — performance ke liye kyun matter?

8. `documentFragment` kya hai?

9. `innerHTML` vs `textContent` — security angle?

10. Critical rendering path — briefly 4 steps?

---

## Answers

1. **DOM** — HTML ka tree representation jo browser memory mein rakhta hai; JS se manipulate hota hai.

2. **`querySelector`** — flexible CSS selectors, modern code mein zyada common. `getElementById` — sirf ID, thoda faster theoretically.

3. **Capturing** — window → target (top down). **Target** phase. **Bubbling** — target → window (bottom up). Default listeners bubbling pe.

4. **`stopPropagation`** — event parent tak na jaye. **`preventDefault`** — default browser action roko (form submit, link navigate).

5. **Event delegation** — parent pe ek listener, `event.target` se child identify — dynamic lists ke liye kam memory.

6. **`capture: true`** — listener capturing phase mein fire hoga (pehle parents).

7. **Reflow** — layout recalculate (expensive). **Repaint** — pixels redraw. DOM read/write batch karo, layout thrashing avoid.

8. **`DocumentFragment`** — lightweight container; children ek saath DOM mein insert — kam reflows.

9. **`innerHTML`** — HTML parse — **XSS risk** agar user input ho. **`textContent`** — plain text, safe display.

10. **CRP:** HTML → DOM, CSS → CSSOM, Render tree, Layout + Paint (JS can block parsing).
