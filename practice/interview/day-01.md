# Day 1 — JavaScript Fundamentals (10 Questions)

> Pehle khud jawab do. Neeche scroll mat karo jab tak try na kar lo.

---

## Questions

1. `var`, `let`, aur `const` mein farq kya hai?

2. Hoisting kya hoti hai? `console.log(x); var x = 5;` kya print karega?

3. `==` aur `===` mein farq? Example do.

4. JavaScript mein `null` aur `undefined` mein farq kya hai?

5. Primitive types aur reference types mein farq — example do.

6. `typeof null` kya return karta hai aur kyun?

7. Template literals kya hain? Kab use karte ho?

8. Short-circuit evaluation kya hai? `a && b` aur `a || b` kab evaluate hota hai?

9. `NaN` kya hai? `NaN === NaN` true hai ya false?

10. Strict mode (`"use strict"`) kyun use karte hain?

---

## Answers

1. **`var`** — function scoped, hoisted (undefined se init), redeclare ho sakta hai. **`let`** — block scoped, TDZ tak access error, redeclare nahi. **`const`** — block scoped, reassign nahi (object ki properties change ho sakti hain).

2. **Hoisting** — declarations move ho jati hain scope ke top pe (conceptually). `var x` → `console.log(x)` prints **`undefined`**, phir `x = 5`. `let/const` pe TDZ error aata agar use se pehle access karo.

3. **`==`** — type coercion ( `"5" == 5` → true ). **`===`** — strict, type + value (`"5" === 5` → false ). Hamesha **`===`** prefer karo.

4. **`undefined`** — variable declare hai value nahi; missing return; property exist nahi. **`null`** — intentional empty value, object reference ke liye "kuch nahi".

5. **Primitive** — string, number, boolean, null, undefined, symbol, bigint — copy by value. **Reference** — object, array, function — copy by reference (same memory point).

6. **`typeof null`** → **`"object"`** — historical JS bug, fix nahi hua compatibility ke liye.

7. **Template literals** — backticks `` `Hello ${name}` `` — multiline strings + interpolation.

8. **`&&`** — agar `a` falsy to `a` return, warna `b`. **`||`** — agar `a` truthy to `a`, warna `b`. Conditional render / default values ke liye.

9. **`NaN`** — Not a Number, invalid math result. **`NaN === NaN`** → **false**. Check: `Number.isNaN(x)`.

10. **Strict mode** — silent errors throw karta hai, `this` undefined in plain functions, duplicate params error, safer code.
