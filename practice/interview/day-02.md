# Day 2 — Closures, Scope & `this` (10 Questions)

---

## Questions

1. Closure kya hai? Simple example do.

2. Closure interview mein kahan use hota hai? (2 real examples)

3. Lexical scope kya hai?

4. IIFE kya hai aur kyun use hoti thi?

5. `this` JavaScript mein kaise decide hota hai? (4 rules briefly)

6. Arrow function mein `this` normal function se kaise different hai?

7. `call`, `apply`, `bind` mein farq — ek line each.

8. `bind()` kya return karta hai?

9. Loop mein `var` + `setTimeout` classic problem — kya print hota hai aur fix?

10. Module scope vs global scope — ES modules mein `var` global banata hai?

---

## Answers

1. **Closure** — function apne outer scope ki variables yaad rakhta hai even jab outer execute ho chuka ho.
   ```js
   function outer() {
     let count = 0;
     return function inner() { return ++count; };
   }
   ```

2. **Uses:** (a) Private variables / data hiding (b) Function factories (c) Event handlers with captured state (d) Debounce/throttle implementations.

3. **Lexical scope** — inner function apne **likhe gaye** jagah ke scope ko dekhta hai, call site ko nahi.

4. **IIFE** — `(function(){ ... })()` — immediately run, apna scope banata hai, global pollute nahi karta. Pehle modules se pehle common thi.

5. **`this` rules:** (1) Default binding — plain call pe global/undefined (2) Implicit — `obj.method()` → obj (3) Explicit — call/apply/bind (4) `new` — naya object.

6. **Arrow function** — apna `this` nahi; lexical `this` (surrounding scope se inherit).

7. **`call(fn, arg1, arg2)`** — immediate invoke, args list. **`apply`** — immediate, args array. **`bind`** — naya function return, baad mein call.

8. **`bind`** — **naya function** return karta hai jiska `this` permanently set ho.

9. **`var i` loop** — sab timeouts `10` print (same final i). Fix: `let i` (block scope) ya IIFE ya `bind`.

10. **ES modules** — `var` top level module scoped, **global object pe nahi** lagta (unlike script tag classic).
