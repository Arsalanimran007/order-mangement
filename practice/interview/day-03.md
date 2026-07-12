# Day 3 — Event Loop, Promises & Async (10 Questions)

---

## Questions

1. Event loop kya hai? Call stack, task queue, microtask queue explain karo.

2. `setTimeout(fn, 0)` — code ke baad kab chalega?

3. Microtasks vs macrotasks — examples do har ek ke.

4. Promise ke 3 states kya hain?

5. `.then()` kya return karta hai?

6. `Promise.all` vs `Promise.allSettled` — kab kaun use?

7. `async/await` syntactic sugar kis cheez ka hai?

8. `try/catch` async function mein kaise kaam karta hai?

9. Callback hell kya hai? Promises se kaise solve hota hai?

10. Fetch API — error handle kyun tricky hai? (hint: HTTP 404)

---

## Answers

1. **Event loop** — JS single-threaded; stack empty hone pe event loop queue se callbacks uthata hai. **Microtasks** (Promise.then) macrotasks (setTimeout) se **pehle** run hote hain.

2. **`setTimeout(0)`** — current sync code + **saari microtasks** ke baad, next macrotask turn mein.

3. **Microtasks:** Promise.then/catch/finally, queueMicrotask. **Macrotasks:** setTimeout, setInterval, I/O, UI rendering (browser).

4. **Pending → Fulfilled** (value) ya **Rejected** (reason). Settled = fulfilled ya rejected.

5. **`.then()`** — **naya Promise** return karta hai (chain ke liye).

6. **`Promise.all`** — sab resolve chahiye, ek fail = poora reject. **`allSettled`** — sab ka result (pass/fail dono), koi bhi fail ho to bhi complete.

7. **`async/await`** — Promises ka cleaner syntax; `async` function hamesha Promise return karta hai.

8. **`try/catch`** — awaited Promise reject pe catch block mein jata hai.

9. **Callback hell** — nested callbacks unreadable. **Promises/async** — flat chain, error propagation `.catch` se.

10. **`fetch`** — HTTP 4xx/5xx pe **reject nahi karta**, sirf network fail pe. Check: `if (!response.ok) throw ...`
