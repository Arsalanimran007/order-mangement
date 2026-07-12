# Day 4 — ES6+ & Array Methods (10 Questions)

---

## Questions

1. Spread (`...`) vs Rest (`...`) — same syntax, different use — explain.

2. Destructuring — array aur object example do.

3. Optional chaining (`?.`) aur nullish coalescing (`??`) — farq `||` se?

4. `map` vs `forEach` — kab kaun?

5. `map` vs `filter` vs `reduce` — ek line each.

6. `find` vs `filter` vs `some` — farq?

7. `Array.from` kab use karte ho?

8. Shallow copy vs deep copy — 3 tareeqe batao.

9. `structuredClone` kya hai? `JSON.parse(JSON.stringify())` ke issues?

10. `const obj = { a: 1 }; obj.a = 2;` — error aayega? Kyun?

---

## Answers

1. **Spread** — expand karta hai: `[...arr]`, `{ ...obj }`. **Rest** — collect karta hai: `function(a, ...rest)`.

2. **Array:** `const [a, b] = [1, 2]`. **Object:** `const { name, age } = user`.

3. **`?.`** — safe access, null/undefined pe undefined return. **`??`** — sirf null/undefined pe default; `0`/`""` preserve. **`||`** — sab falsy pe default (0 bhi replace ho jata hai).

4. **`map`** — naya array return (transform). **`forEach`** — side effects, return undefined. Jab naya array chahiye → map.

5. **`map`** — transform each. **`filter`** — select subset. **`reduce`** — single value accumulate.

6. **`find`** — pehla match ya undefined. **`filter`** — sab matches array. **`some`** — boolean koi ek match?

7. **`Array.from`** — array-like (NodeList, arguments) ya iterable ko real array banane ke liye.

8. **Shallow:** spread, Object.assign. **Deep:** structuredClone, library (lodash), manual recursion. **JSON trick** — functions, Date, undefined lose ho jate hain.

9. **`structuredClone`** — built-in deep clone (browser/Node modern). JSON method — dates → strings, undefined drop, circular fail.

10. **No error** — `const` reassign nahi rokta **object properties** change karne se; reference same rehta hai.
